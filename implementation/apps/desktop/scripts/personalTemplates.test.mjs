import assert from "node:assert/strict";
import test from "node:test";
import {
  captureTemplate,
  materialize,
  readTemplates,
  saveTemplate,
} from "../src/personalTemplates.ts";
import { draft, outline } from "../src/editor.ts";
import { place } from "../src/placement.ts";

function memory() {
  const map = new Map();
  return {
    getItem: (key) => map.get(key),
    setItem: (key, value) => map.set(key, value),
  };
}

const doc = draft([
  {
    sectionId: "book-0",
    title: "Texto libre",
    isBody: true,
    blocks: [
      {
        type: "heading",
        blockId: "h",
        content: { text: "Magnitudes", level: 2 },
      },
    ],
  },
  {
    sectionId: "book-1",
    title: "Corriente",
    blocks: [
      {
        blockId: "secret-1",
        type: "image",
        content: { assetId: "secret", caption: "secret caption" },
      },
      {
        blockId: "secret-2",
        type: "paragraph",
        content: { text: "secret text" },
      },
      {
        blockId: "secret-3",
        type: "resource",
        content: { kind: "link", text: "secret url", detail: "secret" },
      },
    ],
  },
  {
    sectionId: "book-2",
    parentSectionId: "book-1",
    title: "Unidades",
    blocks: [
      { type: "paragraph", blockId: "c", content: { text: "- secret item" } },
    ],
  },
]);
test("la plantilla conserva la jerarquía y separa los apuntes, recursos e identidades originales", () => {
  const saved = captureTemplate(" Física ", doc);
  assert.equal(saved.name, "Física");
  assert.doesNotMatch(JSON.stringify(saved), /secret|book-|blockId/);
  const apply = () =>
    place(
      draft([]),
      { kind: "template", sections: materialize(saved) },
      { sectionId: "", index: 0, edge: "before" },
    );
  const a = apply(),
    b = apply();
  assert.deepEqual(
    outline(a.sections).map((r) => r.number),
    ["", "1", "1.1"],
  );
  assert.equal(a.sections[0].blocks[0].content.text, "Magnitudes");
  assert.equal(a.sections[1].blocks[0].content.text, "");
  assert.equal(a.sections[2].blocks[0].content.text, "- ");
  assert.notEqual(
    a.sections[0].blocks[0].blockId,
    b.sections[0].blocks[0].blockId,
  );
});
test("rechaza duplicados, admite eliminar sin modificar el documento y no sobrescribe un catálogo ilegible", () => {
  const storage = memory(),
    copy = structuredClone(doc),
    template = captureTemplate("Mapa", doc);
  saveTemplate(storage, template);
  assert.deepEqual(readTemplates(storage), [template]);
  assert.throws(
    () => saveTemplate(storage, { ...template, name: "mapa" }),
    /nombre/,
  );
  assert.deepEqual(saveTemplate(storage, "Mapa"), []);
  assert.deepEqual(doc, copy);
  assert.throws(() => captureTemplate("Vacío", draft([])), /Escribe/);
  assert.throws(
    () =>
      saveTemplate(
        { getItem: () => "{}", setItem: () => assert.fail() },
        template,
      ),
    /leer/,
  );
});
