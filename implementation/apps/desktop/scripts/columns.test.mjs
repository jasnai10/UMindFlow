import assert from "node:assert/strict";
import test from "node:test";
import { execFileSync } from "node:child_process";
import { AllSelection, EditorState } from "prosemirror-state";
import { draft, writable, append, pageLayout } from "../src/editor.ts";
import { lineCSS, defaultLine } from "../src/formatting.ts";
import { setPageText } from "../src/pageColumns.ts";
import { editMain, project } from "../src/project.ts";
import {
  documentOf,
  paragraph,
  lineStyles,
  enter,
  writingSelection,
} from "../src/visual.ts";

const line = { ...defaultLine, align: "justify", indent: 2 };
const mixedText = "Dos columnas\nAncho completo\nTres columnas";
const mixedStyles = [
  defaultLine,
  { ...defaultLine, columns: 1 },
  { ...defaultLine, columns: 3 },
];

function sample(text = mixedText, styles = mixedStyles) {
  const start = writable(draft([]));
  return append(start, start.sections[0], { type: "paragraph", text, styles });
}

test("Una columna explícita se distingue de heredar incluso si es el único estilo", () => {
  let state = EditorState.create({ doc: documentOf("A") });
  const dispatch = (tr) => (state = state.apply(tr));
  assert.equal(lineCSS(defaultLine).columnCount, undefined);
  paragraph({ columns: 1 })(state, dispatch);
  const selected = lineStyles(state.doc);
  assert.deepEqual(selected, [{ ...defaultLine, columns: 1 }]);
  assert.equal(lineCSS(selected[0]).columnCount, 1);
  paragraph({ columns: undefined })(state, dispatch);
  assert.equal(lineStyles(state.doc), undefined);
  paragraph({ columns: 1 })(state, dispatch);
  enter(state, dispatch);
  assert.deepEqual(
    lineStyles(state.doc).map((s) => s.columns),
    [1, undefined],
  );
});

test("La selección mixta permite restablecer todas las líneas aunque la primera ya herede", () => {
  for (const text of [
    "Campo\nIntensidad\nFlujo",
    "\\(E\\)\n\\(H\\)\n\\(B\\)",
  ]) {
    const doc = documentOf(text, mixedStyles);
    let state = EditorState.create({ doc, selection: new AllSelection(doc) });
    assert.equal(writingSelection(state).mixedColumns, true);
    paragraph({ columns: undefined })(state, (tr) => (state = state.apply(tr)));
    assert.equal(writingSelection(state).mixedColumns, false);
    assert.equal(lineStyles(state.doc), undefined);
  }
});

test("Una hoja puede empezar dentro de un bloque y terminar en otro", () => {
  const original = sample("Hoja anterior\nInicio", [defaultLine, line]);
  const d = append(original, original.sections[0], {
    type: "paragraph",
    text: "Fin\nHoja siguiente",
  });
  const section = d.sections[0];
  const parts = [
    { sectionId: section.sectionId, index: 0, lines: [1] },
    { sectionId: section.sectionId, index: 1, lines: [0] },
  ];
  const changed = setPageText(d, parts, 4);
  const [a, b] = changed.sections[0].blocks;
  assert.equal(a.blockId, section.blocks[0].blockId);
  assert.equal(b.blockId, section.blocks[1].blockId);
  assert.deepEqual(a.content.styles, [defaultLine, { ...line, columns: 4 }]);
  assert.deepEqual(b.content.styles, [
    { ...defaultLine, columns: 4 },
    defaultLine,
  ]);
  assert.equal(setPageText(changed, parts, 4), changed);
  assert.deepEqual(setPageText(changed, parts, undefined).sections, d.sections);
});

for (const format of ["typst", "latex"]) {
  test(
    format + " intercala columnas de página y de texto sin anidarlas",
    () => {
      const d = sample();
      const layout = { ...pageLayout(format), columns: 2 };
      const model = project("Notas", d.sections, layout);
      const { main } = model.files;
      if (format === "typst") {
        assert.ok(!main.includes("#set page(columns: 2)"));
        assert.ok(main.includes("#let umf-page(body) = umf-columns(2, body)"));
        assert.match(
          model.source,
          /#umf-page\[\nDos columnas\n\][\s\S]*#umf-columns\(1\)\[\nAncho completo\n\][\s\S]*#umf-columns\(3\)\[\nTres columnas\n\]/,
        );
      } else {
        assert.ok(!main.includes("\\twocolumn"));
        assert.equal(
          model.source,
          [
            "\\begin{multicols}{2}\nDos columnas\n\\end{multicols}",
            "Ancho completo",
            "\\begin{multicols}{3}\nTres columnas\n\\end{multicols}",
          ].join("\n\\par\n"),
        );
      }
      const edited = editMain(
        d,
        model,
        model.source.replace("Ancho completo", "Texto sin dividir"),
      );
      const result = edited.sections[0].blocks[0];
      assert.equal(result.type, "paragraph");
      assert.equal(
        result.content.text,
        mixedText.replace("Ancho completo", "Texto sin dividir"),
      );
      assert.deepEqual(result.content.styles, mixedStyles);
      const wider = project("Notas", edited.sections, {
        ...layout,
        columns: 6,
      });
      assert.ok(
        wider.files.main.includes(
          format === "typst"
            ? "#let umf-page(body) = umf-columns(6, body)"
            : "\\begin{multicols}{6}",
        ),
      );
    },
  );
}

test("Typst compone seis columnas de página y admite una región a ancho completo", (t) => {
  try {
    execFileSync("typst", ["--version"]);
    execFileSync("pdftotext", ["-v"], { stdio: "ignore" });
  } catch {
    t.skip("Requiere Typst y Poppler");
    return;
  }
  const layout = { ...pageLayout(), columns: 6 };
  const repeated = "Una carga en el campo de un imán. ".repeat(18).trim();
  const compile = (d) => {
    const { files } = project("Notas", d.sections, layout);
    const pdf = execFileSync(
      "typst",
      ["compile", "--ignore-system-fonts", "-", "-"],
      { input: files.main },
    );
    return execFileSync("pdftotext", ["-layout", "-", "-"], {
      input: pdf,
      encoding: "utf8",
    });
  };
  const single = sample(repeated, []);
  assert.ok(
    project("Notas", single.sections, layout).files.main.includes(
      "#set page(columns: 6)",
    ),
  );
  assert.match(compile(single), /Una carga/);
  const out = compile(
    sample(
      [
        repeated,
        "Esta referencia aparece en una única línea de ancho completo.",
        repeated,
      ].join("\n"),
    ),
  );
  const [first, last] = out.split(
    "Esta referencia aparece en una única línea de ancho completo.",
  );
  assert.ok(last, out);
  const max = (part) =>
    Math.max(...part.split("\n").map((l) => l.trim().split(/ {2,}/).length));
  assert.equal(max(first), 6, out);
  assert.equal(max(last), 3, out);
});
