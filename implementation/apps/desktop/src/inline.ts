// Los saltos dentro de una expresión pertenecen a la fórmula, aunque parezcan viñetas.
export type Span = {
  text: string;
  style: "text" | "strong" | "em" | "math";
  color?: string;
  size?: number;
  underline?: boolean;
  raw?: string;
  display?: boolean;
};
const formula =
  /\\\((?:(?!\\[()])[\s\S])*?\\\)|\\\[(?:(?!\\[[\]])[\s\S])*?\\\]|\$\$(?:(?!\$\$)[\s\S])+?\$\$/gu;

export function logicalLines(text: string) {
  const lines: string[] = [];
  let start = 0;
  // Mantener índices y fuente exactos, también en texto incompleto.
  for (const m of text.matchAll(new RegExp(formula.source + "|\\n", "gu"))) {
    if (m[0] !== "\n") continue;
    lines.push(text.slice(start, m.index));
    start = m.index + 1;
  }
  lines.push(text.slice(start));
  return lines;
}

function basic(text: string): Span[] {
  const out: Span[] = [];
  const pattern = new RegExp(
    formula.source + String.raw`|\*\*[^*\n]+?\*\*|(?<![\w*])\*[^*\n]+\*(?!\*)`,
    "gu",
  );
  let start = 0;
  for (const m of text.matchAll(pattern)) {
    if (m.index > start)
      out.push({ text: text.slice(start, m.index), style: "text" });
    const raw = m[0];
    if (raw.startsWith("*")) {
      const n = raw.startsWith("**") ? 2 : 1;
      out.push({ style: n === 1 ? "em" : "strong", text: raw.slice(n, -n) });
    } else {
      out.push({
        style: "math",
        text: raw.slice(2, -2),
        raw,
        display: !raw.startsWith("\\(") || raw.includes("\n"),
      });
    }
    start = m.index + raw.length;
  }
  if (start < text.length) out.push({ style: "text", text: text.slice(start) });
  return out;
}

// LaTeX utiliza \^ como acento de texto. En matemáticas su equivalente es \hat.
export const mathSource = (source: string) =>
  source.trim().replace(/\\\^\{([a-zA-Z])\}/g, "\\hat{$1}");

// Solo se interpretan atributos tipográficos acotados, nunca HTML pegado.
export function decoration(s: Pick<Span, "size" | "color" | "underline">) {
  const args = [
    s.size && "size: " + s.size + "pt",
    s.color && 'fill: rgb("' + s.color + '")',
  ].filter(Boolean);
  return (
    (args.length ? "#text(" + args.join(", ") + ")[" : "") +
    (s.underline ? "#underline[" : "")
  );
}
export function inline(text: string): Span[] {
  const out: Span[] = [];
  let i = 0;
  for (const m of text.matchAll(
    /#(?:text\(((?:size: (?:[89]|[1-6][0-9]|7[0-2])pt(?:, )?)?(?:fill: rgb\("#[0-9a-fA-F]{6}"\))?)\)\[(#underline\[)?([^\]\n]+)\]|underline\[([^\]\n]+)\])/g,
  )) {
    const nested = !!m[2];
    const end = m.index + m[0].length;
    if (nested && text[end] !== "]") continue;
    out.push(...basic(text.slice(i, m.index)));
    const deco: Partial<Span> = {};
    const size = m[1]?.match(/(\d+)pt/),
      color = m[1]?.match(/#[\da-f]{6}/i);
    if (size) deco.size = Number(size[1]);
    if (color) deco.color = color[0];
    if (nested || m[4]) deco.underline = true;
    out.push(...basic(m[3] ?? m[4]).map((x) => ({ ...x, ...deco })));
    i = end + Number(nested);
  }
  return out.concat(basic(text.slice(i)));
}
