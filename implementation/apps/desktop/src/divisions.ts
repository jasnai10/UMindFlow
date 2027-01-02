import type {
  Change,
  DivisionLabel,
  DivisionSummary,
  PageLayout,
  Section,
  SourceFormat,
} from "./contracts.generated";
import { configure, pageLayout, type Draft } from "./editor.ts";

export type Tab = DivisionSummary;
type TabIndex = { baseTab?: DivisionLabel; divisions?: Tab[] };

// Guardamos solo los rótulos al dejar un cuaderno. Su contenido sigue en el borrador.
export function tabIndex(layout?: PageLayout): TabIndex {
  return {
    baseTab: layout?.baseTab,
    divisions: layout?.divisions?.map(({ id, title, color }) => ({
      id,
      title,
      color,
    })),
  };
}

export function hasTabs(layout: TabIndex) {
  return !!layout.baseTab || !!layout.divisions?.length;
}
export const palette = {
  blue: "Azul",
  teal: "Turquesa",
  ochre: "Mostaza",
  berry: "Frambuesa",
  violet: "Violeta",
  green: "Verde",
};
export function tabs(layout: TabIndex): Tab[] {
  return [
    { id: "", ...(layout.baseTab ?? { title: "General", color: "blue" }) },
    ...(layout.divisions ?? []),
  ];
}
export function tabLayout(all: PageLayout, id: string): PageLayout {
  if (id) return all.divisions?.find((d) => d.id === id)?.layout ?? all;
  const { divisions, baseTab, ...base } = all;
  return base;
}
export function inTab(s: Section, id: string) {
  return (s.divisionId ?? "") === id;
}
export function tabDraft(full: Draft, id: string, layout: PageLayout): Draft {
  return {
    sections: full.sections.filter((s) => inTab(s, id)),
    ops: full.ops,
    layout,
  };
}
// Las operaciones del editor se refieren exclusivamente al documento visible.
// Una sola revisión reúne todas las divisiones, también al deshacer o recuperar.
export function joinTab(
  full: Draft,
  all: PageLayout,
  visible: Draft,
  next: Draft,
  id: string,
): Draft {
  if (next === visible) return full;
  const edited = next.sections.map((s) =>
    id && !s.divisionId ? { ...s, divisionId: id } : s,
  );
  // Las altas de esta edición también pueden haber sido retiradas después de mover sus bloques.
  const prior = new Set(
    visible.ops.flatMap((op) =>
      op.operation === "createSection" ? [op.sectionId] : [],
    ),
  );
  const ops: Change[] = next.ops.map((op) =>
    op.operation === "createSection" &&
    id &&
    !prior.has(op.sectionId) &&
    !op.divisionId
      ? { ...op, divisionId: id }
      : op,
  );
  const sections = [...full.sections.filter((s) => !inTab(s, id)), ...edited];
  const combined = { ...full, sections, ops };
  const layout = next.layout;
  if (!layout || layout === visible.layout) return combined;
  if (!id)
    return configure(combined, {
      ...layout,
      divisions: all.divisions,
      baseTab: all.baseTab,
    });
  if (!all.divisions?.some((d) => d.id === id))
    throw Error("División inexistente.");
  return configure(combined, {
    ...all,
    divisions: all.divisions.map((d) => (d.id === id ? { ...d, layout } : d)),
  });
}

export function saveTab(
  full: Draft,
  all: PageLayout,
  tab: Omit<Tab, "id">,
  editId?: string,
  format: SourceFormat = all.format,
) {
  const divisions = all.divisions ?? [];
  const title = tab.title.trim(),
    color = tab.color;
  if (!title) throw Error("Escribe el nombre de la división.");
  const first =
    editId === undefined &&
    !divisions.length &&
    !all.baseTab &&
    !full.sections.length &&
    !all.entries?.length &&
    !all.printTitle &&
    !all.preamble &&
    !all.front;
  if (
    !first &&
    tabs(all).some(
      (t) =>
        t.id !== editId &&
        t.title.toLocaleLowerCase("es") === title.toLocaleLowerCase("es"),
    )
  )
    throw Error("Ya tienes una división con ese nombre.");
  const id = first ? "" : (editId ?? crypto.randomUUID());
  if (!id)
    return {
      id,
      draft: configure(full, { ...all, baseTab: { title, color } }),
    };
  if (editId === undefined && divisions.length >= 120)
    throw Error("Se alcanzó el límite de divisiones.");
  const updated =
    editId === undefined
      ? [...divisions, { id, title, color, layout: pageLayout(format) }]
      : divisions.map((d) => (d.id === editId ? { ...d, title, color } : d));
  return { id, draft: configure(full, { ...all, divisions: updated }) };
}
