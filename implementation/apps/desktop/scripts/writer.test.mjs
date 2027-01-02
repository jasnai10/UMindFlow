import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { tmpdir } from "node:os";
import {
  project,
  editBody,
  editMain,
  latexStructure,
  visualBlock,
} from "../src/project.ts";
import { include, relocate } from "../src/files.ts";
import { pageLayout, draft, add, append, configure } from "../src/editor.ts";
import { documentOf, serialize } from "../src/visual.ts";
import { inline } from "../src/inline.ts";

function sample() {
  let d = add(draft([]), "Campo y potencial");
  for (const v of [
    { type: "paragraph", text: "**Operaciones** y *elementos* diferenciales" },
    { type: "paragraph", text: "Gradiente" },
    { type: "equation", format: "typst", source: "arrow(E) = -nabla V" },
    {
      type: "resource",
      kind: "code",
      text: "int main() { return 1; }",
      detail: "cpp",
    },
    {
      type: "resource",
      kind: "table",
      text: "Variable\tUnidad\nE\tN/C",
      detail: "",
    },
    {
      type: "resource",
      kind: "link",
      text: "Material",
      detail: "https://example.org/lab",
    },
    { type: "note", role: "hypothesis", text: "Campo uniforme." },
    {
      type: "paragraph",
      text: '#text(size: 14pt, fill: rgb("#336699"))[#underline[Mediciones]]',
    },
  ])
    d = append(d, d.sections[0], v);
  return add(d, "Mediciones", d.sections[0].sectionId);
}
test("decoración tipográfica reversible y configuración versionada", () => {
  const text = sample().sections[0].blocks[7].content.text;
  assert.equal(serialize(documentOf(text)).text, text);
  assert.equal(inline(text)[0].color, "#336699");
  assert.equal(inline(text)[0].underline, true);
  const d = configure(configure(draft([]), pageLayout()), {
    ...pageLayout("latex"),
    footer: "A",
  });
  assert.equal(d.ops.length, 1);
  assert.equal(d.ops[0].layout.footer, "A");
});
for (const format of ["typst", "markdown", "latex"]) {
  test("Fuente " + format + " conserva bloques ajenos y su identidad", () => {
    const d = sample(),
      layout = pageLayout(format);
    const { chapters, files } = project("Física", d.sections, layout);
    const source = chapters[0].body;
    const result = editBody(
      d,
      chapters[0],
      source.replace("Gradiente", "Potencial"),
      files,
    );
    assert.equal(result.sections[0].blocks[1].content.text, "Potencial");
    assert.equal(result.ops.length, d.ops.length + 1);
    assert.deepEqual(
      result.sections[0].blocks.map((x) => x.blockId),
      d.sections[0].blocks.map((x) => x.blockId),
    );
    assert.equal(editBody(d, chapters[0], source, files), d);
    assert.ok(
      files.main.includes(
        format === "typst"
          ? "== Mediciones"
          : format === "latex"
            ? "\\subsection{Mediciones}"
            : "## Mediciones",
      ),
    );
    const empty = chapters[1];
    const paste =
      format === "typst"
        ? "#show heading: set text(fill: blue)\n\n$ x^2 $"
        : format === "latex"
          ? "\\begin{align}x=2\\end{align}"
          : "## Resultados\n\n**Muestra**";
    const changed = editBody(d, empty, paste, files);
    assert.equal(
      project("Física", changed.sections, layout).chapters[1].body,
      paste,
    );
    assert.deepEqual(changed.sections[0], d.sections[0]);
  });
}
test("el proyecto Typst incluye secciones reales, tabla, código y ecuación", (t) => {
  try {
    execFileSync("typst", ["--version"]);
  } catch {
    t.skip("Sin compilador local");
    return;
  }
  const temp = mkdtempSync(join(tmpdir(), "umf-project-"));
  try {
    const { files } = project("Física #1", sample().sections, {
      ...pageLayout(),
      header: "Curso",
      columns: 2,
      footer: "Taller",
    });
    writeFileSync(join(temp, "main.typ"), files.main);
    assert.deepEqual(files.entries, []);
    assert.ok(!files.main.includes("Física #1"));
    execFileSync(
      "typst",
      ["compile", "--root", ".", "--ignore-system-fonts", "main.typ"],
      { cwd: temp },
    );
    assert.ok(existsSync(join(temp, "main.pdf")));
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
test("Una edición libre no sustituye el archivo de una figura", () => {
  let d = sample();
  d = append(d, d.sections[0], {
    type: "image",
    assetId: "test",
    caption: "Electrodos",
  });
  const { files, chapters } = project("Campo", d.sections, pageLayout());
  assert.throws(() => editBody(d, chapters[0], "", files), /Visual/);
  assert.equal(files.images[0], "test");
});

test("LaTeX conserva los preliminares, pies, tablas y figuras de Visual", () => {
  let d = sample();
  d = append(d, d.sections[0], {
    type: "image",
    assetId: "fig",
    caption: "E & B",
  });
  const layout = {
    ...pageLayout("latex"),
    columns: 2,
    printTitle: "Informe #1",
    preamble: "\\newcommand{\\unidad}{V}",
    front: {
      cover: true,
      author: "A & B\nC y D",
      summary: "Avance 50%",
      contents: true,
      figures: true,
      tables: true,
      folios: true,
    },
  };
  const { files, mainName } = project("Nombre privado", d.sections, layout);
  assert.equal(mainName, "main.tex");
  assert.deepEqual(files.images, ["fig"]);
  assert.ok(!files.main.includes("Nombre privado"));
  assert.ok(!files.main.includes("\\maketitle"));
  const order = [
    "\\cfoot{\\thepage}",
    layout.preamble,
    "\\begin{document}",
    "\\begin{titlepage}",
    "Informe \\#1",
    "A \\& B\\par}",
    "C y D\\par}",
    "\\end{titlepage}",
    "\\section*{Resumen}",
    "Avance 50\\%",
    "\\tableofcontents",
    "\\listoffigures",
    "\\listoftables",
    "\\twocolumn",
    "\\section{Campo y potencial}",
    "\\begin{table}",
    "\\caption{Datos}",
    "\\caption{E \\& B}",
    "\\end{document}",
  ];
  let at = -1;
  for (const text of order) {
    const pos = files.main.indexOf(text);
    assert.ok(pos > at, text);
    at = pos;
  }
});
test("LaTeX conserva los saltos y la identidad al editar texto y títulos con escapes", () => {
  const layout = pageLayout("latex");
  let d = add(draft([]), "R_A & R_B 50% ~ ^ \\");
  d = append(d, d.sections[0], { type: "paragraph", text: "Arriba\nAbajo" });
  const first = project("", d.sections, layout);
  assert.ok(first.source.includes("Arriba\n\\par\nAbajo"));
  const second = editMain(d, first, first.source.replace("50", "25"));
  assert.equal(second.sections[0].title, "R_A & R_B 25% ~ ^ \\");
  const updated = project("", second.sections, layout);
  const third = editMain(
    second,
    updated,
    updated.source.replace("Arriba", "Antes"),
  );
  const block = third.sections[0].blocks[0];
  assert.equal(block.blockId, d.sections[0].blocks[0].blockId);
  assert.equal(block.type, "paragraph");
  assert.equal(block.content.text, "Antes\nAbajo");
});
test("Editar texto decorado de LaTeX mantiene el estilo y el código ajeno conserva su fuente", () => {
  const layout = pageLayout("latex");
  const d = sample();
  const model = project("", d.sections, layout);
  const next = editMain(
    d,
    model,
    model.source.replace("Mediciones", "Unidades"),
  );
  const block = next.sections[0].blocks[7];
  const expected = d.sections[0].blocks[7].content.text.replace(
    "Mediciones",
    "Unidades",
  );
  assert.equal(block.type, "paragraph");
  assert.equal(block.content.text, expected);
  assert.equal(
    project("", next.sections, layout).source,
    model.source.replace("Mediciones", "Unidades"),
  );
  const raw = {
    type: "resource",
    blockId: "abc",
    content: {
      kind: "latex",
      text: model.chapters[0].parts[7],
      detail: "",
    },
  };
  assert.deepEqual(visualBlock(raw).content, d.sections[0].blocks[7].content);
  const unknown = {
    ...raw,
    content: { ...raw.content, text: "\\newcommand{\\volt}{V}" },
  };
  assert.equal(visualBlock(unknown), unknown);
});
test("La lectura TeX no resuelve rutas ajenas ni evalúa macros y respeta las fórmulas", () => {
  const entry = {
    path: "sec/intro.tex",
    kind: "file",
    text: "\\input{sec/intro}",
  };
  const file = [
    "% comentario",
    "\\section{Fuerza \\& campo}",
    "\\subsection*{Trabajo}",
    "La \\textbf{carga} $q$",
    "\\begin{itemize}",
    "\\item \\emph{Voltaje}",
    "\\end{itemize}",
    "\\begin{equation} \\frac{a}{b} \\end{equation}",
    "\\input{sec/intro}",
    "\\input{../otro.tex}",
    "\\desconocida{texto}",
  ].join("\n");
  assert.deepEqual(latexStructure(file, [entry]), [
    { kind: "heading", level: 1, text: "Fuerza & campo" },
    { kind: "heading", level: 2, text: "Trabajo" },
    { kind: "text", text: "La **carga** \\(q\\)" },
    { kind: "item", text: "*Voltaje*" },
    { kind: "text", text: "\\[ \\frac{a}{b} \\]" },
    { kind: "file", entry },
    { kind: "literal", text: "\\input{../otro.tex}" },
    { kind: "literal", text: "\\desconocida{texto}" },
  ]);
});
test("Una inclusión TeX en un cuaderno vacío conserva las rutas desde main.tex al mover carpetas", () => {
  const layout = {
    ...pageLayout("latex"),
    entries: [
      { path: "sec", kind: "folder", text: "" },
      { path: "sec/intro.tex", kind: "file", text: "\\input{aux/base}" },
      { path: "aux", kind: "folder", text: "" },
      { path: "aux/base.tex", kind: "file", text: "Texto" },
    ],
  };
  const d = include(draft([]), layout, "sec/intro.tex");
  assert.equal(d.sections[0].isBody, true);
  assert.throws(() => relocate(d, layout, "aux"), /referencia/);
  const moved = relocate(d, layout, "aux", "anexos");
  const renamed = relocate(moved, moved.layout, "sec", "capitulos");
  const { files } = project("", renamed.sections, renamed.layout);
  assert.ok(files.main.includes("\\input{capitulos/intro.tex}"));
  assert.equal(files.entries[1].text, "\\input{anexos/base}");
  assert.equal(layout.entries[1].text, "\\input{aux/base}");
});

test("borrar bloques completos al principio, en medio y al final mantiene los vecinos", () => {
  for (const format of ["typst", "latex", "markdown"]) {
    const d = sample(),
      layout = pageLayout(format);
    const {
      files,
      chapters: [chapter],
    } = project("Medidas", d.sections, layout);
    for (let i = 0; i < chapter.parts.length; i++) {
      const source = chapter.parts.filter((_, n) => n !== i).join("\n\n");
      const next = editBody(d, chapter, source, files);
      assert.deepEqual(
        next.sections[0].blocks,
        chapter.section.blocks.filter((_, n) => n !== i),
      );
      assert.equal(next.ops.at(-1).operation, "removeBlock");
      assert.equal(
        project("Medidas", next.sections, layout).chapters[0].body,
        source,
      );
    }
  }
});
