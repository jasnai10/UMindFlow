import assert from "node:assert/strict";
import test from "node:test";
import { AllSelection, EditorState, TextSelection } from "prosemirror-state";
import {
  documentOf,
  serialize,
  quoteRange,
  lineStyles,
  selectedLine,
  enter,
  indent,
  paragraph,
  listStyle,
} from "../src/visual.ts";
import {
  add,
  draft,
  writable,
  pageLayout,
  outline,
  append,
} from "../src/editor.ts";
import { project, editMain } from "../src/project.ts";
import {
  createEntry,
  editEntry,
  relocate,
  include,
  validate,
} from "../src/files.ts";
import { exportMarkdown } from "../src/markdown.ts";
import { bookRows } from "../src/book.ts";

const layout = pageLayout();
const name = "Redes de Computadoras";
function model(d) {
  return project(name, d.sections, d.layout ?? layout);
}
test("el lienzo no publica el nombre de biblioteca, ni inventa una sección", () => {
  const initial = draft([]),
    d = writable(initial);
  assert.deepEqual(initial, draft([]));
  assert.equal(model(d).files.main, "");
  const text = "Volumen I\n\n= Introducción\n\nEnlace";
  const changed = editMain(d, model(d), text);
  assert.equal(model(changed).files.main, text);
  assert.equal(
    bookRows(changed.sections).some((r) => r.kind === "section"),
    false,
  );
  const named = add(changed, "Medidas");
  assert.deepEqual(
    outline(named.sections).map((r) => r.number),
    ["", "1"],
  );
  assert.deepEqual(model(named).files.entries, []);
  assert.equal(
    exportMarkdown(
      append(d, d.sections[0], { type: "paragraph", text: "hola" }).sections,
    ),
    "hola\n",
  );
  const printed = project(name, d.sections, {
    ...layout,
    printTitle: "Volumen II",
  }).files.main;
  assert.ok(!printed.includes(name) && printed.includes("Volumen II"));
});
test("archivos independientes, inclusión explícita, traslado y eliminación protegida", () => {
  let d = writable(draft([]));
  for (const [kind, path] of [
    ["folder", "sec"],
    ["folder", "sec/base"],
    ["file", "sec/base/intro.typ"],
    ["file", "aux.typ"],
  ])
    d = createEntry(d, d.layout ?? layout, kind, path);
  d = editEntry(
    d,
    d.layout,
    "sec/base/intro.typ",
    '#import "../../aux.typ": *\n= Redes',
  );
  assert.equal(model(d).files.main, "");
  d = include(d, d.layout, "sec/base/intro.typ");
  assert.equal(model(d).files.main, '#include "sec/base/intro.typ"');
  assert.throws(() => relocate(d, d.layout, "sec"), /referencia/);
  assert.throws(() => relocate(d, d.layout, "sec", "sec/base"), /misma/);
  const moved = relocate(d, d.layout, "sec/base", "modulo");
  assert.equal(model(moved).files.main, '#include "modulo/intro.typ"');
  assert.equal(
    moved.layout.entries[2].text,
    '#import "../aux.typ": *\n= Redes',
  );
  assert.equal(relocate(moved, moved.layout, "sec").layout.entries.length, 3);
  assert.equal(model(d).files.main, '#include "sec/base/intro.typ"');
  assert.equal(d.sections.length, 1);
});
test("rutas inválidas y nombres reservados fallan antes de exportar", () => {
  const file = (path) => ({ path, text: "", kind: "file" });
  for (const path of [
    "main.typ",
    "/lib.typ",
    "../datos.typ",
    "c:\\data.typ",
    "a/b.typ",
    "x.sh",
    ".a.typ",
    "a//b.typ",
    "page.png",
    "x\u0000.typ",
  ]) {
    assert.throws(() => validate([file(path)]), path);
  }
  assert.throws(() => validate([file("a.typ"), file("a.typ")]));
  assert.doesNotThrow(() => validate([file("Óptica 2.typ")]));
});
test("selección por línea, sangría acotada, numeración y salida de lista al pulsar Intro", () => {
  const doc = documentOf("Redes\nUno");
  let state = EditorState.create({
    doc,
    selection: TextSelection.create(doc, doc.content.size - 1),
  });
  function apply(command) {
    assert.ok(
      command(state, (tr) => {
        state = state.apply(tr);
      }),
    );
  }
  apply(paragraph({ align: "justify", spacing: 1.5 }));
  apply(indent(1));
  apply(listStyle("1."));
  apply(enter);
  const text = serialize(state.doc).text;
  assert.equal(text, "Redes\n1. Uno\n2. ");
  const styles = lineStyles(state.doc);
  assert.equal(styles[0].align, "left");
  assert.deepEqual(styles[1], { align: "justify", spacing: 1.5, indent: 1 });
  assert.deepEqual(styles[2], styles[1]);
  assert.ok(documentOf(text, styles).eq(state.doc));
  apply(enter);
  assert.equal(serialize(state.doc).text, "Redes\n1. Uno\n");
  apply(listStyle("▪"));
  assert.equal(serialize(state.doc).text, "Redes\n1. Uno\n▪ ");
  const d = writable(draft([]));
  const result = append(d, d.sections[0], {
    type: "paragraph",
    text: serialize(state.doc).text,
    styles,
  });
  assert.match(model(result).files.main, /justify: true/);
  assert.match(model(result).files.main, /marker: \[▪\]/);
  assert.equal(bookRows(result.sections).at(-1).label, "▪");
});

test("Ctrl+A conserva un párrafo activo para la barra y permite cambiar todo el texto", () => {
  const style = { align: "justify", spacing: 1.5, indent: 1 };
  const doc = documentOf("- Enlace\nRed", [style]);
  const selection = new AllSelection(doc);
  let state = EditorState.create({ doc, selection });
  assert.deepEqual(selectedLine(selection), { style, prefix: "- " });
  paragraph({ align: "center" })(state, (tr) => {
    state = state.apply(tr);
  });
  assert.deepEqual(
    lineStyles(state.doc).map((s) => s.align),
    ["center", "center"],
  );
  enter(state, (tr) => {
    state = state.apply(tr);
  });
  assert.ok(selectedLine(state.selection).style);
});

test("la cita del mentor usa la selección exacta incluso con símbolos, marcas y otra línea", () => {
  const text = "💡 **Campo**\n- Campo";
  const doc = documentOf(text);
  const range = quoteRange(doc, text, {
    start: Array.from(text).length - 5,
    fragment: "Campo",
  });
  assert.equal(doc.textBetween(range.from, range.to), "Campo");
  assert.ok(range.from > doc.child(0).nodeSize);
  const bold = quoteRange(doc, text, { start: 2, fragment: "**Campo**" });
  assert.equal(doc.textBetween(bold.from, bold.to), "Campo");
  assert.equal(
    quoteRange(doc, text, { start: 2, fragment: "cambio" }),
    undefined,
  );
});
