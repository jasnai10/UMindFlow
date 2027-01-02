import { test } from "node:test";
import assert from "node:assert/strict";
import { headingSizes, setHeadingSize } from "../src/headingSizes.ts";
import { pageLayout } from "../src/editor.ts";
import { project } from "../src/project.ts";
import { paperSize } from "../src/paper.ts";

test("Los estilos por nivel conservan preámbulo, títulos y niveles ajenos", () => {
  const layout = pageLayout("typst");
  const start =
    '#set text(lang: "es")\n#show heading.where(level: 1): set text(size: 22pt)\n';
  let text = setHeadingSize(start, 1, 24);
  text = setHeadingSize(text, 2, 18);
  text = setHeadingSize(text, 1, 20);
  layout.preamble = text;
  assert.deepEqual(headingSizes(layout), [20, 18, 21]);
  assert.deepEqual(headingSizes({ ...layout, format: "latex" }), [35, 27, 21]);
  assert.equal(setHeadingSize(text, 4, 16), text);
  assert.equal(setHeadingSize(text, 1, 99), text);
  assert.equal(setHeadingSize(setHeadingSize(text, 2, 0), 1, 0), start);
  const rendered = project(
    "Ejemplo",
    [{ title: "Campo", sectionId: "e", blocks: [] }],
    layout,
  );
  assert.equal(rendered.source, "= Campo\n\n");
  assert.equal(rendered.prefix, text);
  assert.ok(rendered.files.main.startsWith(start));
});

test("Visual y visor comparten medidas A4 y porcentaje real de ampliación", () => {
  for (const w of [450, 670, 1120]) {
    for (const zoom of ["fit", 100, 200]) {
      const editor = paperSize(w, { view: "continuous", zoom }, 780, true);
      const proof = paperSize(w, { view: "paged", zoom }, 780, true);
      assert.deepEqual(editor, proof);
      assert.equal(editor.width, 794);
      assert.equal(editor.padding, 94);
      if (zoom === "fit")
        assert.ok((editor.width * editor.percent) / 100 + editor.gap * 2 <= w);
    }
  }
});

test("El cuaderno Typst conserva la jerarquía visual y el tamaño local en el PDF", async (t) => {
  const { execFileSync } = await import("node:child_process");
  try {
    execFileSync("typst", ["--version"]);
    execFileSync("pdftotext", ["-v"], { stdio: "ignore" });
  } catch {
    t.skip("Se necesitan Typst y Poppler");
    return;
  }
  const local = {
    type: "heading",
    blockId: "label",
    content: { level: 2, text: "Magnetostática" },
  };
  const sections = [
    { sectionId: "body", title: "Texto libre", isBody: true, blocks: [local] },
    { sectionId: "a", title: "Introducción", blocks: [] },
    {
      sectionId: "b",
      title: "Concepto",
      parentSectionId: "a",
      blocks: [
        { type: "paragraph", blockId: "line", content: { text: "Ejemplo" } },
      ],
    },
    { sectionId: "c", title: "Contexto", blocks: [] },
  ];
  const size = (layout = pageLayout()) => {
    const { files, source } = project("Biblioteca", sections, layout);
    assert.ok(source.startsWith("#"));
    assert.doesNotMatch(source, /counter|Texto libre|Biblioteca/);
    const pdf = execFileSync(
      "typst",
      ["compile", "--ignore-system-fonts", "-", "-"],
      { input: files.main, stdio: ["pipe", "pipe", "pipe"] },
    );
    const html = execFileSync("pdftotext", ["-bbox", "-", "-"], {
      input: pdf,
      encoding: "utf8",
    });
    const rows = [
      ...html.matchAll(
        /<word xMin="[^"]+" yMin="([\d.]+)" xMax="[^"]+" yMax="([\d.]+)">([^<]+)<\/word>/g,
      ),
    ];
    const height = (name) => {
      const row = rows.find((r) => r[3] === name);
      assert.ok(row, name);
      return Number(row[2]) - Number(row[1]);
    };
    assert.ok(height("1.1") < height("Ejemplo"));
    assert.ok(height("Introducción") > height("Concepto"));
    assert.ok(height("Concepto") > height("Ejemplo"));
    assert.ok(Math.abs(height("Contexto") - height("Introducción")) < 0.05);
    return height("Magnetostática") / height("Introducción");
  };
  assert.ok(size() > 1);
  local.content.style = { size: 52 };
  assert.ok(Math.abs(size() - 52 / 35) < 0.02);
  local.content.style = { size: 17 };
  assert.ok(size() < 1);
});
