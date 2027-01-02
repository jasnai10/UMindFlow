import type { EditorView } from "prosemirror-view";
import type { LineStyle } from "./contracts.generated";
import { replace, type Draft } from "./editor.ts";
import { defaultLine, isDefault } from "./formatting.ts";
import { logicalLines } from "./inline.ts";
import { visualBlock } from "./project.ts";

type PageText = { sectionId: string; index: number; lines: number[] };
type Columns = LineStyle["columns"];

// Tomar los párrafos antes de modificar el ancho. Al cambiar la paginación
// el formato sigue al contenido, incluso al moverlo a otra hoja o sección.
export function setPageText(
  draft: Draft,
  blocks: PageText[],
  columns: Columns,
) {
  let next = draft;
  for (const { sectionId, index, lines } of blocks) {
    const section = next.sections.find((s) => s.sectionId === sectionId);
    if (!section || index < 0 || index > section.blocks.length) continue;
    const original = section.blocks[index];
    const block = original && visualBlock(original);
    if (block && block.type !== "paragraph") continue;
    const text = block?.content.text ?? "";
    const selected = new Set(lines);
    let changed = false;
    const styles = logicalLines(text).map((_, i) => {
      const current = block?.content.styles?.[i] ?? defaultLine;
      if (!selected.has(i) || current.columns === columns) return current;
      changed = true;
      const { columns: _previous, ...rest } = current;
      return columns === undefined ? rest : { ...rest, columns };
    });
    if (changed) {
      next = replace(next, section, index, {
        type: "paragraph",
        text,
        ...(styles.every(isDefault) ? {} : { styles }),
      });
    }
  }
  return next;
}

// El cursor del editor también identifica la línea equivalente del visor.
function cursorLine(flow: HTMLElement, view?: EditorView | null) {
  if (!view || view.isDestroyed || !view.dom.isConnected) return;
  const index = view.state.selection.$from.index(0);
  const node = view.dom.children[index];
  if (!node) return;
  if (flow.contains(node)) return node;
  const lines = document.querySelectorAll("#paper-flow .ProseMirror > p");
  const i = Array.from(lines).indexOf(node);
  return flow.querySelectorAll(".ProseMirror > p")[i];
}

function activePage(flow: HTMLElement, cursor?: Element) {
  const container = flow.closest(".mirror-body,main")!;
  const rect = container.getBoundingClientRect();
  const top =
    container.querySelector(".editor-tools")?.getBoundingClientRect().bottom ??
    rect.top;
  const y = cursor?.getBoundingClientRect().top;
  let visible = 0;
  let active: DOMRect | undefined;
  for (const page of flow.parentElement!.querySelectorAll(".paper-leaf")) {
    const paper = page.getBoundingClientRect();
    const from = Math.max(paper.top, top);
    const to = Math.min(paper.bottom, rect.bottom);
    if (y !== undefined && y >= from && y < to) return paper;
    if (to - from > visible) {
      visible = to - from;
      active = paper;
    }
  }
  return active;
}

export function pageColumns(
  draft: Draft,
  columns: Columns,
  view?: EditorView | null,
) {
  const flow = document.querySelector<HTMLElement>(
    '.paper-document[data-view="paged"] :is(#paper-flow, #mirror-flow)',
  );
  const cursor = flow ? cursorLine(flow, view) : undefined;
  const page = flow && activePage(flow, cursor);
  if (!flow || !page)
    throw Error("Activa la vista paginada para elegir una hoja.");
  const blocks: PageText[] = [];
  for (const block of flow.querySelectorAll<HTMLElement>(
    "[data-block-index]",
  )) {
    const sectionId = block.closest<HTMLElement>(".sheet")?.dataset.id;
    const index = Number(block.dataset.blockIndex);
    if (!sectionId) continue;
    const lines: number[] = [];
    block.querySelectorAll(".ProseMirror > p").forEach((line, i) => {
      const rect = line.getBoundingClientRect();
      if (rect.height && rect.top >= page.top && rect.top < page.bottom)
        lines.push(i);
    });
    // Un espacio de continuación sin editar solo se materializa al elegirlo.
    if (
      !lines.length ||
      (!block.querySelector("[data-content]") &&
        !block.contains(cursor ?? null))
    )
      continue;
    blocks.push({ sectionId, index, lines });
  }
  if (!blocks.length)
    throw Error(
      "Coloca el cursor en un párrafo de la página que quieres organizar.",
    );
  return setPageText(draft, blocks, columns);
}
