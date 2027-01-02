import assert from "node:assert/strict";
import test from "node:test";
import {
  add,
  append,
  content,
  draft,
  merge,
  move,
  outline,
  remove,
  rename,
  replace,
  shift,
  source,
  split,
} from "../src/editor.ts";
import { compareSnapshots } from "../src/comparison.ts";
import {
  exportMarkdown,
  importMarkdown,
  parseMarkdown,
} from "../src/markdown.ts";

function tree() {
  let d = add(draft([]), "Raíz");
  const a = d.sections[0].sectionId;
  d = add(d, "Segunda");
  d = add(d, "A", a);
  d = add(d, "B", a);
  return add(d, "C", d.sections[2].sectionId);
}
const names = (d) =>
  outline(d.sections).map((r) => r.number + " " + r.section.title);

test("Navega en profundidad y mueve subárboles entre hermanos sin perder identidad", () => {
  const d = tree();
  const before = structuredClone(d);
  assert.deepEqual(names(d), [
    "1 Raíz",
    "1.1 A",
    "1.1.1 C",
    "1.2 B",
    "2 Segunda",
  ]);
  const moved = move(d, d.sections[3], -1);
  assert.deepEqual(names(moved), [
    "1 Raíz",
    "1.1 B",
    "1.2 A",
    "1.2.1 C",
    "2 Segunda",
  ]);
  const again = move(moved, moved.sections[1], -1);
  assert.deepEqual(names(again), [
    "1 Segunda",
    "2 Raíz",
    "2.1 B",
    "2.2 A",
    "2.2.1 C",
  ]);
  assert.equal(again.sections.at(-1).parentSectionId, d.sections[2].sectionId);
  assert.deepEqual(d, before);
});

test("Las correcciones intercaladas del nombre no dejan operaciones inválidas", () => {
  let d = tree();
  const id = d.sections[0].sectionId;
  d = rename(d, id, "");
  d = append(d, d.sections[1], content("paragraph", "Texto"));
  d = rename(d, id, "Óptica");
  assert.deepEqual(
    d.ops.filter((o) => o.operation === "renameSection"),
    [{ operation: "renameSection", sectionId: id, title: "Óptica" }],
  );
});

test("División Unicode, unión, cambio de posición y retirada mantienen los antecedentes", () => {
  let d = tree();
  d = append(d, d.sections[0], content("paragraph", "𝑥² más"));
  const original = d.sections[0].blocks[0];
  assert.equal(split(d, d.sections[0], 0, 1), d);
  d = split(d, d.sections[0], 0, 3);
  assert.equal(d.ops.at(-1).offset, 2);
  const parts = d.sections[0].blocks;
  assert.deepEqual(parts.map(source), ["𝑥²", " más"]);
  assert.ok(parts.every((p) => p.predecessorIds[0] === original.blockId));
  d = merge(d, d.sections[0], 0);
  const combined = d.sections[0].blocks[0];
  assert.equal(source(combined), source(original));
  assert.notEqual(combined.blockId, original.blockId);
  assert.deepEqual(
    combined.predecessorIds,
    parts.map((p) => p.blockId),
  );
  d = append(d, d.sections[0], content("list", "uno\ndos"));
  d = shift(d, d.sections[0], 0, 1);
  d = remove(d, d.sections[0], 0);
  assert.deepEqual(d.sections[0].blocks, [combined]);
});

test("Markdown UTF-8 reproduce jerarquía, orden, texto literal y LaTeX con nuevas identidades", () => {
  let d = tree();
  for (const [type, value] of [
    ["h1", "Título"],
    ["h2", "Ejemplo"],
    ["h3", "Fuente"],
    ["list", "Unidades\nDirección"],
    ["equation", "v=\\frac{d}{t}"],
    ["paragraph", "Primera línea\n\nOtra línea\n# Sigue siendo texto"],
    ["paragraph", "- literal"],
    ["paragraph", ""],
    ["paragraph", "$$"],
    ["paragraph", "<b>literal</b> y \\(x^2\\)"],
  ])
    d = append(d, d.sections[2], content(type, value));
  const md = exportMarkdown(d.sections);
  assert.ok(md.includes("$$\nv=\\frac{d}{t}\n$$"));
  assert.ok(md.includes("- Unidades\n- Dirección"));
  const second = importMarkdown(draft([]), md, "Archivo");
  assert.equal(exportMarkdown(second.sections), md);
  assert.deepEqual(names(d), names(second));
  const previous = new Set(
    d.sections.flatMap((s) => [s.sectionId, ...s.blocks.map((b) => b.blockId)]),
  );
  assert.ok(
    second.sections.every(
      (s) =>
        !previous.has(s.sectionId) &&
        s.blocks.every((b) => !previous.has(b.blockId)),
    ),
  );
});

test("Importación ordinaria admite BOM y CRLF, agrega al final y conserva la fuente", () => {
  const d = tree();
  const next = importMarkdown(
    d,
    "\uFEFF# Tema\r\n\r\n- A\r\n- B\r\n\r\n$$\r\nx^2\r\n$$",
    "Ejercicios",
  );
  assert.deepEqual(next.sections.slice(0, -1), d.sections);
  const last = next.sections.at(-1);
  assert.equal(last.title, "Ejercicios");
  assert.deepEqual(last.blocks.map(source), ["Tema", "A\nB", "x^2"]);
  assert.deepEqual(
    last.blocks.map((b) => b.type),
    ["heading", "list", "equation"],
  );
});

test("Ningún fallo de conversión sustituye la edición previa", () => {
  const d = tree();
  const copy = structuredClone(d);
  for (const md of [
    "",
    "$$\nx",
    "~~~js\nalert()",
    "<!-- umf:section 2 -->\n## Sin padre",
    "<!-- umf:paragraph 4 -->\nx",
    "a\0b",
  ]) {
    assert.throws(() => importMarkdown(d, md, "Archivo"));
  }
  assert.throws(() => importMarkdown(d, "x\n\n".repeat(513), "Grande"));
  assert.deepEqual(d, copy);
  assert.throws(() =>
    exportMarkdown(
      append(d, d.sections[0], content("equation", "a\n$$\nb")).sections,
    ),
  );
  assert.equal(
    parseMarkdown("<script>texto</script>")[0].blocks[0].text,
    "<script>texto</script>",
  );
});

test("Comparar un cambio de tipo o nivel distingue elementos que conservan el mismo texto", () => {
  const d = tree();
  const a = append(d, d.sections[0], content("h1", "Título"));
  const b = replace(a, a.sections[0], 0, content("h2", "Título"));
  const c = replace(b, b.sections[0], 0, content("equation", "Título"));
  for (const next of [b, c]) {
    const diff = compareSnapshots(a, next);
    assert.equal(diff.length, 1);
    assert.equal(diff[0].edited, true);
    assert.equal(diff[0].moved, false);
    assert.equal(diff[0].before.kind, "h1");
  }
});
