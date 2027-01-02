import type { CSSProperties } from "react";
import type { TitleStyle, PageLayout } from "./contracts.generated";
export {
  levelSizes,
  bodySize,
  localDefaults,
  headingDefaults,
} from "./headingSizes.ts";

// La barra y el papel comparten valores por omisión. Las reglas de Typst
// que escribe el usuario en la fuente se interpretan solo al componer el PDF.
export function titleCSS(style?: TitleStyle): CSSProperties {
  return {
    ...(style?.font && { fontFamily: style.font }),
    ...(style?.spacing && { lineHeight: style.spacing }),
    ...(style?.indent && { paddingLeft: style.indent * 1.5 + "em" }),
    fontSize: style?.size && style.size + "pt",
    color: style?.color,
    fontWeight: style?.bold === undefined ? undefined : style.bold ? 700 : 400,
    fontStyle:
      style?.italic === undefined
        ? undefined
        : style.italic
          ? "italic"
          : "normal",
    textDecoration: style?.underline ? "underline" : undefined,
    textAlign: style?.align,
  };
}
export function amendTitle(
  style: TitleStyle | undefined,
  patch: TitleStyle,
): TitleStyle {
  const result = { ...style, ...patch };
  for (const k of Object.keys(result) as (keyof TitleStyle)[])
    if (result[k] === undefined) delete result[k];
  return result;
}
export type TitleTarget = {
  kind: "section" | "heading";
  baseSize: number;
  style: TitleStyle;
  set: (value: TitleStyle) => void;
};
export function hasTitleStyles(layout: PageLayout) {
  return !!(layout.headerStyle || layout.footerStyle || layout.printTitleStyle);
}
