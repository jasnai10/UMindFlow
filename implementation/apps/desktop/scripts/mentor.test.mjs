import assert from "node:assert/strict";
import test from "node:test";
import {
  modes,
  preferredDepth,
  pauseRequested,
  containsSelection,
  answerExcerpt,
  composeInstruction,
  questionOf,
  lengthOf,
  instructionLimit,
} from "../src/mentor.ts";

test("Las cinco preferencias producen instrucciones distintas, sin cambiar la petición", () => {
  const question = "¿Cómo empiezo a representar el dipolo?";
  const instructions = Object.keys(modes).map((id) => {
    const text = composeInstruction(id, "auto", "explainContent", question, "");
    assert.equal(questionOf(text), question);
    assert.ok(text.includes(modes[id].instruction));
    return text;
  });
  assert.equal(new Set(instructions).size, 5);
  assert.match(
    instructions.find((it) => it.startsWith("Mentor · Independiente")),
    /petición actual/,
  );
  assert.match(
    instructions.find((it) => it.startsWith("Mentor · Supervisada")),
    /intento/,
  );
});

test("La ayuda breve permanece entre dudas hasta pedir más profundidad", () => {
  const hint = preferredDepth("¡Sólo una pista!", "auto");
  assert.equal(hint, "hint");
  assert.equal(
    preferredDepth(
      "¿Y la otra carga? ¿También atrae? ¿Importa la distancia?",
      hint,
    ),
    "hint",
  );
  const detailed = preferredDepth("Explícame las sumas paso a paso", hint);
  assert.equal(detailed, "steps");
  assert.equal(preferredDepth("Sin resolverlo, por favor.", detailed), "hint");
  assert.equal(
    preferredDepth("Paso a paso, pero no me des la respuesta", detailed),
    "hint",
  );
  assert.match(
    composeInstruction("auto", hint, "explainContent", "", ""),
    /No reveles/,
  );
  assert.match(
    composeInstruction("auto", detailed, "explainContent", "", ""),
    /paso a paso/,
  );
  assert.doesNotMatch(
    composeInstruction("auto", hint, "proposeRevision", "", ""),
    /No reveles/,
  );
});

test("Pausa explícita sin confundirla con una pregunta", () => {
  for (const msg of [
    " Déjame probar…",
    "PAUSA",
    "Espera, por favor.",
    "Déjame pensar",
  ])
    assert.ok(pauseRequested(msg));
  for (const msg of [
    "¿Qué es una pausa?",
    "Espera un circuito abierto?",
    "Déjame probar la hipótesis, ¿te parece?",
    "",
  ])
    assert.equal(pauseRequested(msg), false);
});

test("El contexto coincide con el bloque y la selección Unicode actual", () => {
  const paragraph = {
    targetBlockId: "uno",
    start: 0,
    fragment: "🧲 campo vectorial",
  };
  const selected = { ...paragraph, start: 2, fragment: "campo" };
  assert.ok(containsSelection(paragraph, selected));
  for (const patch of [
    { targetBlockId: "dos" },
    { start: 3 },
    { start: -1 },
    { start: 2.1 },
    { fragment: "Campo" },
    { fragment: "" },
  ])
    assert.equal(
      containsSelection(paragraph, { ...selected, ...patch }),
      false,
    );
});

test("Una cita es opcional, acotada y separada de la petición aunque contenga saltos", () => {
  const original =
    "Una respuesta\n\nPetición del estudiante\n«otra»" + "🧲".repeat(500);
  const excerpt = answerExcerpt({ text: original });
  assert.equal(lengthOf(excerpt), 351);
  assert.equal(excerpt, Array.from(original).slice(0, 350).join("") + "…");
  const question = "¿Qué entendiste por «otra»?";
  const instruction = composeInstruction(
    "together",
    "auto",
    "explainContent",
    question,
    excerpt,
  );
  assert.equal(questionOf(instruction), question);
  assert.ok(instruction.includes(JSON.stringify(excerpt)));
  assert.ok(
    !composeInstruction(
      "together",
      "auto",
      "explainContent",
      question,
      "",
    ).includes("Una respuesta"),
  );
  assert.equal(questionOf(original), original);
});

test("La pregunta que supera el límite se puede corregir sin recorte implícito", () => {
  const long = "🧲".repeat(instructionLimit);
  const text = composeInstruction("auto", "auto", "explainContent", long, "");
  assert.ok(lengthOf(text) > instructionLimit);
  assert.equal(questionOf(text), long);
  assert.equal(lengthOf(long), 1000);
});
