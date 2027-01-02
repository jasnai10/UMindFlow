import assert from "node:assert/strict";
import test from "node:test";
import { changedSpan, compareSnapshots } from "../src/comparison.ts";

const block = (blockId, text) => ({
  blockId,
  type: "paragraph",
  content: { text },
});
const section = (sectionId, ...blocks) => ({
  sectionId,
  title: "Ejemplo",
  blocks,
});
const doc = (...sections) => ({ schemaVersion: 1, notebookId: "n", sections });
const a = section("a", block("p", "Original"));
const b = section("b");
const first = doc(a, b);

test("Distingue identidad, altas y bajas aunque coincidan título y texto", () => {
  const other = doc(section("c", block("q", "Original")), b);
  const changes = compareSnapshots(first, other);
  assert.deepEqual(
    changes.filter((c) => !c.before).map((c) => c.id),
    ["section/c", "block/q"],
  );
  assert.deepEqual(
    changes.filter((c) => !c.after).map((c) => c.id),
    ["section/a", "block/p"],
  );
  assert.equal(changes.length, 4);
});

test("Un alta desplaza posiciones sin reordenar los elementos comunes", () => {
  const next = doc(
    section("c"),
    section("a", block("q", "Nuevo"), ...a.blocks),
    b,
  );
  const changes = compareSnapshots(first, next);
  assert.equal(changes.length, 2);
  assert.ok(changes.every((c) => !c.before && !c.moved && !c.edited));
  assert.ok(compareSnapshots(next, first).every((c) => !c.after));
});

test("Distingue cambios de orden y texto, sin modificar la base", () => {
  const copy = structuredClone(first);
  const next = doc(b, section("a", block("p", "Revisado")));
  const changes = compareSnapshots(first, next);
  assert.deepEqual(
    changes.filter((c) => c.moved).map((c) => c.id),
    ["section/b", "section/a"],
  );
  assert.deepEqual(
    changes.filter((c) => c.edited).map((c) => c.id),
    ["block/p"],
  );
  assert.deepEqual(first, copy);
  assert.deepEqual(compareSnapshots(first, copy), []);
});

test("Cambiar padre y editar el mismo párrafo conserva la identidad", () => {
  const next = doc(section("a"), section("b", block("p", "")));
  const changes = compareSnapshots(first, next);
  assert.equal(changes.length, 1);
  assert.ok(changes[0].moved && changes[0].edited);
  assert.equal(changes[0].after.text, "");
  assert.throws(() => compareSnapshots(first, { ...next, notebookId: "otro" }));
});

test("El resaltado conserva signos, saltos de línea y caracteres suplementarios", () => {
  assert.deepEqual(changedSpan("𝑥(+t)\n", "𝑥(−t)\n"), ["𝑥(", "+", "t)\n"]);
  assert.deepEqual(changedSpan("𝑥", "𝑦"), ["", "𝑥", ""]);
  assert.deepEqual(changedSpan("abc", "abcd"), ["abc", "", ""]);
  assert.deepEqual(changedSpan("aa", "a"), ["a", "a", ""]);
});
