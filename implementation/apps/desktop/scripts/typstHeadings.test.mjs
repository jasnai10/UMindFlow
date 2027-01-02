import assert from "node:assert/strict";
import test from "node:test";
import { draft, pageLayout } from "../src/editor.ts";
import {
  editBody,
  editMain,
  parseTypstHeading,
  project,
  visualBlock,
} from "../src/project.ts";

const local =
  "#heading(level: 2, numbering: none, outlined: false)[Magnetostática]";
const original = "#[\n#show heading: set text(size: 17pt)\n" + local + "\n]";
test("Visual recupera un título de una revisión antigua sin alterar la fuente guardada", () => {
  const previous = {
    blockId: "local",
    type: "resource",
    content: { kind: "typst", text: original, detail: "" },
  };
  assert.deepEqual(visualBlock(previous), {
    blockId: previous.blockId,
    type: "heading",
    content: { level: 2, text: "Magnetostática", style: { size: 17 } },
  });
  assert.equal(previous.type, "resource");
  assert.equal(previous.content.text, original);
  const custom = {
    ...previous,
    content: { ...previous.content, text: original + "\n// conservar" },
  };
  assert.equal(visualBlock(custom), custom);
});
const sample = (text = "Magnetostática") =>
  draft([
    {
      sectionId: "course",
      title: "Campos",
      blocks: [],
    },
    {
      sectionId: "nested",
      parentSectionId: "course",
      title: "R_A #1",
      blocks: [
        { blockId: "before", type: "paragraph", content: { text: "Antes" } },
        {
          blockId: "local",
          predecessorIds: ["parent"],
          type: "heading",
          content: { level: 2, text, style: { size: 17 } },
        },
        { blockId: "after", type: "paragraph", content: { text: "Después" } },
      ],
    },
  ]);
const model = (d) => project("", d.sections, pageLayout("typst"));
function change(d, from, to) {
  const project = model(d);
  assert.ok(project.source.includes(from));
  const source = project.source.replace(from, to);
  const next = editMain(d, project, source);
  assert.equal(model(next).source, source);
  return next;
}
test("El título local sigue editable con el mismo ID tras pasar de 17 a 35 pt en main", () => {
  const d = sample();
  assert.equal(model(d).chapters[1].parts[1], original);
  const next = change(d, "17pt", "35pt");
  assert.deepEqual(next.sections[1].blocks[1], {
    ...d.sections[1].blocks[1],
    content: { level: 2, text: "Magnetostática", style: { size: 35 } },
  });
  assert.equal(next.sections[0], d.sections[0]);
  for (const i of [0, 2])
    assert.equal(next.sections[1].blocks[i], d.sections[1].blocks[i]);
  assert.equal(next.ops.length, 1);
  assert.equal(next.ops[0].targetBlockId, "local");
});
test("El tamaño incompleto queda como fuente hasta que se complete la segunda cifra", () => {
  const middle = change(sample(), "17pt", "3pt");
  assert.equal(middle.sections[1].blocks[1].type, "resource");
  const next = change(middle, "3pt", "35pt");
  assert.equal(next.sections[1].blocks[1].type, "heading");
  assert.equal(next.sections[1].blocks[1].content.style.size, 35);
  assert.equal(next.sections[1].blocks[1].blockId, "local");
  assert.equal(next.ops.length, 1);
});
test("El cuerpo conserva las marcas y fórmulas del título si solo cambia su estilo", () => {
  const d = sample("R_A **potencial** \\(x^2\\)");
  const { chapters, files } = model(d);
  const body = chapters[1].body.replace(
    "#show heading: set text(size: 17pt)",
    '#show heading: set text(size: 72pt, weight: "regular", style: "italic", fill: rgb("#123aBC"))\n#show heading: set align(center)\n#show heading: underline',
  );
  const next = editBody(d, chapters[1], body, files);
  const item = next.sections[1].blocks[1];
  assert.equal(item.blockId, "local");
  assert.equal(item.type, "heading");
  assert.equal(item.content.text, d.sections[1].blocks[1].content.text);
  assert.deepEqual(item.content.style, {
    size: 72,
    bold: false,
    italic: true,
    color: "#123aBC",
    align: "center",
    underline: true,
  });
  assert.equal(model(next).chapters[1].body, body);
});
test("Aplicar, editar y quitar el formato de una subsección mantiene sus referencias y su nivel", () => {
  const d = sample();
  const title = "== R\\_A \\#1";
  const styled =
    '#[\n#show heading: set text(size: 8pt, weight: "bold", style: "normal")\n#show heading: set par(justify: true)\n' +
    title +
    "\n]";
  const initial = change(d, title, styled);
  assert.deepEqual(initial.ops, [
    {
      operation: "styleSection",
      sectionId: "nested",
      style: { size: 8, bold: true, italic: false, align: "justify" },
    },
  ]);
  const altered = styled.replace("8pt", "35pt").replace("R\\_A", "R\\_B");
  const next = change(initial, styled, altered);
  assert.deepEqual(next.sections[1], {
    ...d.sections[1],
    title: "R_B #1",
    titleStyle: { size: 35, bold: true, italic: false, align: "justify" },
  });
  const cleared = change(next, altered, title);
  assert.equal(cleared.sections[1].titleStyle, undefined);
  assert.equal(cleared.sections[1].title, d.sections[1].title);
  assert.equal(cleared.sections[1].sectionId, d.sections[1].sectionId);
  assert.equal(cleared.sections[1].blocks, d.sections[1].blocks);
  assert.throws(() => change(next, "35pt", "3pt"), /pendiente/);
  assert.throws(() => change(next, "== R", "= R"), /pendiente/);
});
test("El lector distingue títulos locales de secciones, instrucciones y estilos ajenos", () => {
  assert.deepEqual(parseTypstHeading(local), {
    type: "heading",
    level: 2,
    text: "Magnetostática",
  });
  assert.deepEqual(parseTypstHeading(original), {
    type: "heading",
    level: 2,
    text: "Magnetostática",
    style: { size: 17 },
  });
  for (const source of [
    original.replace(local, "= Capítulo"),
    original.replace("17pt", "73pt"),
    original.replace("17pt", "17pt, size: 35pt"),
    original.replace("size: 17pt", 'fill: rgb("#abcd")'),
    original.replace("size: 17pt", 'font: "Custom"'),
    original.replace("level: 2", "level: 4"),
    original.replace("Magnetostática", "#custom[Campo]"),
    original.replace("#show", "#let x = 1\n#show"),
    original + "\n// texto ajeno",
    original + "\n" + local,
  ]) {
    assert.equal(parseTypstHeading(source), undefined, source);
    const next = change(sample(), original, source);
    assert.equal(next.sections[1].blocks[1].type, "resource");
    assert.equal(next.sections[1].blocks[1].content.text, source);
    assert.equal(next.sections[1].blocks[1].blockId, "local");
  }
});
