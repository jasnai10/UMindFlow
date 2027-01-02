import type { PageLayout } from "./contracts.generated";

// Medidas en puntos compartidas por Visual, la vista paginada y el proyecto Typst.
export const headingDefaults = [35, 27, 21] as const;
export const localDefaults = [42, 38, 28] as const;
export const bodySize = 14;
const generated =
  /^#show heading\.where\(level: ([123])\): set text\(size: ([89]|[1-6]\d|7[0-2])pt\) \/\/ UMF$/gm;

export function headingSizes(layout: PageLayout) {
  return levelSizes(layout).map((size, i) => size ?? headingDefaults[i]);
}

export function levelSizes(layout: PageLayout) {
  const result: (number | undefined)[] = headingDefaults.map(() => undefined);
  if (layout.format === "typst") {
    for (const match of layout.preamble.matchAll(generated))
      result[Number(match[1]) - 1] = Number(match[2]);
  }
  return result;
}

export function setHeadingSize(preamble: string, level: number, size: number) {
  if (
    ![1, 2, 3].includes(level) ||
    !Number.isInteger(size) ||
    (size !== 0 && (size < 8 || size > 72))
  )
    return preamble;
  const rule =
    "#show heading.where(level: " +
    level +
    "): set text(size: " +
    size +
    "pt) // UMF";
  const match = Array.from(preamble.matchAll(generated))
    .reverse()
    .find((m) => Number(m[1]) === level);
  if (!match) return size ? preamble + (preamble ? "\n" : "") + rule : preamble;
  const pos = match.index!;
  const end = pos + match[0].length;
  if (!size) {
    if (pos === 0) return preamble.slice(end).replace(/^\r?\n/, "");
    return preamble.slice(0, pos).replace(/\r?\n$/, "") + preamble.slice(end);
  }
  return preamble.slice(0, pos) + rule + preamble.slice(end);
}
