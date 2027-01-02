import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { LibraryAction, ItemMode, LibraryEntry } from "./folders";

export type MenuPoint = {
  entry: LibraryEntry;
  x: number;
  y: number;
  anchor: HTMLElement;
};

const choices = [
  ["rename", "Renombrar", "F2"],
  ["move", "Mover a…", ""],
  ["delete", "Eliminar…", "Supr"],
] as const;

export function LibraryMenu({
  point,
  close,
  organize,
}: {
  point: MenuPoint;
  close: () => void;
  organize: (action: LibraryAction) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { entry, anchor } = point;
  useLayoutEffect(() => {
    const menu = ref.current!;
    menu.style.left =
      Math.max(6, Math.min(point.x, window.innerWidth - menu.offsetWidth - 6)) +
      "px";
    menu.style.top =
      Math.max(
        6,
        Math.min(point.y, window.innerHeight - menu.offsetHeight - 6),
      ) + "px";
    menu.querySelector("button")?.focus({ preventScroll: true });
    const outside = (e: Event) => {
      if (!menu.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("scroll", outside, true);
    document.addEventListener("focusin", outside, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("scroll", outside, true);
      document.removeEventListener("focusin", outside, true);
      window.removeEventListener("resize", close);
    };
  }, [point, close]);

  function finish(mode?: ItemMode) {
    close();
    anchor.focus({ preventScroll: true });
    if (mode) organize({ mode, entry });
  }
  return createPortal(
    <div
      ref={ref}
      role="menu"
      className="library-menu"
      aria-label={"Opciones de " + entry.title}
      onKeyDown={(e) => {
        const buttons = Array.from(e.currentTarget.querySelectorAll("button"));
        const i = buttons.indexOf(e.target as HTMLButtonElement);
        if (e.key === "Escape" || e.key === "Tab") finish();
        else if (e.key === "ArrowDown" || e.key === "ArrowUp")
          buttons[
            (i + (e.key === "ArrowUp" ? -1 : 1) + buttons.length) %
              buttons.length
          ].focus();
        else if (e.key === "Home") buttons[0].focus();
        else if (e.key === "End") buttons.at(-1)?.focus();
        else return;
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <small>{entry.title}</small>
      {choices.map(([mode, label, shortcut]) => (
        <button
          role="menuitem"
          tabIndex={-1}
          key={mode}
          type="button"
          data-action={mode}
          onClick={() => finish(mode)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            aria-hidden
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d={
                mode === "rename"
                  ? "m3 13 10-10 4 4L7 17l-5 1zM11 5l4 4"
                  : mode === "move"
                    ? "M2 16V4a1 1 0 0 1 1-1h5l2 2h7a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1ZM6 11h8m-3-3 3 3-3 3"
                    : "M3 5h14M8 5V2h4v3M5 5l1 12h8l1-12M8 8v6m4-6v6"
              }
            />
          </svg>
          {label}
          {shortcut && <kbd>{shortcut}</kbd>}
        </button>
      ))}
    </div>,
    document.body,
  );
}
