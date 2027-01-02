import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import { Icon } from "./WorkspaceIcon";
import {
  levels,
  preferences,
  stepZoom,
  paperSize,
  type Leaf,
  type PaperPreferences,
} from "./paper";
import { observeSheets } from "./paperLayout";
import "./paper.css";
import type { PageLayout } from "./contracts.generated";
import { titleCSS } from "./titleStyle";
import { PaperScrollbar } from "./PaperScrollbar";
import { ZoomPicker } from "./MeasureControl";

function stored(key: string) {
  try {
    return preferences(localStorage.getItem(key));
  } catch {
    return preferences(null);
  }
}

function PaperControls({
  mirror,
  settings,
  percent,
  change,
}: {
  mirror: boolean;
  settings: PaperPreferences;
  percent: number;
  change: (partial: Partial<PaperPreferences>) => void;
}) {
  const host = document.getElementById(
    mirror ? "mirror-control-host" : "paper-control-host",
  );
  if (!host) return null;
  const paged = settings.view === "paged";
  return createPortal(
    <div
      className="paper-controls"
      role="group"
      aria-label="Vista y zoom del cuaderno"
    >
      {!mirror && (
        <>
          <label title="Vista de escritura. Para comprobar la composición usa PDF de Typst.">
            <Icon name={paged ? "sheet" : "list"} size={15} />
            <select
              id="paper-view"
              aria-label="Vista del cuaderno"
              value={settings.view}
              onChange={(e) =>
                change({
                  view: e.target.value === "paged" ? "paged" : "continuous",
                  zoom: settings.zoom === "page" ? "fit" : settings.zoom,
                })
              }
            >
              <option value="continuous">Continua</option>
              <option value="paged">Paginada</option>
            </select>
          </label>
          <i className="desk-rule" />
        </>
      )}
      <button
        id={mirror ? "mirror-zoom-out" : "paper-zoom-out"}
        aria-label={mirror ? "Alejar vista paginada" : "Alejar cuaderno"}
        title="Alejar"
        disabled={percent <= levels[0]}
        onMouseDown={(e) => {
          if (!document.activeElement?.matches(".measure-control input"))
            e.preventDefault();
        }}
        onClick={() => change({ zoom: stepZoom(percent, -1) })}
      >
        −
      </button>
      <ZoomPicker
        id={mirror ? "mirror-zoom" : "paper-zoom"}
        label={mirror ? "Zoom de la vista paginada" : "Zoom del cuaderno"}
        zoom={settings.zoom}
        percent={percent}
        paged={paged}
        onChange={(zoom) => change({ zoom })}
      />
      <button
        id={mirror ? "mirror-zoom-in" : "paper-zoom-in"}
        aria-label={mirror ? "Acercar vista paginada" : "Acercar cuaderno"}
        title="Acercar"
        disabled={percent >= levels.at(-1)!}
        onMouseDown={(e) => {
          if (!document.activeElement?.matches(".measure-control input"))
            e.preventDefault();
        }}
        onClick={() => change({ zoom: stepZoom(percent, 1) })}
      >
        +
      </button>
    </div>,
    host,
  );
}

export function PaperFrame({
  mirror = false,
  layout,
  documentKey,
  enabled,
  paired,
  children,
}: {
  mirror?: boolean;
  layout: PageLayout;
  documentKey: string;
  enabled: boolean;
  paired: boolean;
  children: ReactNode;
}) {
  const key = (mirror ? "umf.preview." : "umf.paper.") + documentKey;
  const [settings, setSettings] = useState<PaperPreferences>(() =>
    mirror ? { ...stored(key), view: "paged" } : stored(key),
  );
  const [available, setAvailable] = useState(0);
  const [canvas, setCanvas] = useState(0);
  const [room, setRoom] = useState(0);
  const stack = useRef<HTMLDivElement>(null);
  const [leaves, setLeaves] = useState<Leaf[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const flow = useRef<HTMLDivElement>(null);
  const { width, gap, padding, percent } = paperSize(
    available,
    settings,
    room,
    paired,
    undefined,
    canvas,
  );
  const paged = settings.view === "paged";
  const scale = percent / 100;
  // Una cabecera o un pie grandes necesitan sitio también en la hoja continua.
  const labelSize = Math.max(
    layout.header ? (layout.headerStyle?.size ?? 9) : 0,
    layout.footer || layout.front?.folios ? (layout.footerStyle?.size ?? 9) : 0,
  );
  const inset = Math.max(
    paged || paired ? padding : Math.min(padding, 48),
    2 * labelSize + 8,
  );
  const anchor = useRef<{ node: Element; top: number } | null>(null);
  function change(partial: Partial<PaperPreferences>) {
    const next = { ...settings, ...partial };
    const main = stage.current?.closest<HTMLElement>(".mirror-body,main");
    const top = mirror
      ? (main?.getBoundingClientRect().top ?? 0)
      : (main?.querySelector(".editor-tools")?.getBoundingClientRect().bottom ??
        0);
    if (main && main.scrollTop > 0) {
      const node = Array.from(
        flow.current?.querySelectorAll(
          ".sheet-title,.ProseMirror > p,.text,.edit-block:not(:has(.visual))",
        ) ?? [],
      ).find((n) => n.getBoundingClientRect().bottom > top);
      if (node)
        anchor.current = { node, top: node.getBoundingClientRect().top };
    }
    setSettings(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* La vista sigue disponible durante la sesión. */
    }
  }
  useLayoutEffect(() => {
    const el = stage.current;
    if (!enabled || !el) return;
    const main = el.closest<HTMLElement>(".mirror-body,main")!;
    const other = paired
      ? el
          .closest(".workspace")
          ?.querySelector<HTMLElement>(
            mirror ? "#paper-stage" : ".mirror-body .paper-stage",
          )
      : null;
    const resize = () => {
      const inset =
        parseFloat(getComputedStyle(el).getPropertyValue("--toggle-space")) ||
        0;
      setCanvas(el.parentElement!.clientWidth - inset);
      // Con el divisor centrado, el borde y la barra de desplazamiento del
      // visor pueden restar unos píxeles y redondear el ajuste a otro zoom.
      const equalPanes =
        other?.isConnected &&
        Math.abs(
          el.parentElement!.offsetWidth - other.parentElement!.offsetWidth,
        ) <= 2;
      setAvailable(
        equalPanes
          ? Math.min(el.clientWidth, other.clientWidth)
          : el.clientWidth,
      );
      setRoom(
        main.clientHeight -
          (main.querySelector(".editor-tools")?.clientHeight ?? 0) -
          1,
      );
    };
    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(el);
    observer.observe(el.parentElement!);
    if (other) observer.observe(other);
    observer.observe(main);
    return () => observer.disconnect();
  }, [enabled, paired, mirror]);
  useLayoutEffect(() => {
    if (!enabled || !paged || !flow.current || !available) return;
    return observeSheets(flow.current, width, inset, setLeaves);
  }, [enabled, paged, width, inset, available]);
  // El navegador escala el papel ya compuesto. El zoom no redistribuye letras
  // entre líneas, ni cambia la hoja a la que pertenece cada párrafo.
  useLayoutEffect(() => {
    const surface = stack.current;
    if (!surface || !enabled) return;
    const resize = () =>
      surface.parentElement?.style.setProperty(
        "--paper-height",
        surface.offsetHeight + "px",
      );
    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(surface);
    return () => observer.disconnect();
  }, [enabled]);
  useLayoutEffect(() => {
    const el = stage.current;
    const main = el?.closest<HTMLElement>(".mirror-body,main");
    if (!el || !main) return;
    if (stack.current)
      stack.current.parentElement?.style.setProperty(
        "--paper-height",
        stack.current.offsetHeight + "px",
      );
    const a = anchor.current;
    if (a?.node.isConnected)
      main.scrollTop += a.node.getBoundingClientRect().top - a.top;
    anchor.current = null;
    // Al abrir o redimensionar la división se empieza por el borde de lectura.
    el.scrollLeft = Math.min(
      el.scrollLeft,
      Math.max(0, el.scrollWidth - el.clientWidth),
    );
  }, [settings, available]);
  useLayoutEffect(() => {
    const root = stage.current;
    if (!enabled || !root) return;
    function wheel(event: WheelEvent) {
      if (!event.ctrlKey || !event.deltaY) return;
      event.preventDefault();
      change({ zoom: stepZoom(percent, event.deltaY < 0 ? 1 : -1) });
    }
    root.addEventListener("wheel", wheel, { passive: false });
    return () => root.removeEventListener("wheel", wheel);
  }, [enabled, settings, percent]);
  // Un clic sobre el papel en blanco permite continuar en el último párrafo.
  function writeOnPaper(e: MouseEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement;
    if (
      !target.matches(".paper-stack,.paper-flow,.writing-surface") ||
      !window.getSelection()?.isCollapsed
    )
      return;
    const editors = flow.current?.querySelectorAll<HTMLElement>(
      '.writing-surface .ProseMirror[contenteditable="true"]',
    );
    const last = editors?.[editors.length - 1];
    if (last && e.clientY >= last.getBoundingClientRect().top) {
      last.focus({ preventScroll: true });
      window.getSelection()?.collapse(last, last.childNodes.length);
    }
  }
  if (!enabled) return children;
  const bottom =
    paged && leaves.length
      ? leaves.at(-1)!.top + leaves.at(-1)!.height
      : undefined;
  const paperStyle = {
    "--page-width": width + "px",
    "--paper-inset": inset + "px",
    "--paper-pad": padding + "px",
    "--zoom": scale,
    "--paper-gap": gap + "px",
    "--page-bottom": bottom === undefined ? undefined : bottom + "px",
  } as CSSProperties;
  return (
    <>
      <div
        ref={stage}
        id={mirror ? "mirror-stage" : "paper-stage"}
        className="paper-stage"
        style={paperStyle}
      >
        <PaperControls
          mirror={mirror}
          settings={settings}
          percent={percent}
          change={change}
        />
        <div className="paper-document" data-view={settings.view}>
          <div
            className="paper-stack"
            ref={stack}
            onClick={mirror ? undefined : writeOnPaper}
          >
            {(paged ? leaves : [undefined]).map((page, i) => (
              <div aria-hidden key={i} className="paper-leaf" style={page}>
                {layout.header && (
                  <div
                    className="page-header"
                    style={titleCSS(layout.headerStyle)}
                  >
                    {layout.header}
                  </div>
                )}
                {layout.footer || (paged && layout.front?.folios) ? (
                  <div
                    className="page-footer"
                    style={{
                      ...titleCSS(layout.footerStyle),
                      textAlign:
                        layout.footerStyle?.align ??
                        (layout.front?.folios ? "center" : "left"),
                    }}
                  >
                    {layout.footer}
                    {paged &&
                      layout.front?.folios &&
                      "  " + (i + 1) + " de " + leaves.length}
                  </div>
                ) : (
                  paged && <span>{i + 1}</span>
                )}
              </div>
            ))}
            <div
              id={mirror ? "mirror-flow" : "paper-flow"}
              className="paper-flow"
              data-columns={layout.columns}
              style={{ "--page-columns": layout.columns } as CSSProperties}
              ref={flow}
            >
              {layout.printTitle && !layout.front?.cover && (
                <div
                  className="printed-title"
                  style={titleCSS(layout.printTitleStyle)}
                >
                  {layout.printTitle}
                </div>
              )}
              {children}
            </div>
          </div>
        </div>
      </div>
      <PaperScrollbar stage={stage} preview={mirror} />
    </>
  );
}
