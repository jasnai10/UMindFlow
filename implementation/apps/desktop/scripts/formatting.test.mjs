import test from "node:test";
import assert from "node:assert/strict";
import {
  toggleBold,
  toggleBullets,
  continueList,
  runs,
} from "../src/formatting.ts";

test("Negrita reversible sobre una selección, con el resto intacto", () => {
  const title = "Operaciones y elementos diferenciales clave:";
  const text = title + "\n• Producto escalar";
  const edit = toggleBold(text, 0, title.length);
  assert.equal(edit.text, "**" + title + "**\n• Producto escalar");
  assert.equal(toggleBold(edit.text, edit.start, edit.end).text, text);
  assert.deepEqual(toggleBold("a", 1, 1), { text: "a****", start: 3, end: 3 });
});
test("La selección por líneas respeta viñetas existentes y fórmulas", () => {
  const text = "Título\n• Distancia\nTiempo \\(t\\)\nOtro";
  const edit = toggleBullets(text, 7, text.indexOf("Otro"));
  assert.equal(edit.text, "Título\n• Distancia\n• Tiempo \\(t\\)\nOtro");
  const marked = toggleBold(edit.text, edit.start, edit.end);
  assert.equal(
    marked.text,
    "Título\n• **Distancia**\n• **Tiempo \\(t\\)**\nOtro",
  );
  assert.equal(
    toggleBold(marked.text, marked.start, marked.end).text,
    edit.text,
  );
  assert.equal(
    toggleBullets(edit.text, edit.start, edit.end).text,
    "Título\nDistancia\nTiempo \\(t\\)\nOtro",
  );
});
test("Enter continúa la lista y se sale de una viñeta vacía", () => {
  const first = toggleBullets("", 0, 0);
  assert.deepEqual(first, { text: "• ", start: 2, end: 2 });
  const second = continueList("• Uno", 5, 5);
  assert.deepEqual(second, { text: "• Uno\n• ", start: 8, end: 8 });
  assert.equal(continueList(second.text, 8, 8).text, "• Uno\n");
  assert.equal(continueList("Texto", 5, 5), undefined);
});
test("Se distinguen título, viñetas pegadas y párrafo final sin interpretar HTML", () => {
  assert.deepEqual(
    runs("**Título**\n• Primero\n- Segundo\n* Tercero\n<b>final</b>"),
    [
      { list: false, lines: ["**Título**"] },
      { list: true, lines: ["Primero", "Segundo", "Tercero"] },
      { list: false, lines: ["<b>final</b>"] },
    ],
  );
});
