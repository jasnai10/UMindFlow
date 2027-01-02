import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import "./paperScrollbar.css";

// El desplazamiento horizontal pertenece al papel y el vertical a <main>.
// El tirador refleja el desplazamiento nativo, también al mover el cursor o
// usar el panel táctil, sin esperar a llegar al final del documento.
export function PaperScrollbar({
  stage,
  preview = false,
}: {
  stage: RefObject<HTMLDivElement | null>;
  preview?: boolean;
}) {
  const uid = useId();
  const target = preview ? "source-paper-" + uid : "paper-stage";
  const [metrics, setMetrics] = useState({ viewport: 0, width: 0, left: 0 });
  const drag = useRef({ x: 0, left: 0 });
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (preview) el.id = target;
    const sync = () => {
      const viewport = el.clientWidth;
      const width = el.scrollWidth;
      const left = Math.max(0, Math.min(width - viewport, el.scrollLeft));
      setMetrics((prev) =>
        prev.viewport === viewport && prev.width === width && prev.left === left
          ? prev
          : { viewport, width, left },
      );
    };
    const resize = new ResizeObserver(sync);
    resize.observe(el);
    const paper = el.firstElementChild;
    if (paper) resize.observe(paper);
    el.addEventListener("scroll", sync);
    sync();
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", sync);
      if (preview) el.removeAttribute("id");
    };
  }, [stage, preview, target]);
  const { viewport, width, left } = metrics;
  const max = width - viewport;
  if (!viewport || max <= 0) return null;
  return (
    <div
      id={preview ? undefined : "paper-scrollbar"}
      className="paper-scrollbar"
      tabIndex={0}
      role="scrollbar"
      aria-controls={target}
      aria-orientation="horizontal"
      aria-label={
        preview
          ? "Desplazar la vista paginada horizontalmente"
          : "Desplazar el cuaderno horizontalmente"
      }
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.round(left)}
      aria-valuetext={Math.round((left * 100) / max) + " %"}
      onKeyDown={(event) => {
        const el = stage.current;
        if (!el) return;
        const step: Record<string, number> = {
          Home: 0,
          End: max,
          ArrowLeft: el.scrollLeft - 40,
          ArrowRight: el.scrollLeft + 40,
          PageUp: el.scrollLeft - viewport * 0.9,
          PageDown: el.scrollLeft + viewport * 0.9,
        };
        if (!Object.hasOwn(step, event.key)) return;
        event.preventDefault();
        el.scrollLeft = step[event.key];
      }}
      onPointerDown={(event) => {
        const el = stage.current;
        if (!el || !event.isPrimary || event.button !== 0) return;
        // Mantener el foco y la selección en el editor durante el arrastre.
        event.preventDefault();
        const bar = event.currentTarget;
        bar.setPointerCapture(event.pointerId);
        if (event.target === bar) {
          const track = bar.getBoundingClientRect();
          const fraction = (event.clientX - track.left) / track.width;
          el.scrollLeft = fraction * width - viewport / 2;
        }
        drag.current = { x: event.clientX, left: el.scrollLeft };
      }}
      onPointerMove={(event) => {
        const el = stage.current;
        const bar = event.currentTarget;
        if (!el || !bar.hasPointerCapture(event.pointerId)) return;
        const offset = (event.clientX - drag.current.x) / bar.clientWidth;
        el.scrollLeft = drag.current.left + offset * width;
      }}
    >
      <div
        className="paper-scroll-thumb"
        style={{
          width: (100 * viewport) / width + "%",
          left: (100 * left) / width + "%",
        }}
      />
    </div>
  );
}
