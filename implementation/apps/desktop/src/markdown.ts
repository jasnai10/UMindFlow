import { add, append, outline, type Draft } from "./editor.ts";
import type {
  Block,
  NewContent,
  Section,
  NoteRole,
} from "./contracts.generated";

export type Imported = {
  isBody?: boolean;
  depth: number;
  title: string;
  blocks: NewContent[];
};
const marker = /^<!-- umf:section ([1-9]\d*) -->$/;
const heading = /^(#{1,3}) (.*)$/;
const list = /^- /;
const fence = /^\s*(?:```|~~~)/;
const equation = (line: string) => line.trim() === "$$";
const special = (line: string) =>
  !line.trim() ||
  heading.test(line) ||
  list.test(line) ||
  equation(line) ||
  fence.test(line) ||
  line.startsWith("<!-- umf:");

type Figures = Map<string, string>;
function encode(b: Block, figures?: Figures) {
  switch (b.type) {
    case "resource":
      throw Error(
        "Para conservar los recursos usa Exportar fuente o una copia .umf.",
      );
    case "heading":
      return "#".repeat(b.content.level) + " " + b.content.text;
    case "list":
      return b.content.items.map((item) => "- " + item).join("\n");
    case "image": {
      const data = figures?.get(b.content.assetId);
      if (!data)
        throw Error("Faltan imágenes. Revisa las figuras antes de exportar.");
      const alt = b.content.caption.replace(/[\\[\]\n\r]/g, (c) =>
        c === "\n" ? "\\n" : c === "\r" ? "\\r" : "\\" + c,
      );
      return (
        "<!-- umf:image -->\n![" + alt + "](data:image/png;base64," + data + ")"
      );
    }
    case "note":
      return (
        "<!-- umf:note " +
        b.content.role +
        " " +
        b.content.text.split("\n").length +
        " -->\n" +
        b.content.text
      );
    case "equation":
      if (b.content.format === "typst")
        return (
          "<!-- umf:typst " +
          b.content.source.split("\n").length +
          " -->\n" +
          b.content.source
        );
      if (b.content.source.split("\n").some(equation))
        throw Error(
          "La fuente de la ecuación contiene una línea de cierre $$.",
        );
      return "$$\n" + b.content.source + "\n$$";
    case "paragraph": {
      const lines = b.content.text.split("\n");
      // Un marcador evita reinterpretar texto literal como otro tipo de bloque.
      return (
        (lines.some(special)
          ? "<!-- umf:paragraph " + lines.length + " -->\n"
          : "") + b.content.text
      );
    }
  }
}

export function exportMarkdown(sections: Section[], figures?: Figures): string {
  const rows = outline(sections);
  if (!rows.length || rows.length !== sections.length)
    throw Error("Revisa la estructura de las secciones.");
  const parts: string[] = [];
  for (const { section, depth } of rows) {
    if (!section.isBody)
      parts.push(
        "<!-- umf:section " +
          depth +
          " -->\n" +
          "#".repeat(Math.min(3, depth)) +
          " " +
          section.title,
      );
    for (const b of section.blocks) parts.push(encode(b, figures));
  }
  const md = parts.join("\n\n") + "\n";
  const parsed = parseMarkdown(md, undefined, (data) => data);
  // Evitar una exportación que no pueda recuperar el contenido original.
  if (
    parsed.length !== rows.length ||
    parsed.some(({ title, depth, blocks }, i) => {
      const row = rows[i];
      return (
        row.depth !== depth ||
        (!row.section.isBody && row.section.title !== title) ||
        row.section.blocks.length !== blocks.length ||
        blocks.some((value, j) => {
          const b = row.section.blocks[j];
          if (b.type !== value.type) return true;
          switch (value.type) {
            case "resource":
              return true;
            case "heading":
              return (
                b.type !== "heading" ||
                b.content.level !== value.level ||
                b.content.text !== value.text
              );
            case "paragraph":
              return b.type !== "paragraph" || b.content.text !== value.text;
            case "list":
              return (
                b.type !== "list" ||
                JSON.stringify(b.content.items) !== JSON.stringify(value.items)
              );
            case "equation":
              return (
                b.type !== "equation" ||
                (b.content.format ?? "latex") !== value.format ||
                b.content.source !== value.source
              );
            case "note":
              return (
                b.type !== "note" ||
                b.content.role !== value.role ||
                b.content.text !== value.text
              );
            case "image":
              return (
                b.type !== "image" ||
                value.caption !== b.content.caption ||
                value.assetId !== figures?.get(b.content.assetId)
              );
          }
        })
      );
    })
  )
    throw Error(
      "La conversión alteraría el contenido. Revisa los bloques antes de exportar.",
    );
  return md;
}

export function parseMarkdown(
  md: string,
  title = "Texto importado",
  resolve?: (data: string) => string,
): Imported[] {
  if (md.includes("\0")) throw Error("El archivo contiene datos binarios.");
  const lines = md
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n")
    .split("\n");
  const result: Imported[] = [];
  let i = 0;
  const problem = (message: string) =>
    Error("Línea " + (i + 1) + ". " + message);
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const section = marker.exec(line);
    if (section) {
      const depth = Number(section[1]);
      const name = heading.exec(lines[i + 1] ?? "");
      if (
        depth > (result.at(-1)?.depth ?? 0) + 1 ||
        !name ||
        name[1].length !== Math.min(3, depth) ||
        !name[2].trim()
      )
        throw problem("Falta el título o el nivel de sección es inválido.");
      result.push({ depth, title: name[2], blocks: [] });
      i += 2;
      continue;
    }
    if (!result.length)
      result.push({ depth: 1, title, blocks: [], isBody: true });
    const blocks = result.at(-1)!.blocks;
    if (line === "<!-- umf:image -->") {
      const image = lines[i + 1] ?? "";
      const separator = "](data:image/png;base64,";
      const split = image.lastIndexOf(separator);
      if (
        !resolve ||
        split < 2 ||
        !image.startsWith("![") ||
        !image.endsWith(")")
      )
        throw problem("La figura requiere una imagen PNG incorporada.");
      const data = image.slice(split + separator.length, -1);
      if (
        !data ||
        data.length > 11184812 ||
        !/^[A-Za-z0-9+/]+={0,2}$/.test(data)
      )
        throw problem("La figura está dañada o supera 8 MiB.");
      const caption = image
        .slice(2, split)
        .replace(/\\([\\[\]nr])/g, (_, c) =>
          c === "n" ? "\n" : c === "r" ? "\r" : c,
        );
      blocks.push({ type: "image", caption, assetId: resolve(data) });
      i += 2;
      continue;
    }
    const literal = /^<!-- umf:paragraph ([1-9]\d*) -->$/.exec(line);
    const h = heading.exec(line);
    const extra =
      /^<!-- umf:(typst|note (definition|example|question|hypothesis|observation|reference)) ([1-9]\d*) -->$/.exec(
        line,
      );
    if (extra) {
      const end = i + 1 + Number(extra[3]);
      if (end > lines.length)
        throw problem("El bloque científico está incompleto.");
      const text = lines.slice(i + 1, end).join("\n");
      blocks.push(
        extra[1] === "typst"
          ? { type: "equation", format: "typst", source: text }
          : { type: "note", role: extra[2] as NoteRole, text },
      );
      i = end;
    } else if (literal) {
      const end = i + 1 + Number(literal[1]);
      if (end > lines.length)
        throw problem("El párrafo literal está incompleto.");
      blocks.push({
        type: "paragraph",
        text: lines.slice(i + 1, end).join("\n"),
      });
      i = end;
    } else if (line.startsWith("<!-- umf:") || fence.test(line)) {
      throw problem("El formato del bloque no está admitido.");
    } else if (h) {
      blocks.push({
        type: "heading",
        level: h[1].length as 1 | 2 | 3,
        text: h[2],
      });
      i++;
    } else if (list.test(line)) {
      const items: [string, ...string[]] = [line.slice(2)];
      i++;
      while (i < lines.length && list.test(lines[i]))
        items.push(lines[i++].slice(2));
      blocks.push({ type: "list", items });
    } else if (equation(line)) {
      const start = ++i;
      while (i < lines.length && !equation(lines[i])) i++;
      if (i === lines.length)
        throw Error("Línea " + start + ". Falta cerrar la ecuación con $$.");
      blocks.push({
        type: "equation",
        source: lines.slice(start, i++).join("\n"),
        format: "latex",
      });
    } else {
      const start = i++;
      while (i < lines.length && !special(lines[i])) i++;
      blocks.push({
        type: "paragraph",
        text: lines.slice(start, i).join("\n"),
      });
    }
  }
  if (!result.length) throw Error("El archivo está vacío.");
  return result;
}

export function importMarkdown(d: Draft, md: string, title: string) {
  return importRows(d, parseMarkdown(md, title));
}
function importRows(d: Draft, rows: Imported[]) {
  if (rows.reduce((n, row) => n + 1 + row.blocks.length, d.ops.length) > 512)
    throw Error(
      "La revisión supera los 512 cambios. Guarda primero o importa un archivo más pequeño.",
    );
  const parents: string[] = [];
  for (const row of rows) {
    d = add(
      d,
      row.title,
      parents[row.depth - 2] ?? null,
      !!row.isBody && !d.sections.length,
    );
    parents[row.depth - 1] = d.sections.at(-1)!.sectionId;
    for (const value of row.blocks) d = append(d, d.sections.at(-1)!, value);
  }
  const bytes = new TextEncoder().encode(JSON.stringify(d.ops)).length;
  if (bytes > 1048000)
    throw Error(
      "Los cambios superan el tamaño de una revisión. Importa un archivo más pequeño.",
    );
  return d;
}

export async function exportWithFigures(
  sections: Section[],
  read: (id: string) => Promise<string>,
) {
  const figures: Figures = new Map();
  let total = 0;
  for (const s of sections)
    for (const b of s.blocks) {
      if (b.type !== "image") continue;
      const id = b.content.assetId;
      if (!figures.has(id)) figures.set(id, await read(id));
      total += figures.get(id)!.length;
      if (total > 16 * 1024 * 1024)
        throw Error(
          "Las imágenes superan 16 MiB en Markdown. Exporta el proyecto Typst para conservarlas.",
        );
    }
  return exportMarkdown(sections, figures);
}
export async function importWithFigures(
  d: Draft,
  md: string,
  title: string,
  store: (data: string) => Promise<string>,
) {
  const embedded = new Map<string, string>();
  const rows = parseMarkdown(md, title, (data) => {
    if (!embedded.has(data)) embedded.set(data, crypto.randomUUID());
    return embedded.get(data)!;
  });
  if (!embedded.size) return importRows(d, rows);
  // Comprueba formato, tamaño y operaciones antes de guardar cualquier recurso.
  importRows(d, rows);
  const figures = new Map<string, string>();
  for (const [data, temp] of embedded) figures.set(temp, await store(data));
  for (const row of rows)
    for (const b of row.blocks)
      if (b.type === "image") b.assetId = figures.get(b.assetId)!;
  return importRows(d, rows);
}
