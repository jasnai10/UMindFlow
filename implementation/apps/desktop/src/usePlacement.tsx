import {
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import type { Draft } from "./editor";
import {
  canPlace,
  indicator,
  type DropSpot,
  type Placement,
} from "./placement";
import type { Kind } from "./Templates";

export type Piece =
  | Placement
  | { kind: "page"; field: "header" | "footer" }
  | { kind: "front"; form: Kind };
export type StartDrag = (
  event: ReactPointerEvent | PointerEvent,
  item: Piece,
  label: string,
  hold?: boolean,
) => void;
type Target = { spot: DropSpot; x: number; y: number; width: number };
type Feedback = { label: string; x: number; y: number; target?: Target };

export function Grip({ disabled }: { disabled: boolean }) {
  return (
    <button
      type="button"
      className="block-grip"
      disabled={disabled}
      tabIndex={-1}
      title="Arrastra para mover. También puedes usar las flechas."
      aria-label="Arrastrar para mover"
    >
      <svg
        width="14"
        height="16"
        viewBox="0 0 14 16"
        fill="currentColor"
        aria-hidden
      >
        {[3, 8, 13].map((y) => (
          <g key={y}>
            <circle cx="4" cy={y} r="1.45" />
            <circle cx="10" cy={y} r="1.45" />
          </g>
        ))}
      </svg>
    </button>
  );
}

// Se calcula en coordenadas de pantalla para respetar el zoom y los saltos de hoja.
function destination(
  draft: Draft,
  item: Piece,
  x: number,
  y: number,
): Target | undefined {
  const stack = document
    .elementFromPoint(x, y)
    ?.closest("#paper-stage .paper-stack");
  if (!stack) return;
  const flow = stack.querySelector("#paper-flow");
  if (!flow) return;
  const candidates = flow.querySelectorAll<HTMLElement>(
    ".sheet > .sheet-title, .sheet > [data-block-index]",
  );
  let distance = Infinity,
    result: Target | undefined;
  for (const node of candidates) {
    const rect = node.getBoundingClientRect();
    if (!rect.height || rect.top - y > distance || y - rect.bottom > distance)
      continue;
    const sectionId = node.closest<HTMLElement>(".sheet")!.dataset.id!;
    const index = Number(node.dataset.blockIndex ?? -1);
    const lines = node.querySelectorAll<HTMLElement>(".ProseMirror > p");
    function check(rect: DOMRect, line?: number) {
      const edge = y < rect.top + rect.height / 2 ? "before" : "after";
      const boundary = edge === "before" ? rect.top : rect.bottom;
      const delta = Math.abs(boundary - y);
      if (delta >= distance) return;
      const spot: DropSpot = { sectionId, index, edge, line };
      result = { spot, x: rect.left, y: boundary, width: rect.width };
      distance = delta;
    }
    if (lines.length > 1 && item.kind !== "section")
      lines.forEach((p, i) => check(p.getBoundingClientRect(), i));
    else check(rect);
  }
  if (!result) return;
  if (item.kind === "page" || item.kind === "front") {
    const page = Array.from(stack.querySelectorAll(".paper-leaf"))
      .map((el) => el.getBoundingClientRect())
      .find((r) => r.top <= y && y <= r.bottom);
    if (page)
      result.y =
        item.kind === "page" && item.field === "footer"
          ? page.bottom - 8
          : page.top + 8;
    return result;
  }
  if (!draft.sections.length)
    result.spot = { sectionId: "", index: 0, edge: "before" };
  if (!canPlace(draft, item, result.spot)) return;
  const anchor = indicator(draft, item, result.spot);
  const ref = Array.from(candidates).find(
    (el) =>
      el.closest<HTMLElement>(".sheet")?.dataset.id === anchor.sectionId &&
      Number(el.dataset.blockIndex ?? -1) === anchor.index,
  );
  if (ref) {
    const paragraph =
      anchor.line === undefined
        ? null
        : ref.querySelectorAll(".ProseMirror > p")[anchor.line];
    const r = (paragraph ?? ref).getBoundingClientRect();
    result.y = anchor.edge === "before" ? r.top : r.bottom;
  }
  return result;
}

export function usePlacement(
  draft: Draft,
  enabled: boolean,
  drop: (item: Piece, spot: DropSpot) => void,
) {
  const cancel = useRef<() => void>(undefined);
  const [feedback, show] = useState<Feedback>();
  useLayoutEffect(() => () => cancel.current?.(), [draft, enabled]);
  const start: StartDrag = (event, item, label, hold = false) => {
    if (
      !enabled ||
      event.button !== 0 ||
      (event.isPrimary === false && event.pointerType === "touch")
    )
      return;
    cancel.current?.();
    const { pointerId, clientX, clientY } = event;
    let x = clientX,
      y = clientY,
      dragging = false,
      frame = 0;
    const capture = event.target as Element;
    const main = document.querySelector("main");
    const begin = () => {
      if (!capture.isConnected) return finish();
      dragging = true;
      if (capture.hasPointerCapture?.(pointerId) === false && event.isTrusted)
        try {
          capture.setPointerCapture(pointerId);
        } catch {
          return finish();
        }
      document.body.classList.add("placing-block");
      draw();
    };
    function draw() {
      const target = destination(draft, item, x, y);
      show({ label, x, y, target });
      const viewport = main?.getBoundingClientRect();
      if (!main || !viewport || x < viewport.left || x > viewport.right) return;
      const top =
        document.querySelector(".editor-tools")?.getBoundingClientRect()
          .bottom ?? viewport.top;
      const step = y < top + 35 ? -12 : y > viewport.bottom - 40 ? 12 : 0;
      if (step && !frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          const before = main.scrollTop;
          main.scrollTop += step;
          if (main.scrollTop !== before) draw();
        });
      }
    }
    const timer = hold ? window.setTimeout(begin, 420) : undefined;
    function move(e: PointerEvent) {
      if (e.pointerId !== pointerId) return;
      x = e.clientX;
      y = e.clientY;
      if (!dragging) {
        if (Math.hypot(x - clientX, y - clientY) < 5) return;
        // El gesto rápido en el texto sigue siendo selección normal.
        if (hold) return finish();
        begin();
      } else draw();
      e.preventDefault();
    }
    function suppress(e: MouseEvent) {
      e.stopImmediatePropagation();
      e.preventDefault();
    }
    function finish() {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", finish);
      window.removeEventListener("keydown", escape, true);
      window.removeEventListener("blur", finish);
      if (dragging) {
        if (capture.hasPointerCapture?.(pointerId))
          capture.releasePointerCapture(pointerId);
        document.body.classList.remove("placing-block");
        show(undefined);
        window.addEventListener("click", suppress, true);
        window.setTimeout(
          () => window.removeEventListener("click", suppress, true),
          0,
        );
      }
      cancel.current = undefined;
    }
    function up(e: PointerEvent) {
      if (e.pointerId !== pointerId) return;
      const target = dragging && destination(draft, item, e.clientX, e.clientY);
      finish();
      if (target) drop(item, target.spot);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") finish();
    }
    cancel.current = finish;
    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", up, true);
    window.addEventListener("pointercancel", finish);
    window.addEventListener("keydown", escape, true);
    window.addEventListener("blur", finish);
  };
  function handle(e: PointerEvent) {
    const node = e.target as Element;
    const grip = node.closest(".block-grip");
    if (
      !node.closest("#paper-flow") ||
      (!grip && node.closest("button,select,a,input,dialog,.item-actions"))
    )
      return;
    const block = node.closest<HTMLElement>("[data-block-id]")?.dataset.blockId;
    const section = node
      .closest<HTMLElement>(".sheet-title")
      ?.closest<HTMLElement>(".sheet")?.dataset.id;
    if (grip) e.preventDefault();
    if (block) {
      const paragraph = !grip && node.closest(".ProseMirror > p");
      const lines = paragraph && paragraph.parentElement?.children;
      const line =
        lines && lines.length > 1
          ? Array.from(lines).indexOf(paragraph as Element)
          : undefined;
      start(
        e,
        { kind: "block", blockId: block, line },
        line === undefined ? "Mover bloque" : "Mover párrafo",
        !grip,
      );
    } else if (section)
      start(e, { kind: "section", sectionId: section }, "Mover sección", !grip);
  }
  const target = feedback?.target;
  const marker =
    feedback &&
    createPortal(
      <>
        {target && (
          <div
            className="placement-line"
            style={{ top: target.y, left: target.x, width: target.width }}
          />
        )}
        <div
          className="placement-hint"
          data-allowed={!!target}
          style={{
            top: Math.min(innerHeight - 42, feedback.y + 14),
            left: Math.max(4, Math.min(innerWidth - 215, feedback.x + 14)),
          }}
        >
          {feedback.label}
        </div>
      </>,
      document.body,
    );
  return { start, handle, marker };
}
