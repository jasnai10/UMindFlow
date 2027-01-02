import assert from "node:assert/strict";
import test from "node:test";
import {
  documentOutline,
  entryAt,
  visibleEntries,
} from "../src/documentOutline.ts";
import { tabDraft } from "../src/divisions.ts";
import { draft, pageLayout, writable } from "../src/editor.ts";

const heading = (blockId, level, text) => ({
  blockId,
  type: "heading",
  content: { level, text },
});
const paragraph = (blockId, text) => ({
  blockId,
  type: "paragraph",
  content: { text },
});

test("Un documento sin títulos queda libre de entradas e índices ficticios", () => {
  const initial = writable(draft([]));
  assert.deepEqual(documentOutline(initial.sections), []);
  initial.sections[0].blocks.push(
    paragraph("p", "1. Texto libre\n**Negrita**\n# Esto es texto"),
    heading("empty", 1, "  "),
    {
      blockId: "code",
      type: "resource",
      content: { kind: "code", text: "= Ejemplo" },
    },
  );
  assert.deepEqual(documentOutline(initial.sections), []);
});

test("La estructura detecta los tres niveles de encabezado sin numeración ni ramas inventadas", () => {
  const initial = writable(draft([]));
  const [body] = initial.sections;
  body.blocks = [
    paragraph("intro", "Contexto"),
    heading("a", 1, "Introducción"),
    heading("b", 3, "Medidas"),
    paragraph("description", "Texto de las medidas"),
    heading("c", 2, "Muestra"),
    heading("d", 3, "Equipo"),
    heading("e", 1, "Resultados"),
  ];
  const before = structuredClone(initial);
  const rows = documentOutline(initial.sections);
  assert.deepEqual(
    rows.map(({ title, depth, number, blockIndex }) => [
      title,
      depth,
      number,
      blockIndex,
    ]),
    [
      ["Introducción", 1, "", 1],
      ["Medidas", 2, "", 2],
      ["Muestra", 2, "", 4],
      ["Equipo", 3, "", 5],
      ["Resultados", 1, "", 6],
    ],
  );
  assert.equal(entryAt(rows, body.sectionId, 0), undefined);
  assert.equal(entryAt(rows, body.sectionId, 3), rows[1]);
  assert.equal(entryAt(rows, body.sectionId, 4), rows[2]);
  assert.deepEqual(initial, before);
});

test("Cada división mantiene su árbol y los títulos locales conservan la numeración de las secciones", () => {
  const current = draft([
    {
      sectionId: "free",
      title: "Texto libre",
      isBody: true,
      blocks: [heading("short", 1, "Apertura")],
    },
    {
      sectionId: "s",
      title: "Método",
      blocks: [
        paragraph("p", "Notas"),
        heading("first", 1, "Medidas"),
        heading("nested", 2, "Ajuste"),
      ],
    },
    { sectionId: "t", title: "Conclusiones", blocks: [] },
    {
      sectionId: "child",
      title: "Datos",
      parentSectionId: "s",
      blocks: [heading("second", 3, "Medidas")],
    },
    { sectionId: "other", title: "Ondas", divisionId: "waves", blocks: [] },
  ]);
  const read = (id) =>
    documentOutline(tabDraft(current, id, pageLayout()).sections);
  const rows = read("");
  assert.deepEqual(
    rows.map(({ number, depth, title }) => [number, depth, title]),
    [
      ["", 1, "Apertura"],
      ["1", 1, "Método"],
      ["", 2, "Medidas"],
      ["", 3, "Ajuste"],
      ["1.1", 2, "Datos"],
      ["", 3, "Medidas"],
      ["2", 1, "Conclusiones"],
    ],
  );
  assert.deepEqual(
    read("waves").map((row) => row.title),
    ["Ondas"],
  );
  assert.deepEqual(read("empty"), []);
  assert.equal(entryAt(rows, "s", 0), rows[1]);
  assert.equal(entryAt(rows, "child", 0), rows[5]);
  assert.equal(entryAt(rows, "other", 0), undefined);
  assert.equal(rows[5].parentId, rows[4].id);
  assert.notEqual(rows[5].id, rows[2].id);
});

test("Plegar y renombrar conserva el destino por identidad aunque cambie la posición", () => {
  const section = {
    sectionId: "a",
    title: "Ensayo",
    blocks: [
      heading("one", 1, "Toma"),
      heading("two", 2, "Medida"),
      heading("three", 1, "Resumen"),
    ],
  };
  const rows = documentOutline([section]);
  const selected = rows[2].id;
  const folded = new Set([rows[1].id]);
  section.blocks.unshift(paragraph("preface", "Introducción"));
  section.blocks[1].content.text = "Toma inicial";
  const renamed = documentOutline([section]);
  const result = visibleEntries(renamed, folded, selected);
  assert.deepEqual(
    result.visible.map((e) => e.title),
    ["Ensayo", "Toma inicial", "Resumen"],
  );
  assert.equal(result.active, rows[1].id);
  assert.equal(renamed[2].blockIndex, 2);
  folded.add(rows[0].id);
  assert.deepEqual(visibleEntries(renamed, folded, selected).visible, [
    renamed[0],
  ]);
  assert.equal(
    visibleEntries(renamed, new Set(), selected).active,
    renamed[2].id,
  );
});
