import {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { invoke } from "@tauri-apps/api/core";
import type { PageLayout, ProjectEntry } from "./contracts.generated";
import { configure, type Draft } from "./editor";
import {
  project,
  editMain,
  extensions,
  formats,
  latexStructure,
  type Files,
} from "./project";
import { editEntry, directive, include } from "./files";
import { Figure } from "./Figure";
import { ReadBlock } from "./NotebookEditor";
import { MathText } from "./MathText";
import { Icon } from "./WorkspaceIcon";
import { levels, paperSize, stepZoom, type PaperPreferences } from "./paper";
import { ZoomPicker } from "./MeasureControl";
import { PaperScrollbar } from "./PaperScrollbar";
import "./sourceView.css";
import { PreviewPanes } from "./PanelDividers";

const CodeEditor = lazy(() => import("./CodeEditor"));
const MarkdownReading = lazy(() => import("./MarkdownReading"));
type Props = {
  suspendProof?: boolean;
  notebookId: string;
  title: string;
  draft: Draft;
  layout: PageLayout;
  busy: boolean;
  active: string;
  select: (id: string) => void;
  change: (d: Draft) => void;
};
type Compiled = { token: string; pages: number; files: Files };

// Las barras del escritorio se montan en la misma actualización que el editor.
// En la vista aislada los controles permanecen junto al archivo activo.
function SourceSlot({ id, children }: { id: string; children: ReactNode }) {
  const [target, mount] = useState<HTMLElement | null>(null);
  useLayoutEffect(() => {
    mount(document.getElementById(id));
  }, [id]);
  return target ? createPortal(children, target) : children;
}
function Disclosure({
  name,
  label,
  children,
}: {
  name: string;
  label: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [expanded, opened] = useState(false);
  useEffect(() => {
    if (!expanded) return;
    function outside(event: Event) {
      const el = ref.current;
      if (el && !el.contains(event.target as Node)) el.open = false;
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [expanded]);
  return (
    <details
      ref={ref}
      className={"source-over " + name}
      onToggle={(e) => opened(e.currentTarget.open)}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.currentTarget.open = false;
          e.currentTarget.querySelector("summary")?.focus();
          e.stopPropagation();
        }
      }}
    >
      <summary>{label}</summary>
      <div className="source-popover">{children}</div>
    </details>
  );
}
export function ClosePreview({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      className="close-preview"
      aria-label="Cerrar vista en paralelo"
      title="Cerrar vista en paralelo"
      onClick={onClose}
    >
      <Icon name="close" size={18} />
    </button>
  );
}
export function Pages({
  onClose,
  files,
  notebookId,
  paired = false,
  selector,
}: {
  files: Files;
  notebookId: string;
  onClose?: () => void;
  paired?: boolean;
  selector?: ReactNode;
}) {
  const [proof, setProof] = useState<Compiled>(),
    [page, go] = useState(1),
    [image, show] = useState(""),
    [error, fail] = useState(""),
    [status, tell] = useState("");
  const [rendered, mark] = useState<{ token: string; page: number }>(),
    [zoom, enlarge] = useState<PaperPreferences["zoom"]>(
      paired ? "fit" : "page",
    ),
    [ratio, setRatio] = useState(210 / 297);
  const serial = useRef(Promise.resolve());
  const viewer = useRef<HTMLDivElement>(null);
  const [viewport, resize] = useState({ width: 0, height: 0 });
  useLayoutEffect(() => {
    const element = viewer.current!;
    const measure = () =>
      resize({ width: element.clientWidth, height: element.clientHeight });
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const { percent, width, gap } = paperSize(
    viewport.width,
    { view: "paged", zoom },
    viewport.height,
    true,
    ratio,
  );
  useEffect(() => {
    let active = true;
    fail("");
    tell("");
    const timer = window.setTimeout(() => {
      serial.current = serial.current.then(async () => {
        if (!active) return;
        try {
          const result = await invoke<{ token: string; pages: number }>(
            "preview_sources",
            { notebookId, files },
          );
          if (!active) {
            void invoke("close_sources", { token: result.token });
            return;
          }
          setProof({ ...result, files });
          go((n) => Math.min(n, result.pages));
        } catch (e) {
          if (active) fail(String(e));
        }
      });
    }, 420);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [notebookId, files]);
  useEffect(
    () => () => {
      if (proof) void invoke("close_sources", { token: proof.token });
    },
    [proof],
  );
  useEffect(() => {
    if (!proof) return;
    let active = true;

    invoke<string>("source_page", { token: proof.token, page })
      .then((png) => {
        if (active) {
          show("data:image/png;base64," + png);
          mark({ token: proof.token, page });
        }
      })
      .catch((e) => {
        if (active) fail(String(e));
      });
    return () => {
      active = false;
    };
  }, [proof, page]);
  const ready =
    proof?.files === files &&
    !error &&
    rendered?.token === proof.token &&
    rendered.page === page;
  const multiple = (proof?.pages ?? 0) > 1;
  function turn(n: number) {
    go(n);
    viewer.current?.scrollTo(0, 0);
  }
  return (
    <section className="source-proof" aria-label="Páginas de Typst">
      <div className="source-strip">
        <Icon name="sheet" size={16} />
        {selector ?? <strong>PDF de Typst</strong>}
        {multiple && (
          <button
            aria-label="Página anterior"
            disabled={!ready || page < 2}
            onClick={() => turn(page - 1)}
          >
            ‹
          </button>
        )}
        <span className="source-count" aria-live="polite">
          {page} / {proof?.pages ?? "…"}
        </span>
        {multiple && (
          <button
            aria-label="Página siguiente"
            disabled={!ready || page === (proof?.pages ?? 0)}
            onClick={() => turn(page + 1)}
          >
            ›
          </button>
        )}
        <button
          aria-label="Alejar"
          disabled={!image || percent <= levels[0]}
          onClick={() => enlarge(stepZoom(percent, -1))}
        >
          −
        </button>
        <ZoomPicker
          id="source-zoom"
          label="Zoom de la vista paginada"
          disabled={!image}
          zoom={zoom}
          percent={percent}
          paged
          onChange={enlarge}
        />
        <button
          aria-label="Acercar"
          disabled={!image || percent >= levels.at(-1)!}
          onClick={() => enlarge(stepZoom(percent, 1))}
        >
          <Icon name="plus" size={18} />
        </button>
        <button
          id="source-pdf"
          aria-label="Guardar PDF"
          title="Guardar PDF de Typst"
          disabled={!ready}
          onClick={async () => {
            try {
              tell(
                "PDF guardado en " +
                  (await invoke<string>("source_pdf", { token: proof?.token })),
              );
            } catch (e) {
              tell(String(e));
            }
          }}
        >
          <Icon name="export" size={16} />
        </button>
        {onClose && <ClosePreview onClose={onClose} />}
      </div>
      {error ? (
        <div className="source-error" role="alert">
          {image && "Se conserva la última página válida. "}
          {error}
        </div>
      ) : !ready ? (
        <output className="source-progress">Componiendo…</output>
      ) : (
        status && <output>{status}</output>
      )}
      <div className="source-paper" ref={viewer} style={{ padding: gap }}>
        {image && (
          <img
            style={{ width: (width * percent) / 100 }}
            onLoad={(e) =>
              setRatio(
                e.currentTarget.naturalWidth / e.currentTarget.naturalHeight,
              )
            }
            alt={"Resultado de Typst · página " + page}
            src={image}
          />
        )}
      </div>
      {image && <PaperScrollbar stage={viewer} preview />}
    </section>
  );
}
function LatexCover({ layout }: { layout: PageLayout }) {
  const front = layout.front;
  if (!front?.cover) return null;
  const emblem = layout.entries?.find((e) => e.path === front.emblem)?.assetId;
  return (
    <section className="latex-cover" aria-label="Carátula">
      {front.institution && <strong>{front.institution}</strong>}
      {emblem && <Figure assetId={emblem} caption="" />}
      {front.program && <span>{front.program}</span>}
      {front.course && <span>{front.course}</span>}
      <strong>{front.label || "Informe académico"}</strong>
      {layout.printTitle && <h1>{layout.printTitle}</h1>}
      {front.author && <span>{front.author}</span>}
      {front.team && <span>{front.team}</span>}
      {front.date && <span>{front.date}</span>}
    </section>
  );
}
function LatexReading({
  source,
  entries,
  select,
}: {
  source: string;
  entries: ProjectEntry[];
  select: Props["select"];
}) {
  return latexStructure(source, entries).map((row, i) => {
    if (row.kind === "file") {
      const { entry } = row;
      return entry.assetId ? (
        <Figure key={i} assetId={entry.assetId} caption={entry.path} />
      ) : (
        <button
          key={i}
          className="latex-reference"
          onClick={() => select(entry.path)}
        >
          Abrir {entry.path} →
        </button>
      );
    }
    if (row.kind === "literal") return <pre key={i}>{row.text}</pre>;
    const body = <MathText text={row.text} />;
    if (row.kind === "heading") {
      const Heading = row.level === 1 ? "h2" : row.level === 2 ? "h3" : "h4";
      return <Heading key={i}>{body}</Heading>;
    }
    return row.kind === "item" ? (
      <ul key={i}>
        <li>{body}</li>
      </ul>
    ) : (
      <p key={i}>{body}</p>
    );
  });
}
export function SourcePanel({
  suspendProof,
  notebookId,
  title,
  draft: d,
  layout,
  busy,
  active,
  select,
  change,
}: Props) {
  const model = useMemo(
    () => project(title, d.sections, layout),
    [title, d.sections, layout],
  );
  const { files, chapters, mainName } = model;
  const entry = files.entries.find(
    (e) => e.kind !== "folder" && e.path === active,
  );
  const [message, tell] = useState(""),
    [solo, only] = useState(false),
    [warning, warn] = useState(""),
    [lastFile, remember] = useState("");
  const f = layout.format,
    body = entry?.text ?? model.source;
  const statement = entry ? directive(f, entry.path) : "";
  const included = statement && model.source.includes(statement);
  const language = entry
    ? (Object.entries(extensions).find(([, ext]) =>
        entry.path.endsWith("." + ext),
      )?.[0] as typeof f | undefined)
    : f;
  const previous =
    !entry &&
    files.entries.find(
      (e) =>
        e.path === lastFile &&
        e.kind === "file" &&
        e.path.endsWith("." + extensions[f]),
    );
  const activeName = entry?.path ?? mainName;
  const lineCount = body.includes("\n")
    ? body.split("\n").length + " líneas"
    : "1 línea";
  const description = entry?.assetId
    ? activeName
    : activeName + " · " + lineCount;
  useEffect(() => {
    tell("");
    warn("");
  }, [files, active]);
  useEffect(() => {
    if (active !== "main") remember(active);
  }, [active]);
  function update(text: string) {
    if (busy) return;
    try {
      change(
        entry
          ? editEntry(d, layout, entry.path, text)
          : editMain(d, model, text),
      );
      warn("");
    } catch (e) {
      warn(String(e));
    }
  }
  return (
    <PreviewPanes
      pane="source"
      visible={!solo && !suspendProof}
      className={"source-pair" + (solo ? " solo" : "")}
    >
      <section className="source-pane" aria-label="Archivos de código fuente">
        <div className="source-strip">
          <Icon name="sheet" size={16} />
          <select
            id="open-file"
            aria-label="Archivo activo"
            title={description}
            value={active}
            onChange={(e) => select(e.target.value)}
          >
            <option value="main">{mainName}</option>
            {files.entries
              .filter((e) => e.kind !== "folder")
              .map((e) => (
                <option value={e.path} key={e.path}>
                  {e.path}
                </option>
              ))}
          </select>
          {files.media.length > 0 && (
            <Disclosure name="media-info" label="Medios completos">
              El proyecto exportado incluye los archivos multimedia completos,
              incluso si recortas la reproducción.
            </Disclosure>
          )}
          {!entry && f !== "markdown" && (
            <Disclosure name="source-preamble" label="Preámbulo">
              <label>
                Preámbulo adicional de {mainName}
                <textarea
                  aria-label="Preámbulo"
                  disabled={busy}
                  value={layout.preamble}
                  maxLength={65536}
                  rows={4}
                  spellCheck={false}
                  onChange={(e) =>
                    change(
                      configure(d, { ...layout, preamble: e.target.value }),
                    )
                  }
                />
              </label>
              <details className="generated-main">
                <summary>Ver {mainName} completo</summary>
                <small>
                  Incluye los ajustes de impresión, el preámbulo y el cuerpo del
                  documento.
                </small>
                <pre>{files.main}</pre>
              </details>
            </Disclosure>
          )}
          {previous && (
            <button
              className="go-main"
              title={"Volver a " + previous.path}
              onClick={() => select(previous.path)}
            >
              Ver archivo
            </button>
          )}
          {entry && (!statement || included) ? (
            <button className="go-main" onClick={() => select("main")}>
              Ver {mainName}
            </button>
          ) : (
            statement && (
              <button
                id="include-file"
                disabled={busy}
                title={statement}
                onClick={() => {
                  change(include(d, layout, active));
                  select("main");
                }}
              >
                {f === "markdown" ? "Enlazar en main" : "Incluir en main"}
              </button>
            )
          )}
          <SourceSlot id="source-actions">
            <button
              className="source-toggle"
              title={solo ? "Ver resultado" : "Solo fuente"}
              aria-label={solo ? "Ver resultado" : "Solo fuente"}
              aria-pressed={solo}
              onClick={() => only(!solo)}
            >
              <Icon name="panel" />
            </button>
            <button
              id="export-project"
              aria-label="Exportar proyecto"
              title={
                files.media.length
                  ? "Exportar proyecto con los archivos multimedia completos"
                  : "Exportar proyecto con sus archivos"
              }
              onClick={async () => {
                try {
                  tell(
                    "Proyecto guardado en " +
                      (await invoke<string>("export_sources", {
                        notebookId,
                        files,
                      })),
                  );
                } catch (e) {
                  tell(String(e));
                }
              }}
            >
              <Icon name="export" size={16} />
              <span>Exportar proyecto</span>
            </button>
          </SourceSlot>
        </div>
        {message && <output>{message}</output>}
        {!entry &&
          f === "latex" &&
          /^\\(?:documentclass|begin\{document\})/m.test(body) && (
            <div className="source-error" role="alert">
              El proyecto ya genera la clase y el entorno document. Deja aquí el
              cuerpo y mueve los paquetes al preámbulo.
            </div>
          )}
        {warning && (
          <div role="alert" className="source-error">
            {warning}
          </div>
        )}
        {entry?.assetId ? (
          <div className="image-file">
            <Figure assetId={entry.assetId} caption={entry.path} />
          </div>
        ) : (
          <Suspense fallback={<p>Preparando editor…</p>}>
            <CodeEditor
              format={language}
              value={body}
              name={entry?.path ?? mainName}
              readOnly={busy}
              update={update}
            />
          </Suspense>
        )}
        <SourceSlot id="source-status">
          <span className="source-foot" title={description}>
            <span>{entry?.assetId ? "PNG" : "UTF-8"}</span>
            <span>{formats[f]}</span>
            {entry && !statement && (
              <span>Anexo · {language ? formats[language] : "Texto"}</span>
            )}
          </span>
        </SourceSlot>
      </section>
      {!solo &&
        !suspendProof &&
        (f === "typst" ? (
          <Pages
            paired
            onClose={() => only(true)}
            notebookId={notebookId}
            files={files}
          />
        ) : (
          <section className="source-proof">
            <div className="source-strip">
              <Icon name="sheet" size={16} />
              <strong>
                {f === "latex"
                  ? "Vista estructural · LaTeX"
                  : "Lectura continua · Markdown"}
              </strong>
              {f === "latex" && (
                <Disclosure name="latex-notice" label="Sin compilar">
                  Esta vista es parcial. Para obtener el PDF, exporta el
                  proyecto y compila main.tex en un editor LaTeX.
                </Disclosure>
              )}
              <ClosePreview onClose={() => only(true)} />
            </div>
            <div
              className={"source-flow" + (f === "latex" ? " latex-flow" : "")}
              key={active}
            >
              {entry && !statement ? (
                <pre>{entry.text}</pre>
              ) : entry?.assetId ? (
                <Figure assetId={entry.assetId} caption={entry.path} />
              ) : f === "markdown" ? (
                <Suspense fallback={<p>Preparando lectura…</p>}>
                  <MarkdownReading
                    source={entry?.kind === "file" ? entry.text : files.main}
                    images={files.images}
                    entries={files.entries}
                  />
                </Suspense>
              ) : entry ? (
                <LatexReading
                  source={entry.text}
                  entries={files.entries}
                  select={select}
                />
              ) : (
                <>
                  <LatexCover layout={layout} />
                  {layout.front?.summary && (
                    <section>
                      <h2>Resumen</h2>
                      <p>{layout.front.summary}</p>
                    </section>
                  )}
                  {layout.front?.contents && (
                    <section>
                      <h2>Índice general</h2>
                      {chapters
                        .filter((c) => !c.section.isBody)
                        .map((c) => (
                          <p key={c.section.sectionId}>
                            {c.number} {c.section.title}
                          </p>
                        ))}
                    </section>
                  )}
                  {layout.printTitle && !layout.front?.cover && (
                    <h1>{layout.printTitle}</h1>
                  )}
                  {chapters.map((c) => (
                    <section key={c.section.sectionId}>
                      {!c.section.isBody && (
                        <h2>
                          {c.number} {c.section.title}
                        </h2>
                      )}
                      {c.section.blocks.map((b) =>
                        b.type === "resource" && b.content.kind === "latex" ? (
                          <LatexReading
                            key={b.blockId}
                            source={b.content.text}
                            entries={files.entries}
                            select={select}
                          />
                        ) : (
                          <ReadBlock key={b.blockId} block={b} />
                        ),
                      )}
                    </section>
                  ))}
                </>
              )}
            </div>
          </section>
        ))}
    </PreviewPanes>
  );
}
