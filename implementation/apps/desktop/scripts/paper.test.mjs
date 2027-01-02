import { test } from "node:test";
import assert from "node:assert/strict";
import {
  composeSheets,
  paperSize,
  preferences,
  stepZoom,
} from "../src/paper.ts";

test("Una página vacía y otra con un título junto a su párrafo", () => {
  assert.deepEqual(composeSheets([], 100, 10, 8).sheets, [
    { top: 0, height: 100 },
  ]);
  const result = composeSheets(
    [
      { top: 10, bottom: 61 },
      { top: 65, bottom: 78, heading: true },
      { top: 80, bottom: 100 },
    ],
    100,
    10,
    8,
  );
  assert.deepEqual(result.sheets, [
    { top: 0, height: 100 },
    { top: 108, height: 100 },
  ]);
  assert.deepEqual([...result.skips], [[1, 53]]);
});
test("Una figura alta amplía su propia hoja y el siguiente bloque respeta los márgenes", () => {
  const parts = [
    { top: 10, bottom: 90 },
    { top: 95, bottom: 218 },
    { top: 220, bottom: 235 },
  ];
  const { sheets, skips } = composeSheets(parts, 100, 10, 8);
  assert.deepEqual(sheets, [
    { top: 0, height: 100 },
    { top: 108, height: 143 },
    { top: 259, height: 100 },
  ]);
  let offset = 0;
  parts.forEach((p, i) => {
    offset += skips.get(i) ?? 0;
    assert.ok(
      sheets.some(
        (s) =>
          p.top + offset >= s.top + 10 &&
          p.bottom + offset <= s.top + s.height - 10,
      ),
    );
  });
});
test("Escala acotada y preferencias de visualización independientes de la revisión", () => {
  assert.deepEqual(preferences('{"view":"paged","zoom":125}'), {
    view: "paged",
    zoom: 125,
  });
  for (const input of [null, "{", '{"view":"other","zoom":-1}'])
    assert.deepEqual(preferences(input), { view: "continuous", zoom: "fit" });
  for (const view of ["continuous", "paged"]) {
    for (const viewport of [370, 900, 1300, 2180]) {
      const { width, gap, percent } = paperSize(viewport, {
        view,
        zoom: "fit",
      });
      assert.ok((width * percent) / 100 + 2 * gap <= viewport);
    }
  }
  for (const [w, h] of [
    [475, 370],
    [1100, 820],
    [1600, 960],
  ]) {
    const { width, gap, percent } = paperSize(
      w,
      { view: "paged", zoom: "page" },
      h,
    );
    assert.ok((width * percent) / 100 + 2 * gap <= w);
    assert.ok((Math.round(width * Math.SQRT2) * percent) / 100 + 2 * gap <= h);
    for (const zoom of [50, 100, 200]) {
      assert.equal(paperSize(w, { view: "paged", zoom }, h).width, width);
    }
  }
  assert.equal(stepZoom(103, 1), 110);
  assert.equal(stepZoom(103, -1), 100);
  assert.equal(stepZoom(50, -1), 40);
  assert.equal(stepZoom(200, 1), 225);
  assert.equal(stepZoom(20, -1), 20);
  assert.equal(stepZoom(400, 1), 400);
});

test("El zoom manual se recuerda entre los pasos de la lista y rechaza valores fuera del intervalo", () => {
  for (const zoom of [20, 38, 113, 278, 399, 400]) {
    for (const view of ["paged", "continuous"]) {
      const saved = preferences(JSON.stringify({ view, zoom }));
      assert.deepEqual(saved, { view, zoom });
      assert.equal(paperSize(680, saved, 500).percent, zoom);
    }
  }
  for (const zoom of [19, 401, null, "112", 87.5, "page"]) {
    assert.equal(
      preferences(JSON.stringify({ view: "continuous", zoom })).zoom,
      "fit",
    );
  }
  assert.equal(preferences('{"view":"paged","zoom":"page"}').zoom, "page");
  assert.equal(stepZoom(278, -1), 250);
  assert.equal(stepZoom(278, 1), 300);
});

test("Abrir herramientas conserva las líneas en hojas continuas y permite ajustar el zoom", () => {
  for (const canvas of [460, 730, 1420]) {
    const settings = { view: "continuous", zoom: "fit" };
    const closed = paperSize(canvas, settings);
    const viewport = canvas - 232;
    const opened = paperSize(viewport, settings, 500, false, undefined, canvas);
    assert.equal(opened.width, closed.width);
    assert.ok(
      (opened.width * opened.percent) / 100 + 2 * opened.gap <= viewport,
    );
    const manual = paperSize(
      viewport,
      { ...settings, zoom: 150 },
      500,
      false,
      undefined,
      canvas,
    );
    assert.equal(manual.percent, 150);
    assert.equal(manual.width, closed.width);
  }
});
