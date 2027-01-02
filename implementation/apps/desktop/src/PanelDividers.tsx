import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  deskSizes,
  dragWidth,
  proofSize,
  savedWidth,
  type Pane,
  type Span,
} from "./panelSizes";
import "./panelDividers.css";

function useContainer() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current!;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, width };
}

function useWidth(pane: Pane) {
  const key = "umf.pane." + pane;
  const [value, setValue] = useState(() => {
    try {
      return savedWidth(localStorage.getItem(key));
    } catch {
      return undefined;
    }
  });
  function update(size?: number, commit = true) {
    setValue(size);
    if (!commit) return;
    try {
      if (size === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, String(size));
    } catch {
      /* El ajuste sigue activo hasta cerrar la ventana. */
    }
  }
  return [value, update] as const;
}

const labels = {
  library: "Ancho de la biblioteca",
  side: "Ancho del panel lateral",
  pages: "Ancho de la vista paginada",
  source: "Ancho de la vista previa",
};

function Divider({
  pane,
  span,
  update,
}: {
  pane: Pane;
  span: Span;
  update: (size?: number, commit?: boolean) => void;
}) {
  const drag = useRef<{ id: number; x: number; span: Span; last?: number }>(
    null,
  );
  function finish() {
    const last = drag.current?.last;
    drag.current = null;
    if (last !== undefined) update(last);
  }
  return (
    <div
      role="separator"
      data-resize={pane}
      tabIndex={0}
      aria-label={labels[pane]}
      aria-orientation="vertical"
      aria-valuemin={span.min}
      aria-valuemax={span.max}
      aria-valuenow={span.value}
      aria-valuetext={span.value + " píxeles"}
      title={
        labels[pane] +
        " · Arrastra o usa las flechas · Doble clic para restablecer"
      }
      onPointerDown={(e) => {
        if (e.button !== 0 || drag.current) return;
        e.preventDefault();
        if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { id: e.pointerId, x: e.clientX, span };
      }}
      onPointerMove={(e) => {
        const start = drag.current;
        if (!start || start.id !== e.pointerId) return;
        start.last = dragWidth(start.span, pane, e.clientX - start.x);
        update(start.last, false);
      }}
      onPointerUp={finish}
      onPointerCancel={finish}
      onLostPointerCapture={finish}
      onDoubleClick={() => update()}
      onKeyDown={(e) => {
        switch (e.key) {
          case "ArrowLeft":
          case "ArrowRight":
            update(
              dragWidth(
                span,
                pane,
                (e.key === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 1 : 16),
              ),
            );
            break;
          case "Home":
            update(span.min);
            break;
          case "End":
            update(span.max);
            break;
          case "Enter":
            update();
            break;
          default:
            return;
        }
        e.preventDefault();
      }}
    />
  );
}

type LayoutProps = { className: string; children: ReactNode };

export function DeskPanes({
  library,
  side,
  pages,
  className,
  children,
}: LayoutProps & {
  library: boolean;
  side: boolean;
  pages: boolean;
}) {
  const { ref, width } = useContainer();
  const [left, changeLeft] = useWidth("library");
  const [right, changeRight] = useWidth("side");
  const sizes = deskSizes(width, library, side, pages, left, right);
  return (
    <div
      className={
        "shell desk" +
        (!library ? " library-hidden" : "") +
        (side ? " has-side" : "") +
        className
      }
      ref={ref}
      style={
        width
          ? ({
              "--library": sizes.library.value + "px",
              "--side-width": sizes.side.value + "px",
            } as CSSProperties)
          : undefined
      }
    >
      {children}
      {sizes.library.value > 0 && (
        <Divider pane="library" span={sizes.library} update={changeLeft} />
      )}
      {sizes.side.value > 0 && (
        <Divider pane="side" span={sizes.side} update={changeRight} />
      )}
    </div>
  );
}

export function PreviewPanes({
  pane,
  visible,
  className,
  children,
}: LayoutProps & {
  pane: "pages" | "source";
  visible: boolean;
}) {
  const { ref, width } = useContainer();
  const [ratio, change] = useWidth(pane);
  const span = visible && proofSize(width, pane, ratio);
  return (
    <div
      ref={ref}
      className={className}
      style={
        span
          ? ({ "--proof-width": span.value + "px" } as CSSProperties)
          : undefined
      }
    >
      {children}
      {span && (
        <Divider
          pane={pane}
          span={span}
          update={(size, commit) =>
            change(size === undefined ? undefined : size / width, commit)
          }
        />
      )}
    </div>
  );
}
