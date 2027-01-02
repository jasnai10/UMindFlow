import assert from "node:assert/strict";
import test from "node:test";
import { execFileSync } from "node:child_process";
import { draft, pageLayout } from "../src/editor.ts";
import { editBody, editMain, latexStructure, project } from "../src/project.ts";

const style = {
  size: 24,
  color: "#2563eb",
  italic: true,
  bold: false,
  align: "center",
  underline: true,
};
const section = {
  sectionId: "intro",
  title: "Campo #1",
  titleStyle: { align: "right", size: 19, bold: true },
  blocks: [
    {
      blockId: "local",
      type: "heading",
      content: { level: 2, text: "Magnetostática #1 R_A & R_B", style },
    },
    { blockId: "p", type: "paragraph", content: { text: "Texto ordinario." } },
  ],
};
const settings = (format) => ({
  ...pageLayout(format),
  header: "Curso",
  footer: "Ensayo",
  printTitle: "Electromagnetismo",
  printTitleStyle: { size: 30, align: "left", color: "#225577" },
  headerStyle: { size: 12, align: "right", italic: true },
  footerStyle: { align: "center", underline: true },
  front: { folios: true, contents: true },
});

for (const format of ["typst", "latex"]) {
  test(
    format +
      " conserva identidad y formato al editar una sección y un encabezado local en Fuente",
    () => {
      const render = (d) => project("", d.sections, settings(format));
      const d = draft([section]);
      const before = render(d);
      const edited = editMain(
        d,
        before,
        before.source.replace("Campo", "Potencial"),
      );
      assert.equal(edited.sections[0].sectionId, section.sectionId);
      assert.equal(edited.sections[0].title, "Potencial #1");
      assert.deepEqual(edited.sections[0].titleStyle, section.titleStyle);
      const after = render(edited);
      const changed = editBody(
        edited,
        after.chapters[0],
        after.chapters[0].body.replace("Magnetostática", "Electrostática"),
        after.files,
      );
      const block = changed.sections[0].blocks[0];
      assert.equal(block.blockId, "local");
      assert.equal(block.type, "heading");
      assert.deepEqual(block.content, {
        ...section.blocks[0].content,
        text: "Electrostática #1 R_A & R_B",
      });
      assert.equal(
        render(changed).source,
        after.source.replace("Magnetostática", "Electrostática"),
      );
    },
  );
}
test("LaTeX aplica formato por destino y conserva la numeración del pie centrado", () => {
  const layout = settings("latex");
  const { files, source } = project("", [section], layout);
  for (const text of [
    "\\rhead{\\itshape \\fontsize{12}{15}\\selectfont Curso}",
    "\\cfoot{\\underline{Ensayo\\quad \\thepage}}",
    "\\title{\\raggedright \\color[HTML]{225577} \\fontsize{30}{36}\\selectfont Electromagnetismo}",
    "\\section{\\raggedleft \\bfseries \\fontsize{19}{23}\\selectfont Campo \\#1}",
    "\\subsection*{\\centering \\mdseries \\itshape \\color[HTML]{2563eb} \\fontsize{24}{29}\\selectfont \\underline{Magnetostática",
  ])
    assert.ok(files.main.includes(text), text);
  assert.equal(files.main.match(/\\cfoot/g).length, 1);
  const rows = latexStructure(source, []);
  assert.equal(rows[0].text, section.title);
  assert.doesNotMatch(rows[1].text, /fontsize|selectfont|color|centering/);
  assert.match(rows[1].text, /Magnetostática/);
});
test("El formato editorial es opcional y no añade órdenes a Markdown", () => {
  const layout = settings("markdown");
  assert.equal(
    project("", [section], layout).files.main,
    "# Electromagnetismo\n\n# Campo #1\n\n### Magnetostática #1 R_A & R_B\n\nTexto ordinario.",
  );
  assert.equal(
    project("", [{ ...section, titleStyle: {}, blocks: [] }], pageLayout())
      .source,
    "= Campo \\#1\n\n",
  );
});
test("Typst conserva el índice y centra solo el título seleccionado, con o sin portada", (t) => {
  try {
    execFileSync("typst", ["--version"]);
    execFileSync("pdftotext", ["-v"], { stdio: "ignore" });
  } catch {
    t.skip("Se necesitan Typst y Poppler");
    return;
  }
  for (const cover of [false, true]) {
    const layout = settings("typst");
    layout.front.cover = cover;
    const { files } = project("", [section], layout);
    assert.match(
      files.main,
      /size: 30pt, .*fill: rgb\("#225577"\), "Electromagnetismo"/,
    );
    assert.match(
      files.main,
      /size: 24pt, weight: "regular", style: "italic", fill: rgb\("#2563eb"\)/,
    );
    const pdf = execFileSync(
      "typst",
      ["compile", "--ignore-system-fonts", "-", "-"],
      { input: files.main },
    );
    const text = execFileSync("pdftotext", ["-bbox", "-", "-"], {
      input: pdf,
      encoding: "utf8",
    });
    const x = (name) =>
      [...text.matchAll(/<word xMin="([\d.]+)"[^>]*>([^<]+)<\/word>/g)]
        .filter((m) => m[2] === name)
        .map((m) => Number(m[1]));
    const fields = x("Campo");
    assert.equal(fields.length, 2);
    assert.ok(fields[0] < 110 && fields[1] > 350);
    assert.equal(x("Magnetostática").length, 1);
    assert.ok(x("Magnetostática")[0] > 100);
    assert.ok(x("Texto")[0] < 80);
    assert.ok(x("Curso")[0] > 350);
    assert.ok(x("Ensayo")[0] > 200);
  }
});

test("Familia, sangría e interlineado viajan con el contenido de Typst", () => {
  const layout = {
    ...settings("typst"),
    headerStyle: { font: "Noto Sans", indent: 1 },
  };
  const titleStyle = { font: "Lato", indent: 1, spacing: 1.5 };
  const line = {
    align: "left",
    indent: 0,
    spacing: 1.15,
    font: "DejaVu Sans Mono",
  };
  const styledSection = {
    ...section,
    titleStyle,
    blocks: [
      {
        blockId: "p",
        type: "paragraph",
        content: { text: "Campo inicial", styles: [line] },
      },
    ],
  };
  const d = draft([styledSection]);
  const before = project("", d.sections, layout);
  assert.match(before.source, /font: "Lato"/);
  assert.match(before.source, /font: "DejaVu Sans Mono"/);
  assert.match(before.files.main, /font: "Noto Sans"/);
  const renamed = editMain(
    d,
    before,
    before.source
      .replace("Campo #", "Potencial #")
      .replace("Lato", "Noto Serif"),
  );
  assert.deepEqual(renamed.sections[0].titleStyle, {
    ...titleStyle,
    font: "Noto Serif",
  });
  const changed = editBody(
    d,
    before.chapters[0],
    before.chapters[0].body.replace("inicial", "nuevo"),
    before.files,
  );
  assert.deepEqual(changed.sections[0].blocks[0].content, {
    text: "Campo nuevo",
    styles: [line],
  });
});
