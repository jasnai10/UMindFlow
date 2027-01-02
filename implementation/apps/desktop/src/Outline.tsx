import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Section } from "./contracts.generated";
import {
  documentOutline,
  entryAt,
  visibleEntries,
  type DocumentEntry,
} from "./documentOutline";

function destination(row: DocumentEntry) {
  const section = document.getElementById("section-" + row.sectionId);
  return row.blockIndex === undefined
    ? section
    : section?.querySelector<HTMLElement>(
        '[data-block-index="' + row.blockIndex + '"]',
      );
}

export function Outline({
  sections,
  rows: suppliedRows,
  wide = false,
  onNavigate,
  onNavigateHeading,
}: {
  sections: Section[];
  rows?: DocumentEntry[];
  wide?: boolean;
  onNavigate: (id: string) => void;
  onNavigateHeading?: (sectionId: string, blockIndex: number) => void;
}) {
  const rows = useMemo(
    () => suppliedRows ?? documentOutline(sections),
    [sections, suppliedRows],
  );
  const [folded, setFolded] = useState(new Set<string>());
  const [selected, setSelected] = useState("");
  const { visible, parents, active } = visibleEntries(rows, folded, selected);

  useEffect(() => {
    const main = document.querySelector("main");
    if (wide || !main) return;
    let frame = 0;
    function focus(target: Element | null) {
      const section = target?.closest<HTMLElement>(".sheet[data-id]");
      if (!section) return false;
      const block = target?.closest<HTMLElement>("[data-block-index]");
      const row = entryAt(
        rows,
        section.dataset.id!,
        Number(block?.dataset.blockIndex ?? -1),
      );
      setSelected(row?.id ?? "");
      return true;
    }
    function onFocus(event: FocusEvent) {
      cancelAnimationFrame(frame);
      focus(event.target as Element);
    }
    // La posición de cada destino se lee de la superficie actual, también al
    // cambiar de escala. La búsqueda binaria evita medir todos los bloques.
    const sync = () => {
      const tools = main.querySelector(".editor-tools");
      if (!tools || !rows.length) return;
      const top = tools.getBoundingClientRect().bottom;
      const element = document.activeElement;
      if (
        element instanceof HTMLElement &&
        element.matches(".sheet[data-id], [data-block-index]") &&
        element.getBoundingClientRect().top >= top &&
        element.getBoundingClientRect().top <
          main.getBoundingClientRect().bottom &&
        focus(element)
      )
        return;
      let low = 0,
        high = rows.length;
      while (low < high) {
        const mid = Math.floor((low + high) / 2);
        const node = destination(rows[mid]);
        if (!node) return;
        if (node.getBoundingClientRect().top <= top + 66) low = mid + 1;
        else high = mid;
      }
      setSelected(low ? rows[low - 1].id : "");
    };
    function scroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    }
    main.addEventListener("focusin", onFocus);
    main.addEventListener("scroll", scroll);
    window.addEventListener("resize", scroll);
    if (!focus(document.activeElement)) scroll();
    return () => {
      cancelAnimationFrame(frame);
      main.removeEventListener("focusin", onFocus);
      main.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, [wide, rows]);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const index = list.current;
    if (wide || !index || !active) return;
    // Limitar el desplazamiento al árbol, sin mover el documento ni la biblioteca.
    function reveal() {
      const row = index?.querySelector(".branch.selected");
      if (!index || !row || index.scrollHeight <= index.clientHeight) return;
      const bounds = index.getBoundingClientRect();
      const item = row.getBoundingClientRect();
      if (item.top < bounds.top) index.scrollTop += item.top - bounds.top;
      else if (item.bottom > bounds.bottom)
        index.scrollTop += item.bottom - bounds.bottom;
    }
    const observer = new ResizeObserver(reveal);
    observer.observe(index);
    return () => observer.disconnect();
  }, [active, wide, folded]);

  function toggle(id: string) {
    const next = new Set(folded);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setFolded(next);
  }
  if (!rows.length) return null;
  return (
    <div
      ref={list}
      className={"outline document-outline" + (wide ? " full" : "")}
      role="navigation"
      aria-label="Estructura del documento"
    >
      {visible.map(({ id, title, depth, number, sectionId, blockIndex }) => {
        const closed = folded.has(id);
        return (
          <div
            key={id}
            className={"branch" + (id === active ? " selected" : "")}
            data-level={depth}
            style={
              {
                "--ancestors": Math.min(depth - 1, wide ? 12 : 5),
              } as CSSProperties
            }
          >
            {parents.has(id) ? (
              <button
                type="button"
                className="fold"
                aria-expanded={!closed}
                aria-label={(closed ? "Desplegar " : "Contraer ") + title}
                onClick={() => toggle(id)}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden
                >
                  <path d={closed ? "M4 2l4 4-4 4" : "M2 4l4 4 4-4"} />
                </svg>
              </button>
            ) : (
              <span className="leaf" />
            )}
            <button
              type="button"
              className="jump"
              title={title}
              aria-current={id === active ? "location" : undefined}
              onClick={() => {
                setSelected(id);
                if (blockIndex !== undefined && onNavigateHeading)
                  onNavigateHeading(sectionId, blockIndex);
                else onNavigate(sectionId);
              }}
            >
              {number && <small>{number}</small>}
              <span>{title}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
