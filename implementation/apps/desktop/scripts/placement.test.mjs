import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import Ajv from "ajv";
import { content, draft, outline, source } from "../src/editor.ts";
import { canPlace, indicator, place, placedBlockId } from "../src/placement.ts";

const schema = JSON.parse(
  await readFile(
    new URL("../../../contracts/schemas/b00.schema.json", import.meta.url),
    "utf8",
  ),
);
const valid = new Ajv()
  .addSchema(schema)
  .compile({ $ref: schema.$id + "#/definitions/Change" });

function drop(d, item, spot) {
  const previous = structuredClone(d);
  assert.ok(canPlace(d, item, spot));
  const result = place(d, item, spot);
  assert.notEqual(result, d);
  assert.deepEqual(d, previous);
  for (const op of result.ops) assert.ok(valid(op), JSON.stringify(op));
  return result;
}
function reject(d, item, spot) {
  assert.equal(canPlace(d, item, spot), false);
  assert.equal(place(d, item, spot), d);
}
const before = (sectionId, index = -1) => ({
  sectionId,
  index,
  edge: "before",
});
const after = (sectionId, index = -1) => ({ sectionId, index, edge: "after" });
const section = (sectionId, text = "", parentSectionId = null) => ({
  sectionId,
  title: sectionId,
  parentSectionId,
  blocks: Array.from(text, (blockId) => ({
    blockId,
    type: "paragraph",
    content: { text: blockId },
  })),
});
const tree = () =>
  draft([
    section("A1", "x", "A"),
    section("A11", "yz", "A1"),
    section("A2", "", "A"),
    section("A", "ab"),
    section("B", "c"),
    section("C", "d"),
    section("B1", "e", "B"),
  ]);
const titles = (d) =>
  outline(d.sections).map((r) => r.number + r.section.title);
const values = (d, title) =>
  d.sections.find((s) => s.title === title).blocks.map(source);
const block = (blockId) => ({ kind: "block", blockId });
const branch = (sectionId) => ({ kind: "section", sectionId });
const create = (title, subsection = false) => ({
  kind: "create",
  title,
  subsection,
});
const insert = (type, text) => ({
  kind: "insert",
  content: content(type, text),
});
const row = (title, depth = 0, blocks = []) => ({ title, depth, blocks });

test("Se calcula la posición tras retirar el bloque en todos los intervalos de la misma sección", () => {
  const d = draft([section("A", "abcd")]);
  for (const id of "abcd") {
    for (let index = 0; index <= 4; index++) {
      for (const spot of [before("A", index), after("A", index)]) {
        const order = Array.from("abcd");
        order[order.indexOf(id)] = "";
        order.splice(index + Number(spot.edge === "after"), 0, id);
        const expected = order.join("");
        if (expected === "abcd") reject(d, block(id), spot);
        else {
          const next = drop(d, block(id), spot);
          assert.equal(values(next, "A").join(""), expected);
          assert.deepEqual(next.ops, [
            {
              operation: "moveBlock",
              targetBlockId: id,
              index: expected.indexOf(id),
            },
          ]);
        }
      }
    }
  }
});

test("Mover antes de títulos preserva IDs, estilos y la posición del cuerpo libre", () => {
  const d = tree();
  const heading = {
    blockId: "h",
    type: "heading",
    content: { level: 1, text: "Título", style: { size: 42 } },
    predecessorIds: ["old"],
  };
  d.sections[3].blocks.push(heading);
  const first = drop(d, block("h"), before("A"));
  assert.deepEqual(first.sections[0].blocks, [heading]);
  assert.ok(first.sections[0].isBody);
  assert.deepEqual(
    first.ops.map((o) => o.operation),
    ["createSection", "moveBlock"],
  );
  const middle = drop(first, block("h"), before("A2"));
  assert.deepEqual(values(middle, "A11"), ["y", "z", "Título"]);
  const next = drop(middle, block("h"), after("B"));
  assert.deepEqual(values(next, "B"), ["Título", "c"]);
  assert.equal(next.ops.at(-1).sectionId, "B");
  assert.equal(next.sections.filter((s) => s.isBody).length, 1);
});

test("La rama viaja con sus descendientes y la línea se coloca en su extremo real", () => {
  const d = tree();
  assert.deepEqual(indicator(d, branch("A"), after("B")), after("B1", 0));
  const moved = drop(d, branch("A"), after("B1", 0));
  assert.deepEqual(titles(moved), [
    "1B",
    "1.1B1",
    "2A",
    "2.1A1",
    "2.1.1A11",
    "2.2A2",
    "3C",
  ]);
  assert.deepEqual(moved.ops, [
    {
      operation: "moveSection",
      index: 1,
      parentSectionId: null,
      sectionId: "A",
    },
  ]);
  assert.deepEqual(indicator(moved, branch("A1"), after("A2")), after("A2", 0));
  const child = drop(moved, branch("A1"), after("A2"));
  assert.deepEqual(titles(child).slice(2, 6), [
    "2A",
    "2.1A2",
    "2.2A1",
    "2.2.1A11",
  ]);
  assert.deepEqual(child.ops.at(-1), {
    operation: "moveSection",
    index: 1,
    parentSectionId: "A",
    sectionId: "A1",
  });
  assert.deepEqual(
    titles(drop(child, branch("A1"), before("A2"))),
    titles(moved),
  );
  reject(d, branch("A"), after("A11"));
  reject(d, branch("A1"), after("B1"));
  reject(d, branch("A"), before("B"));
});

test("El texto libre admite bloques individuales y plantillas sin secciones en el punto indicado", () => {
  const d = drop(draft([]), insert("h2", "Ejemplos"), before("", 0));
  const body = d.sections[0];
  assert.ok(body.isBody);
  const list = drop(d, insert("list", "uno\ndos"), after(body.sectionId, 0));
  const template = {
    kind: "template",
    sections: [
      row("", 0, [content("paragraph", "Texto"), content("note", "Pista")]),
    ],
  };
  const next = drop(list, template, before(body.sectionId, 1));
  assert.deepEqual(
    next.sections[0].blocks.map((b) => b.type),
    ["heading", "paragraph", "note", "list"],
  );
  assert.equal(next.sections.length, 1);
  assert.deepEqual(
    next.ops.slice(-2).map((o) => o.index),
    [1, 2],
  );
});

test("Crear una sección entre bloques conserva los posteriores y reutiliza la división activa", () => {
  const body = { ...section("body", "abcd"), divisionId: "tab", isBody: true };
  const d = draft([body, { ...section("B"), divisionId: "tab" }]);
  const next = drop(d, create("A"), after("body", 1));
  assert.deepEqual(values(next, "body"), ["a", "b"]);
  assert.deepEqual(values(next, "A"), ["c", "d"]);
  assert.deepEqual(titles(next), ["body", "1A", "2B"]);
  assert.ok(next.sections.every((s) => s.divisionId === "tab"));
  assert.deepEqual(
    next.ops.map((o) => [o.operation, o.index]),
    [
      ["createSection", 1],
      ["moveBlock", 0],
      ["moveBlock", 1],
    ],
  );
  assert.equal(next.ops[0].divisionId, "tab");
  const third = drop(
    next,
    create("A1", true),
    after(next.sections[1].sectionId, 0),
  );
  assert.deepEqual(titles(third), ["body", "1A", "1.1A1", "2B"]);
  assert.deepEqual(values(third, "A1"), ["d"]);
  assert.equal(third.ops.at(-1).targetBlockId, "d");
});

test("Una sección nueva conserva las ramas previas y una subsección puede preceder a su hermana", () => {
  const d = tree();
  const item = create("X");
  assert.deepEqual(indicator(d, item, after("A")), after("A2", 0));
  assert.deepEqual(indicator(d, item, before("A1")), before("A"));
  const next = drop(d, item, after("A"));
  assert.deepEqual(titles(next).slice(3, 6), ["1.2A2", "2X", "3B"]);
  const child = drop(next, create("Y", true), before("A2"));
  assert.deepEqual(titles(child).slice(2, 6), [
    "1.1.1A11",
    "1.2Y",
    "1.3A2",
    "2X",
  ]);
  assert.equal(child.ops.at(-1).index, 1);
  assert.equal(child.ops.at(-1).parentSectionId, "A");
});

test("Una plantilla con introducción libre y varias ramas renueva identidades y resuelve los padres locales", () => {
  const item = {
    kind: "template",
    sections: [
      row("", 0, [content("h1", "Informe")]),
      row("Método"),
      row("Prueba", 1, [content("note", "Verificar")]),
      row("Detalle", 2),
      row("Resultados"),
    ],
  };
  const d = tree();
  const next = drop(d, item, before("A"));
  assert.deepEqual(titles(next).slice(0, 6), [
    "Texto libre",
    "1Método",
    "1.1Prueba",
    "1.1.1Detalle",
    "2Resultados",
    "3A",
  ]);
  assert.deepEqual(values(next, "Texto libre"), ["Informe"]);
  assert.deepEqual(values(next, "Prueba"), ["Verificar"]);
  assert.deepEqual(
    next.ops.filter((o) => o.operation === "createSection").map((o) => o.index),
    [0, 1, 0, 0, 2],
  );
  const again = drop(next, item, before("B"));
  const ids = again.sections.flatMap((s) => [
    s.sectionId,
    ...s.blocks.map((b) => b.blockId),
  ]);
  assert.equal(ids.length, new Set(ids).size);
  assert.equal(again.sections.filter((s) => s.isBody).length, 1);
});

test("Sin destino, entre divisiones, con jerarquía inválida o al superar el límite no hay cambios parciales", () => {
  const d = tree();
  reject(d, block("missing"), before("A"));
  reject(d, insert("paragraph", ""), before("missing"));
  reject(d, block("x"), after("B", 2));
  reject(d, create(" "), after("A"));
  reject(d, create("hijo", true), before("A"));
  reject(d, branch("missing"), after("A"));
  const mixed = draft([
    section("A", "a"),
    { ...section("B", "b"), divisionId: "other" },
  ]);
  reject(mixed, block("a"), after("B"));
  for (const sections of [
    [],
    [row("X", 1)],
    [row("X"), row("Z", 2)],
    [row("X"), row("")],
    [row("", 0, [])],
    [row("  ")],
  ])
    reject(d, { kind: "template", sections }, after("C"));
  const full = {
    ...d,
    ops: Array(511).fill({
      operation: "renameSection",
      title: "A",
      sectionId: "A",
    }),
  };
  reject(full, insert("paragraph", "p"), before("A"));
  reject(full, create("Z"), before("C", 0));
  assert.equal(place(full, create("Z"), after("C")).ops.length, 512);
});

const styles = [1, 3, 2].map((columns) => ({
  columns,
  align: "justify",
  spacing: 1.5,
  indent: 1,
}));
const lines = ["🧲 **Campo**", "• \\[x\n+y\\]", "Fuerza"];
function paragraphs() {
  const a = section("A", "ah");
  a.blocks[0].content = { text: lines.join("\n"), styles };
  a.blocks[1] = {
    blockId: "h",
    type: "heading",
    content: { text: "Contexto", level: 1 },
  };
  const b = section("B", "b");
  b.blocks[0].content.text = "Inicio\nFin";
  return draft([a, b]);
}

test("Sostener un párrafo de Intro reordena su fórmula y su formato dentro del bloque", () => {
  const d = paragraphs(),
    item = { ...block("a"), line: 1 };
  const spot = { ...before("A", 0), line: 0 };
  const next = drop(d, item, spot);
  assert.deepEqual(indicator(d, item, spot), spot);
  assert.deepEqual(next.sections[0].blocks[0].content, {
    text: [lines[1], lines[0], lines[2]].join("\n"),
    styles: [styles[1], styles[0], styles[2]],
  });
  assert.equal(next.ops.length, 1);
  assert.equal(placedBlockId(d, next, item), "a");
  const end = drop(d, item, before("A", 1));
  assert.deepEqual(values(end, "A"), [
    [lines[0], lines[2], lines[1]].join("\n"),
    "Contexto",
  ]);
  reject(d, item, { ...after("A", 0), line: 0 });
  reject(d, item, { ...before("A", 0), line: 1 });
  reject(d, { ...item, line: 3 }, spot);
  reject(d, item, { ...spot, line: -1 });
  reject(d, item, { ...spot, index: 1 });
});

test("Mover una línea entre bloques conserva ambos identificadores y enfoca el destino", () => {
  const d = paragraphs(),
    item = { ...block("a"), line: 1 };
  const next = drop(d, item, { ...after("B", 0), line: 0 });
  assert.deepEqual(values(next, "A"), [lines[0] + "\n" + lines[2], "Contexto"]);
  assert.equal(
    next.sections[1].blocks[0].content.text,
    "Inicio\n" + lines[1] + "\nFin",
  );
  assert.deepEqual(next.sections[1].blocks[0].content.styles[1], styles[1]);
  assert.deepEqual(
    next.ops.map((op) => op.targetBlockId),
    ["a", "b"],
  );
  assert.equal(placedBlockId(d, next, item), "b");
});

test("Intercalar un encabezado divide por punto de código y retira el salto separador", () => {
  const d = paragraphs(),
    spot = { ...after("A", 0), line: 1 };
  const next = drop(d, block("h"), spot);
  const [left, heading, right] = next.sections[0].blocks;
  assert.deepEqual([left, heading, right].map(source), [
    lines.slice(0, 2).join("\n"),
    "Contexto",
    lines[2],
  ]);
  assert.deepEqual(left.content.styles, styles.slice(0, 2));
  assert.deepEqual(right.content.styles, styles.slice(2));
  assert.equal(next.ops[0].operation, "splitBlock");
  assert.equal(next.ops[0].offset, Array.from(source(left)).length);
  assert.deepEqual(left.predecessorIds, ["a"]);
  assert.deepEqual(right.predecessorIds, ["a"]);
  assert.equal(heading.blockId, "h");
  assert.equal(placedBlockId(d, next, block("h")), "h");
  reject(d, block("a"), spot);
  const tooMany = {
    ...d,
    ops: Array(509).fill({
      operation: "renameSection",
      sectionId: "B",
      title: "B",
    }),
  };
  reject(tooMany, block("h"), spot);
});

test("Al sacar una línea del bloque hacia la cabecera de otra sección se conserva su antecedente", () => {
  const d = paragraphs(),
    item = { ...block("a"), line: 1 };
  const next = drop(d, item, after("B"));
  assert.deepEqual(values(next, "A"), [lines[0] + "\n" + lines[2], "Contexto"]);
  const moved = next.sections[1].blocks[0];
  assert.deepEqual(moved.content, { text: lines[1], styles: [styles[1]] });
  assert.deepEqual(moved.predecessorIds, ["a"]);
  assert.equal(placedBlockId(d, next, item), moved.blockId);
});

test("Secciones y plantillas pueden caer entre los párrafos de Intro respetando blancos y ramas", () => {
  const d = paragraphs();
  const spot = { ...before("A", 0), line: 1 };
  const created = drop(d, create("Ideas"), spot);
  assert.deepEqual(values(created, "A"), [lines[0]]);
  assert.deepEqual(values(created, "Ideas"), [
    lines.slice(1).join("\n"),
    "Contexto",
  ]);
  const note = content("note", "Pista");
  const template = {
    kind: "template",
    sections: [row("", 0, [note, content("paragraph", "Texto")])],
  };
  const blocks = drop(d, template, spot);
  assert.deepEqual(values(blocks, "A"), [
    lines[0],
    "Pista",
    "Texto",
    lines.slice(1).join("\n"),
    "Contexto",
  ]);
  assert.equal(
    placedBlockId(d, blocks, template),
    blocks.sections[0].blocks[1].blockId,
  );
  const blank = draft([section("F", "f")]);
  for (const text of ["\n", "\n𝓧", "𝓧\n"]) {
    blank.sections[0].blocks[0].content.text = text;
    const item = insert("h1", "Título");
    const next = drop(blank, item, { ...before("F", 0), line: 1 });
    const [left, right] = text.split("\n");
    assert.deepEqual(values(next, "F"), [left, "Título", right]);
    assert.equal(
      placedBlockId(blank, next, item),
      next.sections[0].blocks[1].blockId,
    );
  }
});
