import { defaultLine } from "./formatting.ts";
import type {
  Block,
  Change,
  PageLayout,
  SourceFormat,
  NewContent,
  Section,
  TitleStyle,
} from "./contracts.generated";

export type Draft = { sections: Section[]; ops: Change[]; layout?: PageLayout };
export const draft = (sections: Section[]): Draft => ({ sections, ops: [] });
export const pageLayout = (format: SourceFormat = "typst"): PageLayout => ({
  format,
  header: "",
  footer: "",
  columns: 1,
  preamble: "",
});
export function configure(d: Draft, layout: PageLayout): Draft {
  return {
    ...d,
    layout,
    ops: [
      ...d.ops.filter((o) => o.operation !== "setLayout"),
      { operation: "setLayout", layout },
    ],
  };
}
const key = () => "local-" + crypto.randomUUID();

// Las revisiones conservan una lista plana. La vista recorre cada rama en orden de hermanos.
export function outline<
  T extends Pick<Section, "sectionId" | "parentSectionId" | "isBody">,
>(sections: T[]) {
  const groups = new Map<string | null, T[]>();
  for (const section of sections) {
    const parent = section.parentSectionId ?? null;
    const group = groups.get(parent) ?? [];
    group.push(section);
    groups.set(parent, group);
  }
  const result: {
    section: T;
    number: string;
    depth: number;
    index: number;
    count: number;
  }[] = [];
  function push(parent: string | null, prefix: string, depth: number) {
    const group = groups.get(parent) ?? [];
    const offset = group[0]?.isBody ? 1 : 0;
    return group
      .map((section, index) => ({
        section,
        number: section.isBody ? "" : prefix + (index + 1 - offset),
        depth,
        index: index - offset,
        count: group.length - offset,
      }))
      .reverse();
  }
  const stack = push(null, "", 1);
  while (stack.length) {
    const row = stack.pop()!;
    result.push(row);
    stack.push(...push(row.section.sectionId, row.number + ".", row.depth + 1));
  }
  return result;
}

// La superficie vacía se materializa con la primera edición, nunca al abrir la vista.
export function writable(d: Draft): Draft {
  return d.sections.length ? d : add(d, "Texto libre", null, true);
}

export function add(
  d: Draft,
  title: string,
  parentSectionId: string | null = null,
  isBody = false,
  before?: Section,
): Draft {
  if (
    !title.trim() ||
    (parentSectionId &&
      !d.sections.some((s) => s.sectionId === parentSectionId))
  )
    return d;
  const siblings = d.sections.filter(
    (s) => (s.parentSectionId ?? null) === parentSectionId,
  );
  const index = isBody
    ? 0
    : before
      ? siblings.indexOf(before)
      : siblings.length;
  if (index < 0 || before?.isBody) return d;
  const sectionId = key();
  // En una edición compuesta, las altas ya comparten división antes de joinTab.
  const divisionId = d.sections[0]?.divisionId;
  const role = {
    ...(isBody ? { isBody: true } : {}),
    ...(divisionId ? { divisionId } : {}),
  };
  const sections = d.sections.slice();
  const at = isBody ? 0 : before ? sections.indexOf(before) : sections.length;
  sections.splice(at, 0, {
    sectionId,
    title,
    parentSectionId,
    blocks: [],
    ...role,
  });
  return {
    ...d,
    sections,
    ops: [
      ...d.ops,
      {
        operation: "createSection",
        sectionId,
        title,
        parentSectionId,
        index,
        ...role,
      },
    ],
  };
}

export function rename(d: Draft, sectionId: string, title: string): Draft {
  const sections = d.sections.map((s) =>
    s.sectionId === sectionId ? { ...s, title } : s,
  );
  // Un título provisional vacío puede quedar intercalado con ediciones de otros bloques.
  const ops = d.ops.filter(
    (op) => op.operation !== "renameSection" || op.sectionId !== sectionId,
  );
  ops.push({ operation: "renameSection", sectionId, title });
  return { ...d, sections, ops };
}

export function styleSection(d: Draft, s: Section, style: TitleStyle): Draft {
  const sectionId = s.sectionId;
  const ops = d.ops.filter(
    (op) => op.operation !== "styleSection" || op.sectionId !== sectionId,
  );
  ops.push({ operation: "styleSection", sectionId, style });
  return {
    ...d,
    ops,
    sections: d.sections.map((section) =>
      section.sectionId === sectionId
        ? {
            ...section,
            titleStyle: Object.keys(style).length ? style : undefined,
          }
        : section,
    ),
  };
}

export function move(d: Draft, section: Section, offset: number): Draft {
  const sections = d.sections.slice();
  const { sectionId, parentSectionId = null } = section;
  const siblings = sections.filter(
    (s) => (s.parentSectionId ?? null) === parentSectionId,
  );
  const index = siblings.indexOf(section) + offset;
  const to = sections.indexOf(siblings[index]);
  if (to < 0 || section.isBody || siblings[index]?.isBody) return d;
  sections.splice(to, 0, ...sections.splice(sections.indexOf(section), 1));
  return {
    ...d,
    sections,
    ops: [
      ...d.ops,
      { operation: "moveSection", sectionId, parentSectionId, index },
    ],
  };
}

// La lista persistente es plana y puede tener hijos antes que sus padres.
export function branch(d: Draft, root: Section) {
  const ids = new Set<string>();
  return outline(d.sections).flatMap(({ section }) => {
    if (
      section.isBody ||
      (section.sectionId !== root.sectionId &&
        !ids.has(section.parentSectionId ?? ""))
    )
      return [];
    ids.add(section.sectionId);
    return [section];
  });
}

export function removeSection(d: Draft, s: Section): Draft {
  const ids = new Set(branch(d, s).map((item) => item.sectionId));
  if (!ids.size) return d;
  return {
    ...d,
    sections: d.sections.filter((item) => !ids.has(item.sectionId)),
    ops: [
      ...d.ops.filter(
        (op) => op.operation !== "renameSection" || !ids.has(op.sectionId),
      ),
      { operation: "removeSection", sectionId: s.sectionId },
    ],
  };
}

// El espacio anterior al primer título es texto libre de la división.
// Solo se crea al escribir o al mover allí un bloque.
export function beforeSection(d: Draft, s: Section) {
  const rows = outline(d.sections);
  const index = rows.findIndex((row) => row.section === s);
  if (index < 0 || s.isBody) return;
  if (index > 0) return { draft: d, section: rows[index - 1].section };
  const next = add(d, "Texto libre", null, true);
  return { draft: next, section: next.sections[0] };
}

export function stepBlock(
  d: Draft,
  s: Section,
  i: number,
  step: -1 | 1,
): Draft {
  const block = s.blocks[i];
  if (!block || !d.sections.includes(s)) return d;
  if (s.blocks[i + step]) return shift(d, s, i, i + step);
  const rows = outline(d.sections);
  const next = rows[rows.findIndex((row) => row.section === s) + 1]?.section;
  const target =
    step === -1 ? beforeSection(d, s) : next && { draft: d, section: next };
  if (!target) return d;
  const { draft, section } = target;
  const index = step === -1 ? section.blocks.length : 0;
  return moveBlockTo(draft, s, i, section, index);
}

// Como en moveBlock del núcleo, el índice se mide tras retirar el bloque.
export function moveBlockTo(
  draft: Draft,
  s: Section,
  i: number,
  section: Section,
  index: number,
): Draft {
  const block = s.blocks[i];
  if (
    !block ||
    !draft.sections.includes(s) ||
    !draft.sections.includes(section) ||
    s.divisionId !== section.divisionId ||
    !Number.isInteger(index) ||
    index < 0 ||
    index > section.blocks.length
  )
    return draft;
  if (s === section) return i === index ? draft : shift(draft, s, i, index);
  const blocks = section.blocks.slice();
  blocks.splice(index, 0, block);
  return {
    ...draft,
    sections: draft.sections.map((item) =>
      item === s
        ? { ...s, blocks: s.blocks.filter((b) => b !== block) }
        : item === section
          ? { ...section, blocks }
          : item,
    ),
    ops: [
      ...draft.ops,
      {
        operation: "moveBlock",
        targetBlockId: block.blockId,
        sectionId: section.sectionId,
        index,
      },
    ],
  };
}

export function source(b: Block) {
  switch (b.type) {
    case "image":
      return b.content.caption;
    case "list":
      return b.content.items.join("\n");
    case "equation":
      return b.content.source;
    default:
      return b.content.text;
  }
}

export type Format =
  | "paragraph"
  | "h1"
  | "h2"
  | "h3"
  | "list"
  | "equation"
  | "image"
  | "resource"
  | "note"
  | "typst";
export function format(b: Block): Format {
  if (b.type === "equation" && b.content.format === "typst") return "typst";
  return b.type === "heading" ? `h${b.content.level}` : b.type;
}
export function content(type: Format, text: string): NewContent {
  switch (type) {
    case "image":
      throw Error("Selecciona una imagen para crear la figura.");
    case "resource":
      throw Error("Selecciona el tipo de recurso.");
    case "note":
      return { type, role: "definition", text };
    case "typst":
      return { type: "equation", format: "typst", source: text };
    case "equation":
      return { type, format: "latex", source: text };
    case "list":
      return { type, items: text.split("\n") as [string, ...string[]] };
    case "paragraph":
      return { type, text };
    default:
      return {
        type: "heading",
        level: Number(type.slice(1)) as 1 | 2 | 3,
        text,
      };
  }
}
function block(
  blockId: string,
  value: NewContent,
  predecessorIds?: Block["predecessorIds"],
): Block {
  const { type, ...fields } = value;
  return { blockId, type, content: fields, predecessorIds } as Block;
}
function update(d: Draft, s: Section, blocks: Block[], change: Change): Draft {
  const ops = d.ops.slice();
  const last = ops.at(-1);
  // Las pulsaciones sucesivas sobre un bloque viajan como un único cambio.
  if (change.operation === "replaceBlock") {
    if (
      last?.operation === "replaceBlock" &&
      last.targetBlockId === change.targetBlockId
    )
      ops.pop();
    if (
      last?.operation === "insertBlock" &&
      last.blockId === change.targetBlockId
    ) {
      ops.pop();
      change = { ...last, newContent: change.newContent };
    }
  }
  ops.push(change);
  return {
    ...d,
    sections: d.sections.map((item) =>
      item.sectionId === s.sectionId ? { ...item, blocks } : item,
    ),
    ops,
  };
}
export function append(d: Draft, s: Section, value: NewContent): Draft {
  return insertAt(d, s, s.blocks.length, value);
}
export function insertAt(
  d: Draft,
  s: Section,
  index: number,
  value: NewContent,
) {
  const blockId = key();
  const blocks = s.blocks.slice();
  blocks.splice(index, 0, block(blockId, value));
  return update(d, s, blocks, {
    operation: "insertBlock",
    sectionId: s.sectionId,
    blockId,
    index,
    newContent: value,
  });
}
export function replace(
  d: Draft,
  s: Section,
  i: number,
  value: NewContent,
): Draft {
  const blocks = s.blocks.slice();
  const old = blocks[i];
  if (!old) return append(d, s, value);
  blocks[i] = block(old.blockId, value, old.predecessorIds);
  return update(d, s, blocks, {
    operation: "replaceBlock",
    targetBlockId: old.blockId,
    newContent: value,
  });
}
export function remove(d: Draft, s: Section, i: number): Draft {
  const blocks = s.blocks.slice();
  const [deleted] = blocks.splice(i, 1);
  return update(d, s, blocks, {
    operation: "removeBlock",
    targetBlockId: deleted.blockId,
  });
}
export function shift(d: Draft, s: Section, i: number, index: number): Draft {
  if (!s.blocks[index]) return d;
  const blocks = s.blocks.slice();
  blocks.splice(index, 0, ...blocks.splice(i, 1));
  return update(d, s, blocks, {
    operation: "moveBlock",
    targetBlockId: s.blocks[i].blockId,
    index,
  });
}
export function split(d: Draft, s: Section, i: number, cursor: number): Draft {
  const b = s.blocks[i];
  const text = source(b);
  if (b.type !== "paragraph" || cursor <= 0 || cursor >= text.length) return d;
  const left = text.slice(0, cursor);
  if (/[\uD800-\uDBFF]$/.test(left)) return d;
  const leftBlockId = key(),
    rightBlockId = key();
  const blocks = s.blocks.slice();
  const cut = left.split("\n").length;
  const styles = b.content.styles ?? [];
  blocks.splice(
    i,
    1,
    block(
      leftBlockId,
      { type: "paragraph", text: left, styles: styles.slice(0, cut) },
      [b.blockId],
    ),
    block(
      rightBlockId,
      {
        type: "paragraph",
        text: text.slice(cursor),
        styles: styles.slice(cut - 1),
      },
      [b.blockId],
    ),
  );
  return update(d, s, blocks, {
    operation: "splitBlock",
    targetBlockId: b.blockId,
    offset: Array.from(left).length,
    leftBlockId,
    rightBlockId,
  });
}
export function merge(d: Draft, s: Section, i: number): Draft {
  const a = s.blocks[i],
    b = s.blocks[i + 1];
  if (a.type !== "paragraph" || b?.type !== "paragraph") return d;
  const blockId = key();
  const blocks = s.blocks.slice();
  blocks.splice(
    i,
    2,
    block(
      blockId,
      {
        type: "paragraph",
        text: source(a) + source(b),
        styles: [
          ...a.content.text
            .split("\n")
            .map((_, i) => a.content.styles?.[i] ?? defaultLine),
          ...(b.content.styles?.slice(1) ?? []),
        ],
      },
      [a.blockId, b.blockId],
    ),
  );
  return update(d, s, blocks, {
    operation: "mergeBlocks",
    firstBlockId: a.blockId,
    secondBlockId: b.blockId,
    blockId,
  });
}

export function withText(b: Block, text: string): NewContent {
  if (b.type === "image") return { type: b.type, ...b.content, caption: text };
  if (b.type === "resource") return { type: b.type, ...b.content, text };
  if (b.type === "paragraph") return { type: b.type, ...b.content, text };
  if (b.type === "note") return { type: b.type, ...b.content, text };
  if (b.type === "heading") return { type: b.type, ...b.content, text };
  return content(format(b), text);
}
export const roles = {
  definition: "Definición",
  example: "Ejemplo",
  question: "Pregunta",
  hypothesis: "Hipótesis",
  observation: "Observación",
  reference: "Referencia",
};
