import type { LineStyle, NewContent, Section } from "./contracts.generated";
import { insertAt, replace, split, type Draft } from "./editor.ts";
import { defaultLine, isDefault } from "./formatting.ts";
import { logicalLines } from "./inline.ts";
import { visualBlock } from "./project.ts";

type Line = { text: string; style: LineStyle };
export type Paragraph = { section: Section; index: number; lines: Line[] };

export function paragraphAt(
  section: Section,
  index: number,
): Paragraph | undefined {
  const stored = section.blocks[index];
  if (!stored) return;
  const block = visualBlock(stored);
  if (block.type !== "paragraph") return;
  const lines = logicalLines(block.content.text).map((text, i) => ({
    text,
    style: block.content.styles?.[i] ?? defaultLine,
  }));
  return { section, index, lines };
}

function value(lines: Line[]): Extract<NewContent, { type: "paragraph" }> {
  const styles = lines.map((line) => line.style);
  return {
    type: "paragraph",
    text: lines.map((line) => line.text).join("\n"),
    ...(styles.every(isDefault) ? {} : { styles }),
  };
}

// Intro crea líneas lógicas dentro de un mismo bloque. Una ecuación con
// saltos internos, sus marcas y el prefijo de lista se desplazan juntos.
export function transferLine(
  d: Draft,
  source: Paragraph,
  line: number,
  dest: Paragraph,
  gap: number,
) {
  const remaining = source.lines.slice();
  const [selected] = remaining.splice(line, 1);
  const same = source.section === dest.section && source.index === dest.index;
  const receiving = same ? remaining : dest.lines.slice();
  receiving.splice(gap - Number(same && line < gap), 0, selected);
  const at = d.sections.indexOf(dest.section);
  if (!same) d = replace(d, source.section, source.index, value(remaining));
  return replace(d, d.sections[at], dest.index, value(receiving));
}

// El núcleo divide por punto de código y cuenta también los saltos de una
// fórmula. Se restituye cada mitad a partir de sus líneas visuales para
// retirar el separador y conservar exactamente sus estilos.
export function separation(
  d: Draft,
  p: Paragraph,
  at: number,
  extract?: number,
) {
  const { section, index } = p;
  const lines = p.lines.slice();
  const rearrange = extract !== undefined && extract !== lines.length - 1;
  if (rearrange) lines.push(...lines.splice(extract, 1));
  const left = value(lines.slice(0, at));
  const right = value(lines.slice(at));
  const position = d.sections.indexOf(section);
  const prepare = section.blocks[index].type !== "paragraph" || rearrange;
  const empty = !left.text && !right.text;
  return {
    cost: empty ? 2 : 3 + Number(prepare),
    apply() {
      if (empty) {
        // Dos párrafos vacíos contienen solo un salto, sin posición interior.
        const next = replace(d, section, index, left);
        return insertAt(next, next.sections[position], index + 1, right);
      }
      let next = prepare ? replace(d, section, index, value(lines)) : d;
      next = split(next, next.sections[position], index, left.text.length || 1);
      next = replace(next, next.sections[position], index, left);
      return replace(next, next.sections[position], index + 1, right);
    },
  };
}
