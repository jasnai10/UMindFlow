import type { Section } from "./contracts.generated";
import { visualBlock } from "./project.ts";
import { outline } from "./editor.ts";

export type DocumentEntry = {
  id: string;
  sectionId: string;
  blockIndex?: number;
  title: string;
  number: string;
  depth: number;
  parentId?: string;
};

// La división activa proporciona los datos. Los encabezados son destinos locales
// sin número y nunca cambian las identidades ni la jerarquía de las secciones.
export function documentOutline(sections: Section[]): DocumentEntry[] {
  const rows: DocumentEntry[] = [];
  const sectionsById = new Map<string, DocumentEntry | undefined>();
  for (const { section, number } of outline(sections)) {
    const { sectionId, parentSectionId, title } = section;
    let container = sectionsById.get(parentSectionId ?? "");
    if (!section.isBody && title.trim()) {
      container = {
        id: "section:" + sectionId,
        sectionId,
        title: title.trim(),
        number,
        depth: (container?.depth ?? 0) + 1,
        parentId: container?.id,
      };
      rows.push(container);
    }
    sectionsById.set(sectionId, container);

    // Un salto de nivel usa el ancestro anterior más próximo. Nunca se
    // inventan padres, ni se hereda el encabezado de la sección anterior.
    const path: { level: number; entry: DocumentEntry }[] = [];
    section.blocks.forEach((original, blockIndex) => {
      const block = visualBlock(original);
      if (block.type !== "heading") return;
      const { level, text } = block.content;
      if (!text.trim()) return;
      while (path.length && path[path.length - 1].level >= level) path.pop();
      const parent = path.at(-1)?.entry ?? container;
      const entry = {
        id: "heading:" + block.blockId,
        sectionId,
        blockIndex,
        title: text.trim(),
        number: "",
        depth: (parent?.depth ?? 0) + 1,
        parentId: parent?.id,
      };
      path.push({ level, entry });
      rows.push(entry);
    });
  }
  return rows;
}

// Un párrafo queda asociado al encabezado anterior de la misma sección.
export function entryAt(
  rows: DocumentEntry[],
  sectionId: string,
  blockIndex: number,
) {
  let match: DocumentEntry | undefined;
  for (const row of rows) {
    if (row.sectionId !== sectionId) {
      if (match) break;
      continue;
    }
    if ((row.blockIndex ?? -1) > blockIndex) break;
    match = row;
  }
  return match;
}

// Se conserva el plegado durante la edición incluso si se renombra o mueve un bloque.
export function visibleEntries(
  rows: DocumentEntry[],
  folded: ReadonlySet<string>,
  selected: string,
) {
  const parents = new Set(rows.map((row) => row.parentId));
  let closed: DocumentEntry | undefined;
  let active = selected;
  const visible = rows.filter((row) => {
    if (closed && row.depth > closed.depth) {
      if (row.id === selected) active = closed.id;
      return false;
    }
    closed = folded.has(row.id) ? row : undefined;
    return true;
  });
  return { visible, parents, active };
}
