import assert from "node:assert/strict";
import test from "node:test";
import { execFileSync } from "node:child_process";
import { EditorState, TextSelection } from "prosemirror-state";
import {
  pageLayout,
  draft,
  writable,
  add,
  append,
  configure,
} from "../src/editor.ts";
import {
  tabIndex,
  hasTabs,
  tabLayout,
  tabDraft,
  saveTab,
  joinTab,
  tabs,
} from "../src/divisions.ts";
import { documentOf, paragraph, lineStyles, enter } from "../src/visual.ts";
import {
  project,
  renderSource,
  editMain,
  visualBlock,
} from "../src/project.ts";
import { defaultLine } from "../src/formatting.ts";

const source = [
  "#text(size: 18pt)[*Repaso de Matlab*]",
  "#text(size: 12pt)[A continuación, se muestra el conjunto de métodos.]",
  ...["randi", "rand", "zeros", "plot"].map((name) =>
    [
      "#block(width: 100%, inset: (left: 0em))[",
      "#set align(left)",
      "#set par(justify: false, leading: 0.45em)",
      "*• " + name + ": *esta función genera valores.",
      "]",
    ].join("\n"),
  ),
].join("\n");
const raw = (text) => ({
  blockId: "a",
  type: "resource",
  content: { kind: "typst", text, detail: "Edición directa" },
});
const convert = (sections) => project("Interno", sections, pageLayout());

test("Visual recupera una revisión 0.9 con tamaños, negritas y estilos sin cambiar su fuente", () => {
  const original = raw(source);
  const result = visualBlock(original);
  assert.equal(result.type, "paragraph");
  assert.equal(result.blockId, "a");
  assert.match(result.content.text, /randi/);
  assert.ok(!result.content.text.includes("#block"));
  assert.equal(result.content.styles[2].spacing, 1);
  assert.equal(renderSource(result, { format: "typst" }, true), source);
  assert.deepEqual(original, raw(source));
  const edited = source.replace("0.45em", "0.47em");
  for (const value of [
    edited,
    source + "\n#show: it => it",
    "#block(width: 100%, inset: (left: 0em))[",
  ]) {
    const unknown = raw(value);
    assert.equal(visualBlock(unknown), unknown);
  }
});
test("el cambio de una palabra en main no convierte la edición en código opaco", () => {
  const empty = writable(draft([]));
  const d = append(empty, empty.sections[0], {
    type: "paragraph",
    ...visualBlock(raw(source)).content,
  });
  const model = convert(d.sections);
  assert.equal(editMain(d, model, model.source), d);
  const text = model.source.replace("randi", "disp");
  const next = editMain(d, model, text);
  assert.equal(convert(next.sections).source, text);
  assert.equal(next.sections[0].blocks[0].type, "paragraph");
  assert.equal(
    next.sections[0].blocks[0].blockId,
    d.sections[0].blocks[0].blockId,
  );
});
test("la primera división de un cuaderno blanco lo nombra, las siguientes aíslan índice y archivos", () => {
  const first = saveTab(draft([]), pageLayout(), {
    title: "Campos",
    color: "green",
  });
  assert.equal(first.id, "");
  assert.equal(tabs(first.draft.layout).length, 1);
  const original = add(first.draft, "Mediciones");
  const { draft: full, id } = saveTab(original, original.layout, {
    title: "Ondas",
    color: "blue",
  });
  const visible = tabDraft(full, id, tabLayout(full.layout, id));
  assert.equal(visible.sections.length, 0);
  const layout = {
    ...visible.layout,
    printTitle: "Segundo",
    front: { cover: true },
    entries: [{ kind: "folder", path: "datos" }],
  };
  const joined = joinTab(
    full,
    full.layout,
    visible,
    configure(add(visible, "Mediciones"), layout),
    id,
  );
  assert.equal(joined.sections[0].divisionId, undefined);
  assert.equal(joined.sections[1].divisionId, id);
  assert.equal(joined.ops.filter((o) => o.operation === "setLayout").length, 1);
  assert.deepEqual(
    joined.ops
      .filter((o) => o.operation === "createSection")
      .map((o) => o.divisionId),
    [undefined, id],
  );
  assert.equal(tabLayout(joined.layout, "").front, undefined);
  assert.deepEqual(tabLayout(joined.layout, id), layout);
  assert.throws(
    () => saveTab(joined, joined.layout, { title: "  ondas ", color: "teal" }),
    /Ya tienes/,
  );
  const again = saveTab(
    joined,
    joined.layout,
    { title: "Ondas planas", color: "berry" },
    id,
  );
  assert.deepEqual(tabLayout(again.draft.layout, id), layout);
});
test("solo B se divide, Enter recupera el ancho y una selección múltiple respeta sus extremos", () => {
  const doc = documentOf("Uno\nDos\nTres");
  let state = EditorState.create({
    doc,
    selection: TextSelection.create(doc, 6, 9),
  });
  const dispatch = (tr) => (state = state.apply(tr));
  const widths = () => lineStyles(state.doc)?.map((s) => s.columns ?? 1);
  paragraph({ columns: 2 })(state, dispatch);
  assert.deepEqual(widths(), [1, 2, 1]);
  dispatch(state.tr.setSelection(TextSelection.create(state.doc, 9)));
  enter(state, dispatch);
  assert.deepEqual(widths(), [1, 2, 1, 1]);
  dispatch(state.tr.setSelection(TextSelection.create(state.doc, 1, 9)));
  paragraph({ columns: 3 })(state, dispatch);
  assert.deepEqual(widths(), [3, 3, 1, 1]);
});
test("Typst compone las columnas entre dos párrafos y genera índices con páginas reales", (t) => {
  try {
    execFileSync("typst", ["--version"]);
    execFileSync("pdftotext", ["-v"], { stdio: "ignore" });
  } catch {
    t.skip("Se necesitan Typst y Poppler");
    return;
  }
  for (const n of [2, 3, 4, 6]) {
    const d = writable(draft([]));
    const next = append(d, d.sections[0], {
      type: "paragraph",
      text: [
        "Inicio",
        "Una carga en el campo de un imán. ".repeat(20).trim(),
        "Fin",
      ].join("\n"),
      styles: [defaultLine, { ...defaultLine, columns: n }, defaultLine],
    });
    const layout = {
      ...pageLayout(),
      printTitle: "Ondas",
      front: {
        cover: true,
        institution: "A # B",
        summary: "Medimos la carga.",
        contents: true,
        folios: true,
        figures: true,
        tables: true,
      },
    };
    const { files } = project(
      "Interno",
      add(next, "Análisis").sections,
      layout,
    );
    const pdf = execFileSync(
      "typst",
      ["compile", "--ignore-system-fonts", "-", "-"],
      { input: files.main },
    );
    const text = execFileSync("pdftotext", ["-layout", "-", "-"], {
      input: pdf,
      encoding: "utf8",
    });
    assert.equal(text.split("\f").length, 5, text);
    assert.match(
      text,
      /A\s*#\s*B[\s\S]*Resumen[\s\S]*Índice general[\s\S]*Inicio[\s\S]*Fin[\s\S]*4 de 4/,
    );
    assert.doesNotMatch(text, /Lista de figuras|Lista de tablas|Interno/);
    assert.ok(
      text
        .split("\f")[3]
        .split("\n")
        .some((l) => l.trim().split(/ {2,}/).length >= n),
      text,
    );
  }
});

test("el árbol distingue un cuaderno sin divisiones, General y la primera división con nombre", () => {
  const empty = tabIndex(pageLayout());
  assert.equal(hasTabs(empty), false);
  const blank = saveTab(draft([]), pageLayout(), {
    title: "Electrostática",
    color: "blue",
  });
  const initial = tabIndex(blank.draft.layout);
  assert.equal(hasTabs(initial), true);
  assert.deepEqual(
    tabs(initial).map((t) => t.title),
    ["Electrostática"],
  );
  const { draft: existing } = saveTab(add(draft([]), "Notas"), pageLayout(), {
    title: "Ondas",
    color: "berry",
  });
  const snapshot = tabIndex(existing.layout);
  assert.deepEqual(
    tabs(snapshot).map((t) => t.title),
    ["General", "Ondas"],
  );
  assert.deepEqual(Object.keys(snapshot.divisions[0]).sort(), [
    "color",
    "id",
    "title",
  ]);
  const update = saveTab(
    existing,
    existing.layout,
    { title: "Introducción", color: "teal" },
    "",
  );
  assert.equal(tabs(tabIndex(update.draft.layout))[0].title, "Introducción");
  assert.equal(tabs(snapshot)[0].title, "General");
});
