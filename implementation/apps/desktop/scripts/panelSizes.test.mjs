import { test } from "node:test";
import assert from "node:assert/strict";
import {
  deskSizes,
  dragWidth,
  proofSize,
  savedWidth,
} from "../src/panelSizes.ts";

test("El arrastre desplaza el borde en la dirección del puntero y respeta ambos extremos", () => {
  const span = { min: 218, max: 660, value: 330 };
  assert.equal(dragWidth(span, "library", 64), 394);
  assert.equal(dragWidth(span, "library", -200), 218);
  for (const pane of ["side", "pages", "source"]) {
    assert.equal(dragWidth(span, pane, 64), 266);
    assert.equal(dragWidth(span, pane, -400), 660);
  }
});

test("El editor conserva espacio al reabrir paneles grandes en otra pantalla", () => {
  for (const width of [760, 940, 1050, 1051, 1140, 1536, 1920, 2400]) {
    for (const library of [false, true]) {
      for (const [side, pages] of [
        [false, false],
        [false, true],
        [true, false],
      ]) {
        const panes = deskSizes(width, library, side, pages, 760, 770);
        const left = panes.library.value;
        const right = panes.side.value;
        const center = width - left - right;
        if (!library || (width <= 1050 && (side || pages)))
          assert.equal(left, 0);
        else assert.ok(left >= 218 && left <= panes.library.max);
        if (side) assert.ok(right >= 312 && right <= panes.side.max);
        else assert.equal(right, 0);
        const proof = pages ? proofSize(center, "pages", 0.8).value : 0;
        if (pages) assert.ok(proof >= 300);
        assert.ok(center - proof >= 448);
      }
    }
  }
});

test("La biblioteca, el lateral y ambos visores conservan preferencias independientes", () => {
  for (const value of [null, "", "NaN", "Infinity", "-1", "sin ajuste"])
    assert.equal(savedWidth(value), undefined);
  assert.equal(savedWidth("309"), 309);
  const { library, side } = deskSizes(1440, true, true, false, 309, 465);
  assert.equal(library.value, 309);
  assert.equal(side.value, 465);
  assert.equal(proofSize(760, "source", 0.4), undefined);
  assert.equal(proofSize(760, "pages", 0.4).value, 304);
  assert.equal(proofSize(1000, "source", 0.4).value, 400);
  assert.equal(proofSize(1400, "source", 0.4).value, 560);
  assert.equal(proofSize(1000, "source", 730).value, 500);
});
