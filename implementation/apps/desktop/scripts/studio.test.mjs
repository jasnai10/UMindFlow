import { test } from "node:test";
import assert from "node:assert/strict";
import { EditorState, TextSelection } from "prosemirror-state";
import { toggleMark } from "prosemirror-commands";
import {
  documentOf,
  serialize,
  schema,
  bullets,
  enter,
} from "../src/visual.ts";
import { bookRows } from "../src/book.ts";
import {
  exportMarkdown,
  parseMarkdown,
  exportWithFigures,
  importWithFigures,
} from "../src/markdown.ts";
import { add, append, draft, withText } from "../src/editor.ts";
import { compareSnapshots } from "../src/comparison.ts";

function state(value, from, to = from) {
  const doc = documentOf(value);
  return EditorState.create({
    doc,
    selection: TextSelection.create(doc, from, to),
  });
}
function apply(s, command) {
  let next;
  assert.ok(
    command(s, (tr) => {
      next = s.apply(tr);
    }),
  );
  return next;
}
function selected(s) {
  const { start, end, text } = serialize(
    s.doc,
    s.selection.from,
    s.selection.to,
  );
  return [Array.from(text.slice(0, start)).length, text.slice(start, end)];
}
test("Conservar texto fuente al cambiar de modo, incluidas fórmulas", () => {
  for (const value of [
    "**Campo** y *fuerza*",
    "🧲 Prueba\n• **Dato**\n\t- segundo\n",
    String.raw`La fuerza \(q\vec{v}\times\vec{B}\)`,
    "**sin cerrar",
    "- \n\n",
    "x * y * z",
    "x\n• a\n- b\n* c",
    "",
  ])
    assert.equal(serialize(documentOf(value)).text, value);
});
test("Seleccionar sobre la fuente con emoji, negrita y fórmula atómica", () => {
  const text = "🧲 **Campo** \\(E\\) final";
  assert.deepEqual(selected(state(text, 4, 9)), [4, "Campo"]);
  assert.deepEqual(selected(state(text, 10, 11)), [12, "\\(E\\)"]);
  assert.deepEqual(selected(state(text, 12, 17)), [18, "final"]);
});
test("Negrita de una selección y retirada conservando el resto", () => {
  const s = state("Campo eléctrico", 1, 6);
  const next = apply(s, toggleMark(schema.marks.strong));
  assert.equal(serialize(next.doc).text, "**Campo** eléctrico");
  assert.equal(
    serialize(apply(next, toggleMark(schema.marks.strong)).doc).text,
    "Campo eléctrico",
  );
});
test("Las viñetas se alternan en conjunto, continúan y terminan en línea vacía", () => {
  let s = state("uno\ndos", 1, 9);
  s = apply(s, bullets);
  assert.equal(serialize(s.doc).text, "- uno\n- dos");
  assert.equal(serialize(apply(s, bullets).doc).text, "uno\ndos");
  s = apply(state("- uno", 4), enter);
  assert.equal(serialize(s.doc).text, "- uno\n- ");
  s = apply(s, enter);
  assert.equal(serialize(s.doc).text, "- uno\n");
});
const notebook = (...values) => {
  let d = add(draft([]), "Campo y potencial");
  for (const v of values) d = append(d, d.sections[0], v);
  return d.sections;
};
test("Markdown conserva la notación Typst y el papel de una nota", () => {
  const values = [
    { type: "note", role: "question", text: "¿Es uniforme?\n- Comprobar." },
    { type: "equation", format: "typst", source: "arrow(E) = -nabla V" },
  ];
  assert.deepEqual(
    parseMarkdown(exportMarkdown(notebook(...values)))[0].blocks,
    values,
  );
  assert.throws(
    () => parseMarkdown("<!-- umf:note question 3 -->\nTexto"),
    /incompleto/,
  );
});
test("El modelo de publicación conserva jerarquía, fuente y función del contenido", () => {
  const rows = bookRows(
    notebook(
      { type: "heading", level: 2, text: "Resultados" },
      { type: "paragraph", text: "**Dato**\n• Uno\n• Dos" },
      { type: "equation", format: "latex", source: "\\frac{d}{t}" },
      { type: "note", role: "hypothesis", text: "Sin pérdidas" },
      { type: "image", assetId: "a", caption: "Diagrama" },
    ),
  );
  assert.deepEqual(
    rows.map((r) => r.kind),
    [
      "section",
      "heading",
      "paragraph",
      "bullet",
      "bullet",
      "equation",
      "note",
      "image",
    ],
  );
  assert.equal(rows[2].spans[0].style, "strong");
  assert.equal(rows[5].spans[0].text, "\\frac{d}{t}");
  assert.equal(rows[5].spans[0].math, "d/t");
  assert.equal(rows[6].label, "Hipótesis");
  assert.equal(rows[7].asset, "a");
  assert.ok(!JSON.stringify(rows).includes("local-"));
});
test("La comparación identifica la referencia y el rol incluso con el mismo texto", () => {
  const doc = {
    notebookId: "a",
    sections: notebook(
      { type: "image", assetId: "a", caption: "Uno" },
      { type: "note", text: "Ensayo", role: "question" },
    ),
  };
  const next = structuredClone(doc);
  next.sections[0].blocks[0].content.assetId = "b";
  next.sections[0].blocks[1].content.role = "example";
  assert.equal(compareSnapshots(doc, next).length, 2);
  assert.equal(withText(doc.sections[0].blocks[0], "Dos").assetId, "a");
  assert.equal(withText(doc.sections[0].blocks[1], "Dos").role, "question");
  assert.throws(() => exportMarkdown(doc.sections), /imágenes/);
});

test("Markdown con figura incorpora PNG sin ruta ni identidad privada", async () => {
  const caption = "Proyección [A] \\n \n B";
  const sections = notebook({ type: "image", assetId: "private-id", caption });
  const md = await exportWithFigures(sections, async () => "QUJD");
  assert.ok(md.includes("data:image/png;base64,QUJD"));
  assert.ok(!md.includes("private-id"));
  const imported = await importWithFigures(
    draft([]),
    md,
    "Otro",
    async (encoded) => {
      assert.equal(encoded, "QUJD");
      return "nueva";
    },
  );
  assert.deepEqual(imported.sections[0].blocks[0].content, {
    assetId: "nueva",
    caption,
  });
  let reads = 0;
  await assert.rejects(
    importWithFigures(
      draft([]),
      md.replace("data:image/png;base64,QUJD", "https://example.org"),
      "Otro",
      async () => {
        reads++;
      },
    ),
    /PNG/,
  );
  assert.equal(reads, 0);
});

test("Expresiones multilínea entre viñetas sin perder delimitadores ni alterar la fuente", () => {
  for (const [left, right] of [
    ["\\(", "\\)"],
    ["\\[", "\\]"],
    ["$$", "$$"],
  ]) {
    const eq =
      left + "\n\\vec{A}\\times\\vec{B}=a b\\sin\\theta\\,\\^{n}\n" + right;
    const text = "**Vectores**\n- Producto\n" + eq + "\n- Integrales";
    const doc = documentOf(text);
    assert.equal(doc.childCount, 4);
    assert.equal(doc.child(2).firstChild.attrs.display, true);
    assert.equal(serialize(doc).text, text);
    const rows = bookRows([
      {
        sectionId: "s",
        title: "Vectores",
        blocks: [{ type: "paragraph", content: { text } }],
      },
    ]);
    assert.deepEqual(
      rows.map((r) => r.kind),
      ["section", "paragraph", "bullet", "equation", "bullet"],
    );
    assert.ok(rows[3].spans[0].math.includes("hat"));
  }
  const raw = "\\(\nsin cerrar\n- Texto";
  assert.equal(serialize(documentOf(raw)).text, raw);
});
