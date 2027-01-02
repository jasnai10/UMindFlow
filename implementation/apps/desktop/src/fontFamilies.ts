import type { LineStyle } from "./contracts.generated";
export type Family = NonNullable<LineStyle["font"]>;
export const families = [
  "Noto Serif",
  "Noto Sans",
  "Lato",
  "DejaVu Serif",
  "DejaVu Sans Mono",
] as const satisfies readonly Family[];
export function latexFamily(font: Family) {
  return font.endsWith("Mono")
    ? "\\ttfamily"
    : font.endsWith("Serif")
      ? "\\rmfamily"
      : "\\sffamily";
}
