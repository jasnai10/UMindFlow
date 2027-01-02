import { tex2typst } from "tex2typst";
import { inline, mathSource, type Span } from "./inline.ts";
import { outline, roles } from "./editor.ts";
import { logicalLines } from "./inline.ts";
import { marker, bullet, defaultLine } from "./formatting.ts";
import type { Section, LineStyle } from "./contracts.generated";

type RenderSpan = Span & { math?: string };
export function math(text: string, typst = false): RenderSpan {
  let value = "";
  try {
    if (text.length <= 8192)
      value = typst ? text : tex2typst(mathSource(text), { nonStrict: false });
  } catch {
    /* Se conserva la fuente con una advertencia en la edición. */
  }
  return { style: "math", text, math: value };
}
function rich(value: string): RenderSpan[] {
  return inline(value).map((s) => (s.style === "math" ? math(s.text) : s));
}
export function bookRows(sections: Section[]) {
  const rows: {
    style?: LineStyle;
    kind: string;
    label: string;
    depth: number;
    asset: string;
    spans: RenderSpan[];
  }[] = [];
  const push = (
    kind: string,
    spans: RenderSpan[],
    label = "",
    depth = 1,
    asset = "",
  ) => rows.push({ kind, label, depth, asset, spans });
  for (const { section, depth } of outline(sections)) {
    if (!section.isBody) push("section", [], section.title, depth);
    for (const b of section.blocks) {
      switch (b.type) {
        case "resource": {
          const v = b.content;
          if (v.kind === "table") {
            const rows = v.text.split("\n").map((x) => x.split("\t"));
            push(
              "table",
              rows.flat().map((text) => ({ style: "text", text })),
              v.detail,
              rows[0].length,
            );
          } else if (v.kind === "link") {
            push("paragraph", rich(v.text + " · " + v.detail));
          } else if (v.kind === "audio" || v.kind === "video") {
            push(
              "note",
              rich(
                v.text +
                  (v.start !== undefined || v.end !== undefined
                    ? " (" + (v.start ?? 0) + " – " + (v.end ?? "final") + " s)"
                    : ""),
              ),
              v.kind === "audio" ? "Audio" : "Video",
            );
          } else
            push("code", [{ style: "text", text: v.text }], v.detail || v.kind);
          break;
        }
        case "heading":
          push("heading", rich(b.content.text), "", b.content.level);
          break;
        case "image":
          push("image", [], b.content.caption, 1, b.content.assetId);
          break;
        case "equation":
          push("equation", [
            math(b.content.source, b.content.format === "typst"),
          ]);
          break;
        case "list":
          for (const item of b.content.items) push("bullet", rich(item));
          break;
        case "note":
          push("note", rich(b.content.text), roles[b.content.role]);
          break;
        case "paragraph":
          for (const [index, value] of logicalLines(b.content.text).entries()) {
            const prefix = value.match(bullet)?.[0] ?? "";
            const line = value.slice(prefix.length);
            const spans = inline(line.trim());
            if (spans.length === 1 && spans[0].display)
              push("equation", [math(spans[0].text)]);
            else {
              push(prefix ? "bullet" : "paragraph", rich(line), marker(prefix));
              rows.at(-1)!.style = b.content.styles?.[index] ?? defaultLine;
            }
          }
          break;
      }
    }
  }
  return rows;
}
