import assert from "node:assert/strict";
import test from "node:test";
import { compareSnapshots } from "../src/comparison.ts";
import {
  draft,
  pageLayout,
  rename,
  replace,
  styleSection,
  withText,
} from "../src/editor.ts";
import { setHeadingSize } from "../src/headingSizes.ts";
import {
  amendTitle,
  hasTitleStyles,
  levelSizes,
  titleCSS,
} from "../src/titleStyle.ts";

const heading = {
  blockId: "local",
  type: "heading",
  content: { level: 2, text: "Magnetostática" },
};
const intro = { sectionId: "intro", title: "Introducción", blocks: [heading] };
const other = { sectionId: "other", title: "Contexto", blocks: [] };
const snapshot = (d) => ({
  schemaVersion: 1,
  notebookId: "n",
  sections: d.sections,
});
const style = {
  size: 24,
  bold: false,
  italic: true,
  underline: true,
  align: "center",
  color: "#2563eb",
};

test("El formato distingue quitar la negrita de heredar el peso del título", () => {
  const updated = amendTitle(undefined, style);
  assert.deepEqual(titleCSS(updated), {
    fontSize: "24pt",
    fontWeight: 400,
    fontStyle: "italic",
    textDecoration: "underline",
    textAlign: "center",
    color: "#2563eb",
  });
  const reset = amendTitle(updated, {
    size: undefined,
    bold: undefined,
    italic: false,
  });
  assert.deepEqual(reset, {
    color: style.color,
    align: "center",
    underline: true,
    italic: false,
  });
  assert.equal(titleCSS(reset).fontWeight, undefined);
  assert.equal(titleCSS(reset).fontStyle, "normal");
  assert.equal(titleCSS({ bold: true }).fontWeight, 700);
  assert.deepEqual(updated, style);
});

test("Los tamaños por nivel se aplican solo al perfil Typst que los define", () => {
  const layout = pageLayout();
  const preamble = setHeadingSize("", 2, 26);
  assert.deepEqual(levelSizes({ ...layout, preamble }), [
    undefined,
    26,
    undefined,
  ]);
  // Una elección explícita de 11 pt coincide con la base de Typst pero no con la de Visual.
  assert.deepEqual(
    levelSizes({ ...layout, preamble: setHeadingSize(preamble, 3, 11) }),
    [undefined, 26, 11],
  );
  for (const format of ["latex", "markdown"]) {
    assert.deepEqual(levelSizes({ ...pageLayout(format), preamble }), [
      undefined,
      undefined,
      undefined,
    ]);
  }
});

test("Los estilos de impresión se detectan aunque solo cambie uno de los tres", () => {
  const layout = pageLayout();
  assert.equal(hasTitleStyles(layout), false);
  for (const key of ["headerStyle", "footerStyle", "printTitleStyle"]) {
    assert.equal(hasTitleStyles({ ...layout, [key]: { bold: false } }), true);
  }
});

test("Cambiar el formato de una sección conserva el nombre nuevo y las demás operaciones", () => {
  const original = draft([intro, other]);
  let d = styleSection(original, intro, { size: 12 });
  d = rename(d, intro.sectionId, "Campo magnético");
  d = styleSection(d, other, { align: "right" });
  d = styleSection(d, intro, style);
  assert.deepEqual(d.sections[0], {
    ...intro,
    title: "Campo magnético",
    titleStyle: style,
  });
  assert.deepEqual(d.sections[1].titleStyle, { align: "right" });
  assert.deepEqual(d.ops, [
    {
      operation: "renameSection",
      sectionId: "intro",
      title: "Campo magnético",
    },
    {
      operation: "styleSection",
      sectionId: "other",
      style: { align: "right" },
    },
    { operation: "styleSection", sectionId: "intro", style },
  ]);
  const reset = styleSection(d, d.sections[0], {});
  assert.equal(reset.sections[0].titleStyle, undefined);
  assert.deepEqual(reset.ops.at(-1), {
    operation: "styleSection",
    sectionId: "intro",
    style: {},
  });
  assert.deepEqual(d.sections[0].titleStyle, style);
  assert.equal(original.sections[0].title, "Introducción");
  assert.equal(original.sections[0].titleStyle, undefined);
  assert.deepEqual(original.ops, []);
});

test("Escribir en un encabezado local preserva identidad, nivel y estilo", () => {
  const start = draft([intro]);
  const formatted = replace(start, intro, 0, {
    type: "heading",
    ...heading.content,
    style,
  });
  const section = formatted.sections[0];
  const value = withText(section.blocks[0], "Electrostática");
  assert.deepEqual(value, {
    type: "heading",
    level: 2,
    text: "Electrostática",
    style,
  });
  const result = replace(formatted, section, 0, value);
  assert.equal(result.sections[0].blocks[0].blockId, heading.blockId);
  assert.equal(section.blocks[0].content.text, "Magnetostática");
  assert.deepEqual(result.ops, [
    {
      operation: "replaceBlock",
      targetBlockId: heading.blockId,
      newContent: value,
    },
  ]);
});

test("El historial distingue cambios de formato sin mover ni renombrar títulos", () => {
  const original = draft([intro, other]);
  const first = styleSection(original, intro, { bold: false });
  const next = replace(first, first.sections[0], 0, {
    type: "heading",
    ...heading.content,
    style,
  });
  const changes = compareSnapshots(snapshot(original), snapshot(next));
  assert.deepEqual(
    changes.map((c) => c.id),
    ["section/intro", "block/local"],
  );
  for (const { before, after, moved, edited } of changes) {
    assert.equal(moved, false);
    assert.equal(edited, true);
    assert.equal(before.text, after.text);
    assert.equal(before.style, undefined);
  }
  assert.deepEqual(changes[0].after.style, { bold: false });
  assert.deepEqual(changes[1].after.style, style);
  const reset = styleSection(next, next.sections[0], {});
  assert.deepEqual(
    compareSnapshots(snapshot(original), snapshot(reset)).map((c) => c.id),
    ["block/local"],
  );
});

test("El orden de las propiedades de estilo no genera revisiones diferentes", () => {
  const formatted = (value) =>
    snapshot(
      draft([
        {
          ...intro,
          titleStyle: value,
          blocks: [
            { ...heading, content: { ...heading.content, style: value } },
          ],
        },
      ]),
    );
  const before = formatted({ size: 22, bold: false, align: "right" });
  const after = formatted({ align: "right", bold: false, size: 22 });
  assert.deepEqual(compareSnapshots(before, after), []);
});

test("El orden de los atributos del pie no altera la comparación", () => {
  const layout = pageLayout();
  const head = {
    ...snapshot(draft([intro])),
    layout: { ...layout, footerStyle: { align: "center", color: "#aa2244" } },
  };
  const copy = {
    ...head,
    layout: { ...layout, footerStyle: { color: "#aa2244", align: "center" } },
  };
  assert.deepEqual(compareSnapshots(head, copy), []);
  copy.layout.footerStyle.align = "right";
  assert.equal(compareSnapshots(head, copy).length, 1);
});
