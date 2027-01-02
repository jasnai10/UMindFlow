import type { NewContent, Section } from "./contracts.generated";
import {
  add,
  insertAt,
  move,
  moveBlockTo,
  outline,
  type Draft,
} from "./editor.ts";
import {
  paragraphAt,
  separation,
  transferLine,
  type Paragraph,
} from "./paragraphPlacement.ts";

// -1 identifica el título. El índice igual a la longitud señala el espacio
// libre al final. Las coordenadas son anteriores a retirar lo arrastrado.
export type DropSpot = {
  sectionId: string;
  index: number;
  edge: "before" | "after";
  line?: number;
};
export type TemplateSection = {
  title: string;
  depth: number;
  blocks: NewContent[];
};
export type Placement =
  | { kind: "block"; blockId: string; line?: number }
  | { kind: "section"; sectionId: string }
  | { kind: "insert"; content: NewContent }
  | { kind: "create"; title: string; subsection?: boolean }
  | { kind: "template"; sections: TemplateSection[] };

type Plan = { apply: () => Draft; indicator: DropSpot };
type Order = ReturnType<typeof outline<Section>>;

// El núcleo admite como máximo 512 operaciones por revisión.
const maxChanges = 512;

function endOf(section: Section): DropSpot {
  return {
    sectionId: section.sectionId,
    index: Math.max(0, section.blocks.length - 1),
    edge: "after",
  };
}

function startOf(section: Section): DropSpot {
  return { sectionId: section.sectionId, index: -1, edge: "before" };
}

function afterBranch(order: Order, at: number) {
  const depth = order[at].depth;
  while (order[at + 1]?.depth > depth) at++;
  return at + 1;
}

// El desplazamiento se calcula entre hermanos. La identidad del padre une
// los descendientes a su rama incluso si aparecen antes en la lista plana.
function reorder(
  d: Draft,
  id: string,
  target: Section,
  after: boolean,
): Plan | undefined {
  const order = outline(d.sections);
  const from = order.find((r) => r.section.sectionId === id);
  let at = order.findIndex((r) => r.section === target);
  if (!from || from.section.isBody || at < 0 || target.isBody) return;
  // Soltar sobre un descendiente de una hermana mueve después de toda esa rama.
  if (order[at].depth > from.depth) {
    after = true;
    while (order[at].depth > from.depth) at--;
  }
  const row = order[at];
  if (
    (from.section.parentSectionId ?? null) !==
    (row.section.parentSectionId ?? null)
  )
    return;
  const gap = row.index + Number(after);
  const offset = gap - Number(from.index < gap) - from.index;
  if (!offset) return;
  return {
    indicator: after
      ? endOf(order[afterBranch(order, at) - 1].section)
      : startOf(row.section),
    apply: () => move(d, from.section, offset),
  };
}

function insertMany(
  d: Draft,
  section: Section,
  index: number,
  blocks: NewContent[],
) {
  const at = d.sections.indexOf(section);
  for (const block of blocks) d = insertAt(d, d.sections[at], index++, block);
  return d;
}

function blockAction(
  d: Draft,
  item: { kind: "block"; blockId: string } | NewContent[],
  target: Section | undefined,
  index: number,
  reserved: number,
): (() => Draft) | undefined {
  const count = Array.isArray(item) ? item.length : 1;
  if (!count || d.ops.length + reserved + count + Number(!target) > maxChanges)
    return;
  if (Array.isArray(item)) {
    return () => {
      const next = target ? d : add(d, "Texto libre", null, true);
      return insertMany(next, target ?? next.sections[0], index, item);
    };
  }
  const from = d.sections.find((s) =>
    s.blocks.some((b) => b.blockId === item.blockId),
  );
  if (!from) return;
  const i = from.blocks.findIndex((b) => b.blockId === item.blockId);
  if (from === target) {
    if (i < index) index--;
    if (i === index) return;
  }
  return () => {
    const next = target ? d : add(d, "Texto libre", null, true);
    return moveBlockTo(next, from, i, target ?? next.sections[0], index);
  };
}

// Las plantillas no conservan identificadores de origen. Los títulos tienen
// profundidad inicial 0 y solo la primera fila puede ser texto sin título.
function valid(rows: TemplateSection[]) {
  let nextDepth = 0;
  for (const [i, row] of rows.entries()) {
    if (!Number.isInteger(row.depth) || row.depth < 0 || row.depth > nextDepth)
      return false;
    if (!row.title.trim()) {
      if (i || row.title || !row.blocks.length) return false;
    } else nextDepth = row.depth + 1;
  }
  return rows.length > 0;
}

function createGroup(
  d: Draft,
  rows: TemplateSection[],
  parent: string | null,
  before: Section | undefined,
  previous: Section | undefined,
  index: number,
) {
  const parents: string[] = [];
  let last: Section | undefined;
  for (const { title, depth, blocks } of rows) {
    if (!title) {
      if (!previous) d = add(d, "Texto libre", null, true);
      const at = d.sections.indexOf(previous ?? d.sections[0]);
      d = insertMany(d, d.sections[at], index, blocks);
      previous = d.sections[at];
      index += blocks.length;
      continue;
    }
    const anchor = depth ? undefined : before;
    const at = anchor ? d.sections.indexOf(anchor) : d.sections.length;
    d = add(
      d,
      title.trim(),
      depth ? parents[depth - 1] : parent,
      false,
      anchor,
    );
    parents[depth] = d.sections[at].sectionId;
    d = insertMany(d, d.sections[at], 0, blocks);
    last = d.sections[at];
  }
  // Al introducir un título en mitad del texto se mantiene el orden de
  // lectura y se trasladan los bloques posteriores sin recrearlos.
  if (previous && last && index < previous.blocks.length) {
    const from = d.sections.indexOf(previous);
    const to = d.sections.indexOf(last);
    for (let i = index; i < previous.blocks.length; i++)
      d = moveBlockTo(
        d,
        d.sections[from],
        index,
        d.sections[to],
        d.sections[to].blocks.length,
      );
  }
  return d;
}

function blockPlan(
  d: Draft,
  item: Placement,
  spot: DropSpot,
  reserved = 0,
): Plan | undefined {
  if (d.ops.length >= maxChanges) return;
  const { sectionId, index, edge } = spot;
  const target = d.sections.find((s) => s.sectionId === sectionId);
  // Las operaciones y sus índices pertenecen al borrador de la división visible.
  if (!target && (d.sections.length || sectionId || index !== 0)) return;
  if (d.sections.some((s) => s.divisionId !== target?.divisionId)) return;
  const length = target?.blocks.length ?? 0;
  if (
    !Number.isInteger(index) ||
    index < -1 ||
    index > length ||
    (index < 0 && target?.isBody)
  )
    return;

  const after = edge === "after";
  if (item.kind === "section")
    return target && reorder(d, item.sectionId, target, after);

  const beforeTitle = index === -1 && !after;
  const gap = Math.min(length, index + Number(after));
  if (
    item.kind === "block" ||
    item.kind === "insert" ||
    (item.kind === "template" &&
      item.sections.length === 1 &&
      item.sections[0].title === "" &&
      item.sections[0].depth === 0)
  ) {
    let section = target;
    if (beforeTitle) {
      const rows = outline(d.sections);
      section = rows[rows.findIndex((r) => r.section === target) - 1]?.section;
    }
    const blocks =
      item.kind === "block"
        ? item
        : item.kind === "insert"
          ? [item.content]
          : item.sections[0].blocks;
    const apply = blockAction(
      d,
      blocks,
      section,
      beforeTitle ? (section?.blocks.length ?? 0) : gap,
      reserved,
    );
    return apply && { apply, indicator: spot };
  }

  const rows =
    item.kind === "template"
      ? item.sections
      : [{ title: item.title.trim(), depth: 0, blocks: [] }];
  if (!valid(rows)) return;
  const subsection = item.kind === "create" && item.subsection;
  const order = outline(d.sections);
  const at = order.findIndex((row) => row.section === target);
  if (target && at < 0) return;
  let parent: string | null = null;
  let boundary = beforeTitle ? at : at + 1;
  if (subsection) {
    if (!target || target.isBody || (beforeTitle && !target.parentSectionId))
      return;
    parent = beforeTitle ? target.parentSectionId! : target.sectionId;
  } else if (target) {
    // Una sección principal nunca se intercala entre un título y sus hijos.
    let root = at;
    while (order[root].depth > 1) root--;
    boundary = beforeTitle ? root : afterBranch(order, root);
  }
  const next = order[boundary]?.section;
  const before =
    next && (next.parentSectionId ?? null) === parent ? next : undefined;
  const previous = order[boundary - 1]?.section;
  const inline = index >= 0 && previous === target;
  const start = inline ? gap : (previous?.blocks.length ?? 0);
  const count = rows.reduce(
    (n, row) => n + Number(!!row.title || !previous) + row.blocks.length,
    d.ops.length + (previous?.blocks.length ?? 0) - start,
  );
  if (count + (inline ? reserved : 0) > maxChanges) return;
  return {
    indicator: inline
      ? spot
      : beforeTitle && next
        ? startOf(next)
        : previous
          ? endOf(previous)
          : spot,
    apply: () => createGroup(d, rows, parent, before, previous, start),
  };
}

function linePlan(
  d: Draft,
  source: Paragraph,
  line: number,
  spot: DropSpot,
  dest: Paragraph | undefined,
): Plan | undefined {
  const { section, index, lines } = source;
  const after = spot.edge === "after";
  const sameBlock =
    section.sectionId === spot.sectionId && index === spot.index;
  const beforeTitle = spot.index === -1 && !after;
  const order = beforeTitle ? outline(d.sections) : [];
  const previous = beforeTitle
    ? order[order.findIndex((r) => r.section.sectionId === spot.sectionId) - 1]
        ?.section
    : undefined;
  // Los dos bordes de un mismo hueco (fin del bloque, inicio del
  // siguiente) son equivalentes cuando se vuelve al bloque de origen.
  const localGap =
    previous === section
      ? section.blocks.length
      : section.sectionId === spot.sectionId
        ? Math.min(section.blocks.length, spot.index + Number(after))
        : -1;
  const adjacent = !dest && (localGap === index || localGap === index + 1);
  if (sameBlock || adjacent || dest) {
    const same = sameBlock || adjacent;
    const target = same ? source : dest!;
    const gap =
      spot.line === undefined
        ? localGap === index
          ? 0
          : target.lines.length
        : spot.line + Number(after);
    if (same && (line === gap || line + 1 === gap)) return;
    if (d.ops.length + (same ? 1 : 2) > maxChanges) return;
    return {
      indicator: spot,
      apply: () => transferLine(d, source, line, target, gap),
    };
  }
  // Al salir hacia un título o un recurso, la línea pasa a ser un bloque
  // separado. La división y el traslado se publican en un solo borrador.
  const cut = separation(d, source, lines.length - 1, line);
  if (
    d.ops.length + cut.cost + 1 + Number(beforeTitle && !previous) >
    maxChanges
  )
    return;
  return {
    indicator: spot,
    apply: () => {
      const next = cut.apply();
      const id =
        next.sections[d.sections.indexOf(section)].blocks[index + 1].blockId;
      const adjusted =
        section.sectionId === spot.sectionId && spot.index > index
          ? { ...spot, index: spot.index + 1 }
          : spot;
      return (
        blockPlan(next, { kind: "block", blockId: id }, adjusted)?.apply() ?? d
      );
    },
  };
}

function plan(d: Draft, item: Placement, spot: DropSpot): Plan | undefined {
  const movingLine = item.kind === "block" && item.line !== undefined;
  if (!movingLine && spot.line === undefined) return blockPlan(d, item, spot);
  const section = d.sections.find((s) => s.sectionId === spot.sectionId);
  const index = spot.index;
  if (
    !section ||
    !Number.isInteger(index) ||
    index < -1 ||
    index > section.blocks.length ||
    (index === -1 && section.isBody) ||
    d.sections.some((s) => s.divisionId !== section.divisionId)
  )
    return;
  const dest =
    spot.line === undefined ? undefined : paragraphAt(section, index);
  if (spot.line !== undefined) {
    // El párrafo virtual de continuación solo existe en la superficie.
    if (index === section.blocks.length && spot.line === 0) {
      const { line: _, ...tail } = spot;
      return plan(d, item, tail);
    }
    if (!dest || !Number.isInteger(spot.line) || !dest.lines[spot.line]) return;
  }
  if (item.kind === "block" && item.line !== undefined) {
    const from = d.sections.find((s) =>
      s.blocks.some((b) => b.blockId === item.blockId),
    );
    if (!from) return;
    const source = paragraphAt(
      from,
      from.blocks.findIndex((b) => b.blockId === item.blockId),
    );
    if (!source || !Number.isInteger(item.line) || !source.lines[item.line])
      return;
    if (source.lines.length > 1)
      return linePlan(d, source, item.line, spot, dest);
  }
  const gap = (spot.line ?? 0) + Number(spot.edge === "after");
  if (
    !dest ||
    gap === 0 ||
    gap === dest.lines.length ||
    item.kind === "section"
  )
    return blockPlan(d, item, spot);
  const original = section.blocks[index];
  if (item.kind === "block" && item.blockId === original.blockId) return;
  // Anticipar el hueco sin emitir identificadores durante el arrastre.
  const blocks = section.blocks.slice();
  blocks.splice(index, 0, { ...original, blockId: "" });
  const preview = {
    ...d,
    sections: d.sections.map((s) => (s === section ? { ...s, blocks } : s)),
  };
  const middle: DropSpot = {
    sectionId: section.sectionId,
    index,
    edge: "after",
  };
  const cut = separation(d, dest, gap);
  const predicted = blockPlan(preview, item, middle, cut.cost);
  if (!predicted) return;
  if (predicted.indicator !== middle) return blockPlan(d, item, spot);
  return {
    indicator: spot,
    apply: () => {
      const next = cut.apply();
      return blockPlan(next, item, middle)?.apply() ?? d;
    },
  };
}

export function placedBlockId(previous: Draft, next: Draft, item: Placement) {
  if (previous === next) return;
  if (item.kind === "block") {
    if (item.line === undefined) return item.blockId;
    const op = next.ops.at(-1);
    if (op?.operation === "moveBlock" || op?.operation === "replaceBlock")
      return op.targetBlockId;
    if (op?.operation === "insertBlock") return op.blockId;
  }
  const inserts = next.ops
    .slice(previous.ops.length)
    .filter((o) => o.operation === "insertBlock");
  if (
    item.kind === "template" &&
    item.sections.length === 1 &&
    !item.sections[0].title
  )
    return inserts.at(-item.sections[0].blocks.length)?.blockId;
  return item.kind === "insert" ? inserts.at(-1)?.blockId : inserts[0]?.blockId;
}

// Consultar la validez durante el arrastre no crea identificadores ni
// operaciones. Al soltar se publica un único borrador para deshacer el gesto.
export function canPlace(d: Draft, item: Placement, spot: DropSpot) {
  return !!plan(d, item, spot);
}
export function indicator(d: Draft, item: Placement, spot: DropSpot): DropSpot {
  return plan(d, item, spot)?.indicator ?? spot;
}
export function place(d: Draft, item: Placement, spot: DropSpot): Draft {
  return plan(d, item, spot)?.apply() ?? d;
}
