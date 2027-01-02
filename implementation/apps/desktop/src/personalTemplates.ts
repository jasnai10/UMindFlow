import { outline, type Draft } from "./editor.ts";
import type { TemplateSection } from "./placement.ts";
import type { NewContent } from "./contracts.generated";

type Line =
  { heading: string; level: 1 | 2 | 3 } | "paragraph" | "list" | "note";
export type PersonalTemplate = {
  name: string;
  rows: { title: string; depth: number; lines: Line[] }[];
};
const storageKey = "umf.writing.templates.v1";

// Solo se guardan los nombres estructurales y la disposición. Los recursos,
// identificadores y apuntes pertenecen exclusivamente al cuaderno de origen.
export function captureTemplate(name: string, draft: Draft): PersonalTemplate {
  const rows = outline(draft.sections)
    .map(({ section, depth }) => {
      const lines: Line[] = [];
      for (const block of section.blocks) {
        switch (block.type) {
          case "heading":
            lines.push({
              heading: block.content.text,
              level: block.content.level,
            });
            break;
          case "paragraph":
            lines.push(
              /^\s*[-•] /.test(block.content.text) ? "list" : "paragraph",
            );
            break;
          case "list":
          case "note":
            lines.push(block.type);
            break;
        }
      }
      return {
        title: section.isBody ? "" : section.title.trim(),
        depth: depth - 1,
        lines,
      };
    })
    .filter((row) => row.title || row.lines.length);
  if (!rows.length)
    throw Error(
      "Escribe una sección, un encabezado o un párrafo para guardar el esquema.",
    );
  if (!name.trim()) throw Error("Ponle un nombre a tu plantilla.");
  return { name: name.trim(), rows };
}

export function materialize(template: PersonalTemplate): TemplateSection[] {
  return template.rows.map(({ title, depth, lines }) => ({
    title,
    depth,
    blocks: lines.map((line): NewContent => {
      if (typeof line === "object")
        return { type: "heading", text: line.heading, level: line.level };
      if (line === "note")
        return { type: "note", role: "definition", text: "" };
      return { type: "paragraph", text: line === "list" ? "- " : "" };
    }),
  }));
}

function valid(template: PersonalTemplate) {
  let depthLimit = 0;
  return (
    typeof template.name === "string" &&
    template.name.trim() &&
    template.rows.length > 0 &&
    template.rows.every(({ title, depth, lines }, i) => {
      if (
        typeof title !== "string" ||
        !Number.isInteger(depth) ||
        depth < 0 ||
        depth > depthLimit ||
        (!title.trim() && i !== 0)
      )
        return false;
      if (title) depthLimit = depth + 1;
      return lines.every((line) =>
        typeof line === "string"
          ? ["paragraph", "list", "note"].includes(line)
          : typeof line.heading === "string" && [1, 2, 3].includes(line.level),
      );
    })
  );
}

export function readTemplates(storage: Storage): PersonalTemplate[] {
  const entries: PersonalTemplate[] = JSON.parse(
    storage.getItem(storageKey) ?? "[]",
  );
  if (!Array.isArray(entries) || !entries.every(valid))
    throw Error("No se pueden leer las plantillas guardadas.");
  return entries;
}

export function saveTemplate(
  storage: Storage,
  template: PersonalTemplate | string,
) {
  const entries = readTemplates(storage);
  if (
    typeof template !== "string" &&
    entries.some(
      (t) => t.name.toLocaleLowerCase() === template.name.toLocaleLowerCase(),
    )
  )
    throw Error("Ya usaste ese nombre. Prueba con otro.");
  const next =
    typeof template === "string"
      ? entries.filter((t) => t.name !== template)
      : [...entries, template];
  if (!next.every(valid))
    throw Error("Revisa los títulos de las secciones antes de guardar.");
  storage.setItem(storageKey, JSON.stringify(next));
  return next;
}
