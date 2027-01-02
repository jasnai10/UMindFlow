import {
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import { destinationError, type LibraryEntry } from "./folders";
import type { LibraryFolder } from "./contracts.generated";

// El arrastre es interno. Mantener el puntero dentro de la ventana evita
// que la vista web interprete los apuntes como archivos del escritorio.
export function useLibraryDrag(
  view: RefObject<HTMLElement | null>,
  folders: LibraryFolder[],
  move: (entry: LibraryEntry, parentId: string | null) => void,
  disabled: boolean,
  setDragging: (active: boolean) => void,
) {
  const cancel = useRef<() => void>(() => {});
  useEffect(() => {
    if (disabled) cancel.current();
    return () => cancel.current();
  }, [disabled, folders]);

  return (e: ReactPointerEvent<HTMLElement>, entry: LibraryEntry) => {
    if (
      disabled ||
      e.button !== 0 ||
      !e.isPrimary ||
      e.pointerType === "touch" ||
      !view.current
    )
      return;
    cancel.current();
    const nav = view.current;
    const panel = nav.closest(".library-panel")!;
    const handle = e.currentTarget;
    const { clientX: startX, clientY: startY, pointerId } = e;
    let x = startX,
      y = startY;
    let ghost: HTMLDivElement | undefined;
    let target: HTMLElement | null = null;
    let destination: string | null | undefined;
    let dwell: number | undefined;
    let scroll: number | undefined;
    function hit() {
      if (!ghost) return;
      const el = document.elementFromPoint(x, y);
      const row = el?.closest<HTMLElement>("[data-drop]");
      const next = row && panel.contains(row) ? row : null;
      if (next === target && ghost.textContent) return;
      target?.removeAttribute("data-hover");
      clearTimeout(dwell);
      target = next;
      destination = undefined;
      let message = "Suelta sobre una carpeta o en el primer nivel";
      if (next) {
        const id = next.dataset.drop || null;
        const error = destinationError(entry, id, folders);
        const folder = folders.find((f) => f.folderId === id);
        next.dataset.hover = error ? "no" : "yes";
        if (error) message = error;
        else {
          destination = id;
          message = folder
            ? "Mover a " + folder.title
            : "Mover al primer nivel";
          const details = next.closest("details");
          if (id && details && !details.open)
            dwell = window.setTimeout(() => {
              details.open = true;
            }, 550);
        }
      }
      ghost.dataset.valid = String(destination !== undefined);
      ghost.textContent = message;
    }
    function position() {
      if (!ghost) return;
      ghost.style.left =
        Math.max(
          6,
          Math.min(x + 14, window.innerWidth - ghost.offsetWidth - 8),
        ) + "px";
      ghost.style.top =
        (y + ghost.offsetHeight + 25 < window.innerHeight
          ? y + 16
          : y - ghost.offsetHeight - 12) + "px";
    }
    function track(ev: PointerEvent) {
      if (ev.pointerId !== pointerId) return;
      x = ev.clientX;
      y = ev.clientY;
      if (!ghost) {
        if (Math.hypot(x - startX, y - startY) < 6) return;
        if (!nav.isConnected) return stop();
        try {
          nav.setPointerCapture(pointerId);
        } catch {
          /* El puntero ya salió de la ventana. */
        }
        handle.dataset.moving = "true";
        panel.classList.add("library-dragging");
        setDragging(true);
        ghost = document.createElement("div");
        ghost.className = "library-ghost";
        ghost.setAttribute("aria-hidden", "true");
        document.body.appendChild(ghost);
        scroll = window.setInterval(() => {
          const r = nav.getBoundingClientRect();
          if (x < r.left || x > r.right || y < r.top || y > r.bottom) return;
          const step = y < r.top + 12 ? -9 : y > r.bottom - 12 ? 9 : 0;
          if (!step) return;
          nav.scrollTop += step;
          hit();
          position();
        }, 32);
      }
      ev.preventDefault();
      hit();
      position();
    }
    function stop() {
      document.removeEventListener("pointermove", track, true);
      document.removeEventListener("pointerup", finish, true);
      document.removeEventListener("pointercancel", stop, true);
      window.removeEventListener("blur", stop);
      document.removeEventListener("keydown", escape, true);
      clearInterval(scroll);
      clearTimeout(dwell);
      target?.removeAttribute("data-hover");
      handle.removeAttribute("data-moving");
      panel.classList.remove("library-dragging");
      if (ghost) {
        ghost.remove();
        setDragging(false);
      }
      if (nav.hasPointerCapture(pointerId))
        nav.releasePointerCapture(pointerId);
      cancel.current = () => {};
    }
    function escape(ev: KeyboardEvent) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        stop();
      }
    }
    function finish(ev: PointerEvent) {
      if (ev.pointerId !== pointerId) return;
      if (ghost) {
        x = ev.clientX;
        y = ev.clientY;
        hit();
        // WebKit puede emitir un clic al soltar sobre un botón del árbol.
        const suppress = (event: MouseEvent) => {
          event.preventDefault();
          event.stopPropagation();
        };
        document.addEventListener("click", suppress, true);
        window.setTimeout(
          () => document.removeEventListener("click", suppress, true),
          0,
        );
      }
      stop();
      if (destination !== undefined) move(entry, destination);
    }
    cancel.current = stop;
    document.addEventListener("pointermove", track, true);
    document.addEventListener("pointerup", finish, true);
    document.addEventListener("pointercancel", stop, true);
    window.addEventListener("blur", stop);
    document.addEventListener("keydown", escape, true);
  };
}
