import assert from "node:assert/strict";
import test from "node:test";
import { AllSelection, EditorState, TextSelection } from "prosemirror-state";
import { append, draft, writable, pageLayout } from "../src/editor.ts";
import { project } from "../src/project.ts";
import {
  documentOf,
  serialize,
  paint,
  writingSelection,
  enter,
  paragraph,
} from "../src/visual.ts";

function editor(text, from = 1, to = from) {
  const doc = documentOf(text);
  return EditorState.create({
    doc,
    selection: TextSelection.create(doc, from, to),
  });
}

function apply(state, command) {
  let next;
  assert.ok(command(state, (tr) => (next = state.apply(tr))));
  return next;
}

test("Elegir tamaño en vacío cambia la siguiente escritura y se conserva al iniciar otra línea", () => {
  let state = editor("");
  assert.equal(writingSelection(state).size, null);
  state = apply(state, paint({ size: 18 }));
  assert.equal(writingSelection(state).size, 18);
  assert.equal(serialize(state.doc).text, "");
  state = apply(state, paragraph({ align: "center" }));
  state = state.apply(state.tr.insertText("Campo"));
  assert.equal(serialize(state.doc).text, "#text(size: 18pt)[Campo]");
  state = apply(state, enter);
  assert.equal(writingSelection(state).size, 18);
  state = state.apply(state.tr.insertText("Carga"));
  assert.equal(
    serialize(state.doc).text,
    "#text(size: 18pt)[Campo]\n#text(size: 18pt)[Carga]",
  );
  state = apply(state, paint({ size: null }));
  assert.equal(writingSelection(state).size, null);
  state = state.apply(state.tr.insertText(" normal"));
  assert.equal(state.doc.lastChild.lastChild.text, " normal");
});

test("Una selección parcial conserva los estilos y detecta tamaños mezclados", () => {
  let state = editor(
    'El #text(fill: rgb("#112233"))[#underline[**campo**]] es uniforme',
    4,
    9,
  );
  state = apply(state, paint({ size: 17 }));
  const source =
    'El #text(size: 17pt, fill: rgb("#112233"))[#underline[**campo**]] es uniforme';
  assert.equal(serialize(state.doc).text, source);
  assert.equal(writingSelection(state).size, 17);
  assert.equal(writingSelection(editor(source, 5)).size, 17);
  assert.equal(writingSelection(editor(source, 11)).size, null);
  state = state.apply(state.tr.setSelection(new AllSelection(state.doc)));
  assert.equal(writingSelection(state).size, "mixed");
  state = apply(state, paint({ size: 14 }));
  assert.equal(writingSelection(state).size, 14);
  state = apply(state, paint({ size: null }));
  assert.equal(serialize(state.doc).text, source.replace("size: 17pt, ", ""));
});

test("Las fórmulas mantienen su fuente y los puntos se exportan a Typst y LaTeX", () => {
  const formula = String.raw`\(E\)`;
  let state = editor("A" + formula + "B", 2, 3);
  assert.equal(writingSelection(state).size, "math");
  state = state.apply(state.tr.setSelection(new AllSelection(state.doc)));
  state = apply(state, paint({ size: 24 }));
  assert.equal(writingSelection(state).size, 24);
  const text = serialize(state.doc).text;
  assert.equal(text, "#text(size: 24pt)[A]" + formula + "#text(size: 24pt)[B]");
  assert.ok(documentOf(text).eq(state.doc));
  const blank = writable(draft([]));
  const { sections } = append(blank, blank.sections[0], {
    type: "paragraph",
    text,
  });
  const source = (format) =>
    project("Física", sections, pageLayout(format)).files.main;
  assert.ok(source("typst").includes("#text(size: 24pt)[A]"));
  assert.ok(
    source("latex").includes(String.raw`\fontsize{24}{29}\selectfont B`),
  );
  assert.equal(source("markdown"), "A" + formula + "B");
});
