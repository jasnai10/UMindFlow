import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import Ajv from "ajv";
import {
  add,
  append,
  beforeSection,
  branch,
  content,
  draft,
  outline,
  pageLayout,
  removeSection,
  rename,
  replace,
  stepBlock,
  writable,
} from "../src/editor.ts";
import { joinTab, saveTab, tabDraft, tabLayout } from "../src/divisions.ts";
import { editMain, project } from "../src/project.ts";

const schema = JSON.parse(
  await readFile(
    new URL("../../../contracts/schemas/b00.schema.json", import.meta.url),
    "utf8",
  ),
);
const validChange = new Ajv({ strict: true })
  .addSchema(schema)
  .compile({ $ref: schema.$id + "#/definitions/Change" });
function checkOps(d) {
  for (const op of d.ops)
    assert.ok(
      validChange(op),
      JSON.stringify({ op, errors: validChange.errors }),
    );
}
const paragraph = (blockId, text = blockId) => ({
  blockId,
  type: "paragraph",
  content: { text },
});
const section = (sectionId, blocks = [], parentSectionId = null) => ({
  sectionId,
  title: sectionId,
  parentSectionId,
  blocks,
});
const get = (d, id) => d.sections.find((s) => s.sectionId === id);
const ids = (s) => s.blocks.map((b) => b.blockId);
const render = (d, format = "typst") =>
  project("Cuaderno", d.sections, pageLayout(format));
const numbers = (d) =>
  outline(d.sections).map((row) => [row.section.sectionId, row.number]);

// El orden en la revisión puede ser distinto del recorrido de lectura.
function tree() {
  return draft([
    section("nieto", [paragraph("n")], "hijo"),
    section("hijo", [], "tema"),
    section("tema", [paragraph("a"), paragraph("b")]),
    section("siguiente", [paragraph("c")]),
  ]);
}

test("Subir el primer bloque crea un único cuerpo sin numerar y conserva estilo, identidad y antecedentes", () => {
  const heading = {
    blockId: "localTitle",
    predecessorIds: ["oldTitle"],
    type: "heading",
    content: {
      level: 2,
      text: "Magnetostática",
      style: { size: 17, color: "#123456" },
    },
  };
  const d = draft([section("Campo", [heading, paragraph("p")])]);
  const original = structuredClone(d);
  const moved = stepBlock(d, d.sections[0], 0, -1);
  const [body, topic] = moved.sections;
  assert.equal(body.isBody, true);
  assert.deepEqual(body.blocks, [heading]);
  assert.deepEqual(ids(topic), ["p"]);
  assert.deepEqual(numbers(moved), [
    [body.sectionId, ""],
    ["Campo", "1"],
  ]);
  assert.deepEqual(moved.ops, [
    {
      operation: "createSection",
      sectionId: body.sectionId,
      title: body.title,
      parentSectionId: null,
      index: 0,
      isBody: true,
    },
    {
      operation: "moveBlock",
      targetBlockId: heading.blockId,
      sectionId: body.sectionId,
      index: 0,
    },
  ]);
  for (const format of ["typst", "latex", "markdown"]) {
    const { source, chapters } = render(moved, format);
    assert.equal(chapters[0].heading, "");
    assert.ok(
      source.indexOf("Magnetostática") >= 0 &&
        source.indexOf("Magnetostática") < source.indexOf("Campo"),
    );
    assert.ok(!source.includes(body.title));
  }
  const model = render(moved);
  const edited = editMain(moved, model, model.source.replace("17pt", "35pt"));
  const restored = stepBlock(edited, edited.sections[0], 0, 1);
  assert.deepEqual(ids(get(restored, "Campo")), ["localTitle", "p"]);
  assert.deepEqual(get(restored, "Campo").blocks[0], {
    ...heading,
    content: {
      ...heading.content,
      style: { ...heading.content.style, size: 35 },
    },
  });
  assert.deepEqual(restored.ops.at(-1), {
    operation: "moveBlock",
    targetBlockId: "localTitle",
    sectionId: "Campo",
    index: 0,
  });
  assert.ok(render(restored).source.startsWith("= Campo"));
  const again = stepBlock(restored, get(restored, "Campo"), 0, -1);
  assert.equal(again.sections.filter((s) => s.isBody).length, 1);
  assert.equal(again.sections[0].sectionId, body.sectionId);
  assert.deepEqual(d, original);
  checkOps(again);
});

test("Mover dentro de la sección y hacia un hijo vacío o un hermano sigue el orden visual", () => {
  const d = tree();
  const swapped = stepBlock(d, get(d, "tema"), 0, 1);
  assert.deepEqual(ids(get(swapped, "tema")), ["b", "a"]);
  assert.deepEqual(swapped.ops[0], {
    operation: "moveBlock",
    targetBlockId: "a",
    index: 1,
  });
  const child = stepBlock(swapped, get(swapped, "tema"), 1, 1);
  assert.deepEqual(ids(get(child, "hijo")), ["a"]);
  assert.deepEqual(ids(get(child, "tema")), ["b"]);
  assert.deepEqual(child.ops.at(-1), {
    operation: "moveBlock",
    targetBlockId: "a",
    sectionId: "hijo",
    index: 0,
  });
  const down = stepBlock(child, get(child, "nieto"), 0, 1);
  assert.deepEqual(ids(get(down, "siguiente")), ["n", "c"]);
  assert.deepEqual(ids(get(down, "nieto")), []);
  const up = stepBlock(down, get(down, "siguiente"), 0, -1);
  assert.deepEqual(up.sections, child.sections);
  const previous = stepBlock(up, get(up, "siguiente"), 0, -1);
  assert.deepEqual(ids(get(previous, "nieto")), ["n", "c"]);
  assert.deepEqual(previous.ops.at(-1), {
    operation: "moveBlock",
    targetBlockId: "c",
    sectionId: "nieto",
    index: 1,
  });
  assert.deepEqual(numbers(previous), numbers(d));
  checkOps(previous);
});

test("Insertar antes del primer título reutiliza el texto libre. Antes del siguiente respeta la última subsección", () => {
  const d = tree();
  const first = beforeSection(d, get(d, "tema"));
  assert.ok(first.section.isBody);
  const withEmpty = append(
    first.draft,
    first.section,
    content("paragraph", ""),
  );
  const id = withEmpty.sections[0].blocks[0].blockId;
  const filled = replace(
    withEmpty,
    withEmpty.sections[0],
    0,
    content("paragraph", "Prólogo"),
  );
  const again = beforeSection(filled, get(filled, "tema"));
  assert.equal(again.draft, filled);
  assert.equal(again.section.sectionId, first.section.sectionId);
  assert.equal(again.section.blocks[0].blockId, id);
  assert.equal(filled.ops[1].blockId, id);
  assert.equal(filled.ops.length, 2);
  const middle = beforeSection(filled, get(filled, "siguiente"));
  assert.equal(middle.section.sectionId, "nieto");
  const inserted = append(
    middle.draft,
    middle.section,
    content("paragraph", "Intermedio"),
  );
  assert.equal(inserted.ops.at(-1).index, 1);
  assert.equal(inserted.ops.at(-1).sectionId, "nieto");
  const model = render(inserted);
  assert.ok(model.source.startsWith("Prólogo\n\n= tema"));
  assert.ok(
    model.source.includes("=== nieto\n\nn\n\nIntermedio\n\n= siguiente"),
  );
  const edited = editMain(
    inserted,
    model,
    model.source.replace("Intermedio", "Enlace"),
  );
  assert.equal(
    get(edited, "nieto").blocks[1].blockId,
    inserted.ops.at(-1).blockId,
  );
  assert.equal(get(edited, "siguiente"), get(d, "siguiente"));
  checkOps(edited);
});

test("Sin destino, con una referencia obsoleta o en los límites se conserva el borrador", () => {
  const d = tree();
  const first = stepBlock(d, get(d, "tema"), 0, -1);
  const body = first.sections[0];
  const stale = get(d, "tema");
  assert.equal(stepBlock(first, body, 0, -1), first);
  assert.equal(stepBlock(first, get(first, "siguiente"), 0, 1), first);
  assert.equal(stepBlock(first, get(first, "hijo"), 0, -1), first);
  assert.equal(stepBlock(first, body, -1, 1), first);
  assert.equal(stepBlock(first, stale, 0, 1), first);
  assert.equal(beforeSection(first, stale), undefined);
  assert.equal(beforeSection(first, body), undefined);
  assert.deepEqual(branch(first, body), []);
  assert.equal(removeSection(first, body), first);
  assert.equal(removeSection(first, section("ausente")), first);
});

test("Borrar una rama con nombres vacíos retira sus renombrados provisionales y conserva lo que salió de ella", () => {
  let d = tree();
  d = rename(d, "tema", "");
  d = rename(d, "siguiente", "Otra sección");
  d = rename(d, "hijo", "  ");
  d = rename(d, "nieto", "");
  d = stepBlock(d, get(d, "nieto"), 0, 1);
  const before = structuredClone(d);
  const target = get(d, "tema");
  assert.deepEqual(
    branch(d, target).map((s) => s.sectionId),
    ["tema", "hijo", "nieto"],
  );
  const deleted = removeSection(d, target);
  assert.deepEqual(numbers(deleted), [["siguiente", "1"]]);
  assert.deepEqual(ids(deleted.sections[0]), ["n", "c"]);
  assert.deepEqual(deleted.ops, [
    {
      operation: "renameSection",
      sectionId: "siguiente",
      title: "Otra sección",
    },
    {
      operation: "moveBlock",
      targetBlockId: "n",
      sectionId: "siguiente",
      index: 0,
    },
    { operation: "removeSection", sectionId: "tema" },
  ]);
  assert.equal(render(deleted).source, "= Otra sección\n\nn\n\nc");
  assert.deepEqual(d, before);
  checkOps(deleted);
});

test("Quitar la última sección deja una hoja nueva disponible sin materializarla en el borrador", () => {
  const d = add(draft([]), "Introducción");
  const pending = rename(d, d.sections[0].sectionId, "");
  const cleared = removeSection(pending, pending.sections[0]);
  assert.deepEqual(cleared.sections, []);
  assert.equal(render(cleared).source, "");
  const surface = writable(cleared);
  assert.equal(surface.sections[0].isBody, true);
  assert.notEqual(surface.sections[0].sectionId, d.sections[0].sectionId);
  assert.equal(cleared.ops.length, 2);
  checkOps(cleared);
});

test("Un alta y una baja en el mismo lote conservan la división de origen al mover un bloque al cuerpo", () => {
  const base = add(draft([]), "Tema");
  const other = saveTab(base, pageLayout(), { title: "Ondas", color: "teal" });
  const second = tabDraft(
    other.draft,
    other.id,
    tabLayout(other.draft.layout, other.id),
  );
  const middle = joinTab(
    other.draft,
    other.draft.layout,
    second,
    add(second, "Tema"),
    other.id,
  );
  const { draft: full, id } = saveTab(middle, middle.layout, {
    title: "Campos",
    color: "blue",
  });
  const visible = tabDraft(full, id, tabLayout(full.layout, id));
  let next = add(visible, "Tema");
  const root = next.sections[0].sectionId;
  next = append(next, next.sections[0], content("paragraph", "Introducción"));
  const block = next.sections[0].blocks[0];
  next = stepBlock(next, next.sections[0], 0, -1);
  next = removeSection(next, get(next, root));
  const joined = joinTab(full, full.layout, visible, next, id);
  const creations = joined.ops.filter((op) => op.operation === "createSection");
  assert.deepEqual(
    creations.map((op) => op.divisionId),
    [undefined, other.id, id, id],
  );
  assert.equal(creations[2].sectionId, root);
  assert.equal(joined.ops.at(-2).sectionId, creations[3].sectionId);
  assert.equal(joined.ops.at(-2).targetBlockId, block.blockId);
  assert.equal(joined.ops.at(-1).sectionId, root);
  assert.deepEqual(joined.sections.slice(0, -1), full.sections);
  const active = tabDraft(joined, id, tabLayout(joined.layout, id));
  assert.equal(active.sections.length, 1);
  assert.deepEqual(active.sections[0].blocks, [block]);
  assert.equal(render(active).source, "Introducción");
  for (const tab of ["", other.id]) {
    const hidden = tabDraft(joined, tab, tabLayout(joined.layout, tab));
    assert.equal(hidden.sections.length, 1);
    assert.equal(hidden.sections[0].title, "Tema");
    assert.equal(stepBlock(hidden, hidden.sections[0], 0, 1), hidden);
  }
  checkOps(joined);
});
