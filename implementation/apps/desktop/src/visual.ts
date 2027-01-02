import { Schema, type Node as PMNode } from "prosemirror-model";
import { chainCommands } from "prosemirror-commands";
import type { Command, EditorState, Selection } from "prosemirror-state";
import type { LineStyle } from "./contracts.generated";
import {
  bullet,
  marker,
  nextMarker,
  defaultLine,
  isDefault,
  lineCSS,
} from "./formatting.ts";
import { decoration, inline, logicalLines } from "./inline.ts";

export const schema = new Schema({
  nodes: {
    doc: { content: "line+" },
    line: {
      content: "inline*",
      attrs: { prefix: { default: "" }, style: { default: defaultLine } },
      toDOM: (n) => {
        const css = lineCSS(n.attrs.style);
        return [
          "p",
          {
            "data-prefix": n.attrs.prefix,
            "data-columns": css.columnCount ?? 1,
            "data-inherit-columns": css.columnCount ? null : "",
            "data-marker": marker(n.attrs.prefix),
            style:
              "text-align:" +
              css.textAlign +
              ";margin-left:" +
              css.marginLeft +
              ";line-height:" +
              css.lineHeight +
              (css.columnCount ? ";column-count:" + css.columnCount : "") +
              ";column-gap:0.95em" +
              (css.fontFamily ? ";font-family:" + css.fontFamily : ""),
          },
          0,
        ];
      },
      parseDOM: [
        {
          tag: "p",
          getAttrs: (n) => ({
            prefix: n.closest("li") ? "- " : n.dataset.prefix || "",
          }),
        },
        { tag: "li", attrs: { prefix: "- " } },
      ],
    },
    text: { group: "inline" },
    math: {
      group: "inline",
      inline: true,
      atom: true,
      marks: "",
      attrs: {
        source: {},
        raw: { default: null },
        display: { default: false },
      },
      toDOM: (n) => [
        "span",
        { "data-formula": n.attrs.source },
        n.attrs.raw ?? "\\(" + n.attrs.source + "\\)",
      ],
      parseDOM: [
        {
          tag: "span[data-formula]",
          getAttrs: (n) => ({ source: n.dataset.formula }),
        },
      ],
    },
  },
  marks: {
    paint: {
      attrs: {
        color: { default: null },
        size: { default: null },
        underline: { default: false },
      },
      toDOM(n) {
        const { size, color, underline } = n.attrs;
        return [
          "span",
          {
            style:
              (color ? "color:" + color + ";" : "") +
              (size ? "font-size:" + size + "pt;" : "") +
              (underline ? "text-decoration:underline;" : ""),
          },
          0,
        ];
      },
    },
    strong: {
      excludes: "em strong",
      toDOM: () => ["strong", 0],
      parseDOM: [
        { tag: "strong" },
        { tag: "b" },
        { style: "font-weight=bold" },
      ],
    },
    em: {
      excludes: "strong em",
      toDOM: () => ["em", 0],
      parseDOM: [{ tag: "em" }, { tag: "i" }],
    },
  },
});
export function documentOf(text: string, styles?: LineStyle[]) {
  return schema.node(
    "doc",
    null,
    logicalLines(text).map((line, index) => {
      const prefix = line.match(bullet)?.[0] ?? "";
      const nodes = inline(line.slice(prefix.length)).map((span) =>
        span.style === "math"
          ? schema.node("math", {
              source: span.text,
              raw: span.raw,
              display: span.display,
            })
          : schema.text(span.text, [
              ...(span.style === "text" ? [] : [schema.mark(span.style)]),
              ...(span.size || span.color || span.underline
                ? [schema.mark("paint", span)]
                : []),
            ]),
      );
      return schema.node(
        "line",
        { prefix, style: styles?.[index] ?? defaultLine },
        nodes,
      );
    }),
  );
}

// Las posiciones de ProseMirror incluyen fronteras de nodo. El contrato de IA usa
// puntos de código de la fuente guardada, incluidos delimitadores y prefijos.
export function serialize(
  doc: PMNode,
  from = 1,
  to = from,
  visit?: (offset: number, length: number, pos: number, size: number) => void,
) {
  let text = "",
    start: number | undefined,
    end: number | undefined;
  doc.forEach((line, base, index) => {
    if (index) text += "\n";
    text += line.attrs.prefix;
    if (to === base + 1) end = text.length;
    line.forEach((node, offset) => {
      const pos = base + offset + 1;
      const delimiter = schema.marks.strong.isInSet(node.marks)
        ? "**"
        : schema.marks.em.isInSet(node.marks)
          ? "*"
          : "";
      const attrs = schema.marks.paint.isInSet(node.marks)?.attrs;
      const open = attrs ? decoration(attrs) : "";
      const value = node.isText
        ? node.text!
        : (node.attrs.raw ?? "\\(" + node.attrs.source + "\\)");
      text += open + delimiter;
      visit?.(text.length, value.length, pos, node.nodeSize);
      const at = (p: number) =>
        text.length + (node.isText ? p - pos : p === pos ? 0 : value.length);
      if (from >= pos && from < pos + node.nodeSize) start = at(from);
      if (to > pos && to <= pos + node.nodeSize) end = at(to);
      text += value + delimiter + "]".repeat(open.split("[").length - 1);
    });
    if (from === base + line.nodeSize - 1) start = text.length;
  });
  return {
    text,
    start: start ?? 0,
    end: to === from ? (start ?? 0) : (end ?? text.length),
  };
}

// Ctrl+A sitúa la selección en el documento. La barra refleja su primera línea.
export function selectedLine({ $from }: Selection): {
  prefix: string;
  style: LineStyle;
} {
  const line = $from.depth ? $from.parent : $from.doc.child(0);
  return { prefix: line.attrs.prefix, style: line.attrs.style };
}

export type WritingSelection = ReturnType<typeof selectedLine> & {
  size: number | null | "mixed" | "math";
  mixedColumns?: boolean;
  color?: string | null;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
};

// Los atributos pendientes del cursor también se muestran antes de escribir.
// Una fórmula es indivisible y no recibe marcas tipográficas de ProseMirror.
export function writingSelection({
  selection,
  doc,
  storedMarks,
}: EditorState): WritingSelection {
  const line = selectedLine(selection);
  const paint = schema.marks.paint;
  if (selection.empty) {
    const marks = storedMarks ?? selection.$from.marks();
    const attrs = paint.isInSet(marks)?.attrs;
    return {
      ...line,
      size: attrs?.size ?? null,
      color: attrs?.color,
      bold: !!schema.marks.strong.isInSet(marks),
      italic: !!schema.marks.em.isInSet(marks),
      underline: !!attrs?.underline,
    };
  }
  let size: WritingSelection["size"] = "math";
  let color: string | null | undefined,
    mixedColumns = false,
    bold = true,
    italic = true,
    underlined = true;
  doc.nodesBetween(selection.from, selection.to, (node) => {
    if (node.type === schema.nodes.line)
      mixedColumns ||= node.attrs.style.columns !== line.style.columns;
    if (!node.isText) return;
    const attrs = paint.isInSet(node.marks)?.attrs;
    const value = attrs?.size ?? null;
    if (size === "math") color = attrs?.color;
    else if (color !== attrs?.color) color = null;
    bold &&= !!schema.marks.strong.isInSet(node.marks);
    italic &&= !!schema.marks.em.isInSet(node.marks);
    underlined &&= !!attrs?.underline;
    if (size === "math") size = value;
    else if (size !== value) size = "mixed";
  });
  return size === "math"
    ? { ...line, size, mixedColumns }
    : {
        ...line,
        size,
        mixedColumns,
        color,
        bold,
        italic,
        underline: underlined,
      };
}

export function lineStyles(doc: PMNode) {
  const styles: LineStyle[] = [];
  doc.forEach((line) => styles.push(line.attrs.style));
  return styles.every(isDefault) ? undefined : styles;
}

function transformLines(
  change: (
    attrs: { prefix: string; style: LineStyle },
    index: number,
    all: boolean,
  ) => object,
): Command {
  return ({ doc, selection, tr, storedMarks }, dispatch) => {
    const targets: number[] = [];
    doc.nodesBetween(selection.from, selection.to, (node, pos) => {
      if (node.type === schema.nodes.line) {
        targets.push(pos);
        return false;
      }
    });
    if (!targets.length) targets.push(selection.$from.before(1));
    const all = targets.every((pos) => doc.nodeAt(pos)?.attrs.prefix);
    targets.forEach((pos, i) => {
      const attrs = doc.nodeAt(pos)!.attrs as {
        prefix: string;
        style: LineStyle;
      };
      tr.setNodeMarkup(pos, undefined, { ...attrs, ...change(attrs, i, all) });
    });
    if (storedMarks) tr.ensureMarks(storedMarks);
    dispatch?.(tr);
    return true;
  };
}
export const bullets = transformLines(({ prefix }, _, all) => ({
  prefix: all ? "" : prefix || "- ",
}));
export const listStyle = (choice: string) =>
  transformLines((_, i) => ({
    prefix: choice === "1." ? String(i + 1) + ". " : choice ? choice + " " : "",
  }));
export const paragraph = (properties: Partial<LineStyle>) =>
  transformLines(({ style }) => ({ style: { ...style, ...properties } }));
export const indent = (by: number) =>
  transformLines(({ style }) => ({
    style: { ...style, indent: Math.max(0, Math.min(6, style.indent + by)) },
  }));
export const exitList: Command = ({ selection, tr }, dispatch) => {
  const { parent } = selection.$from;
  if (!selection.empty || !parent.attrs.prefix || parent.content.size)
    return false;
  dispatch?.(
    tr.setNodeMarkup(selection.$from.before(1), undefined, {
      ...parent.attrs,
      prefix: "",
    }),
  );
  return true;
};
const newLine: Command = ({ selection, tr, storedMarks }, dispatch) => {
  const attrs = selectedLine(selection);
  // El siguiente párrafo hereda las columnas de la página.
  const { columns, ...style } = attrs.style;
  if (dispatch) {
    tr.deleteSelection();
    tr.split(tr.selection.from, 1, [
      {
        type: schema.nodes.line,
        attrs: { ...attrs, style, prefix: nextMarker(attrs.prefix) },
      },
    ]);
    if (selection.empty) tr.ensureMarks(storedMarks ?? selection.$from.marks());
    dispatch(tr.scrollIntoView());
  }
  return true;
};
export const enter = chainCommands(exitList, newLine);

export function paint(properties: {
  color?: string | null;
  size?: number | null;
  underline?: boolean;
}): Command {
  return ({ selection, doc, tr, storedMarks }, dispatch) => {
    const mark = schema.marks.paint;
    function next(marks: Parameters<typeof mark.isInSet>[0]) {
      const current = mark.isInSet(marks)?.attrs;
      const attrs = { ...current, ...properties };
      return attrs.color || attrs.size || attrs.underline
        ? mark.create(attrs)
        : null;
    }
    if (selection.empty) {
      const result = next(storedMarks ?? selection.$from.marks());
      tr.removeStoredMark(mark);
      if (result) tr.addStoredMark(result);
    } else {
      doc.nodesBetween(selection.from, selection.to, (node, pos) => {
        if (!node.isText) return;
        const a = Math.max(pos, selection.from),
          b = Math.min(pos + node.nodeSize, selection.to);
        const result = next(node.marks);
        tr.removeMark(a, b, mark);
        if (result) tr.addMark(a, b, result);
      });
    }
    dispatch?.(tr);
    return true;
  };
}

export const underline: Command = (state, dispatch) => {
  const { storedMarks, selection } = state;
  const marks =
    storedMarks ??
    selection.$from.marksAcross(selection.$to) ??
    selection.$from.marks();
  return paint({
    underline: !schema.marks.paint.isInSet(marks)?.attrs.underline,
  })(state, dispatch);
};

// La selección guardada cuenta puntos de código, el DOM y ProseMirror usan
// unidades UTF-16. Las fórmulas son indivisibles y las marcas no se imprimen.
export function quoteRange(
  doc: PMNode,
  text: string,
  quote: { start: number; fragment: string },
) {
  const from = Array.from(text).slice(0, quote.start).join("").length;
  if (!quote.fragment || !text.startsWith(quote.fragment, from)) return;
  const to = from + quote.fragment.length;
  let left: number | undefined, right: number | undefined;
  const result = serialize(doc, 1, 1, (offset, length, pos, size) => {
    if (offset >= to || offset + length <= from) return;
    left ??= pos + (size === length ? Math.max(0, from - offset) : 0);
    right = pos + (size === length ? Math.min(to - offset, size) : size);
  });
  if (result.text === text && left !== undefined && right !== undefined)
    return { from: left, to: right };
}
