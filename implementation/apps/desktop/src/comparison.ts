import { format, roles, source, type Format } from "./editor.ts";
import type { Snapshot, PageLayout, TitleStyle } from "./contracts.generated";

export function sameStyle(a?: TitleStyle, b?: TitleStyle) {
  return (Object.keys({ ...a, ...b }) as (keyof TitleStyle)[]).every(
    (k) => a?.[k] === b?.[k],
  );
}

type Item = {
  kind: "section" | "layout" | "file" | "folder" | Format;
  parent: string | null;
  context: string;
  position: number;
  text: string;
  style?: TitleStyle;
};

export type Difference = {
  id: string;
  before?: Item;
  after?: Item;
  moved: boolean;
  edited: boolean;
};

// El orden de las claves puede cambiar al cruzar el IPC y no forma parte del diseño.
function orderedSettings(_key: string, value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  return Object.fromEntries(
    Object.entries(value).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
  );
}

function items(snapshot: Snapshot) {
  const result = new Map<string, Item>();
  const { divisions, ...base }: Partial<PageLayout> = snapshot.layout ?? {};
  const names = new Map(divisions?.map((d) => [d.id, d.title]));
  if (snapshot.layout)
    for (const item of [
      { id: "", title: "", color: undefined, layout: base },
      ...(divisions ?? []),
    ]) {
      const { entries, ...settings } = item.layout;
      const prefix = item.id ? "division/" + item.id + "/" : "";
      for (const entry of entries ?? []) {
        result.set(prefix + "entry/" + entry.path, {
          kind: entry.kind === "folder" ? "folder" : "file",
          parent: prefix + "project",
          position: 0,
          context: (item.title ? item.title + " · " : "") + entry.path,
          text: entry.assetId ? "Imagen PNG · " + entry.assetId : entry.text,
        });
      }
      result.set(prefix + "layout", {
        kind: "layout",
        parent: null,
        position: 0,
        context: item.title || "Diseño",
        text: JSON.stringify(
          {
            ...settings,
            title: item.title,
            color: item.color,
          },
          orderedSettings,
        ),
      });
    }
  const titles = new Map(snapshot.sections.map((s) => [s.sectionId, s.title]));
  const positions = new Map<string | null, number>();
  for (const section of snapshot.sections) {
    const division = section.divisionId;
    const folder = division ? names.get(division) : undefined;
    const parent =
      section.parentSectionId ?? (division ? "division/" + division : null);
    const position = (positions.get(parent) ?? 0) + 1;
    positions.set(parent, position);
    if (!section.isBody)
      result.set("section/" + section.sectionId, {
        kind: "section",
        parent,
        position,
        context: parent ? (titles.get(parent) ?? folder ?? parent) : "Cuaderno",
        text: section.title,
        style: section.titleStyle,
      });
    section.blocks.forEach((block, index) => {
      result.set("block/" + block.blockId, {
        kind: format(block),
        style: block.type === "heading" ? block.content.style : undefined,
        parent: section.sectionId,
        context:
          (folder ? folder + " · " : "") +
          (section.isBody ? "Texto libre" : section.title),
        position: index + 1,
        text:
          block.type === "resource" ||
          (block.type === "paragraph" && block.content.styles?.length)
            ? JSON.stringify(block.content)
            : block.type === "image"
              ? block.content.assetId + " · " + source(block)
              : block.type === "note"
                ? roles[block.content.role] + " · " + source(block)
                : source(block),
      });
    });
  }
  return result;
}

// Comparar el orden entre hermanos que permanecen en el mismo grupo.
// Una inserción al principio no convierte todos los párrafos en movimientos.
function ranks(source: Map<string, Item>, other: Map<string, Item>) {
  const counts = new Map<string, number>();
  const result = new Map<string, number>();
  for (const [id, item] of source) {
    if (other.get(id)?.parent !== item.parent) continue;
    const group =
      (item.kind === "section" ? "section" : "block") +
      "/" +
      (item.parent ?? "");
    const position = (counts.get(group) ?? 0) + 1;
    counts.set(group, position);
    result.set(id, position);
  }
  return result;
}

export function compareSnapshots(from: Snapshot, to: Snapshot): Difference[] {
  if (from.notebookId !== to.notebookId)
    throw new Error("Las revisiones pertenecen a cuadernos diferentes.");
  const left = items(from);
  const right = items(to);
  const original = ranks(left, right);
  const final = ranks(right, left);
  const differences: Difference[] = [];
  for (const id of new Set([...right.keys(), ...left.keys()])) {
    const before = left.get(id);
    const after = right.get(id);
    const moved =
      !!before &&
      !!after &&
      (before.parent !== after.parent ||
        (before.parent !== "project" && original.get(id) !== final.get(id)));
    const edited =
      !!before &&
      !!after &&
      (before.kind !== after.kind ||
        before.text !== after.text ||
        !sameStyle(before.style, after.style));
    if (!before || !after || moved || edited)
      differences.push({ id, before, after, moved, edited });
  }
  return differences;
}

// Una sola franja de cambio conserva el contexto común de ambos extremos.
export function changedSpan(text: string, other: string) {
  const a = Array.from(text);
  const b = Array.from(other);
  const limit = Math.min(a.length, b.length);
  let start = 0;
  let tail = 0;
  while (start < limit && a[start] === b[start]) start++;
  while (
    tail < limit - start &&
    a[a.length - 1 - tail] === b[b.length - 1 - tail]
  )
    tail++;
  const end = a.length - tail;
  return [
    a.slice(0, start).join(""),
    a.slice(start, end).join(""),
    a.slice(end).join(""),
  ];
}
