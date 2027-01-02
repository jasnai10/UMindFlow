import { useEffect, useRef, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { Modal } from "./Assistance";
import { visualBlock } from "./project";
import { bookRows } from "./book";
import type { Section, PageLayout } from "./contracts.generated";
type Result = { token: string; pages: number; warnings: string[] };
type Props = {
  notebookId: string;
  sections: Section[];
  layout: PageLayout;
  title: string;
  state: string;
  onClose: () => void;
};
export function BookView({
  notebookId,
  sections,
  layout,
  title,
  state,
  onClose,
}: Props) {
  const [edition, set] = useState<Result>();
  const [printed, setPrinted] = useState(layout.printTitle ?? "");
  const [withIndex, toggleIndex] = useState(!!layout.front?.contents);
  const [author, setAuthor] = useState(layout.front?.author ?? "");
  const [subtitle, setSubtitle] = useState(layout.front?.institution ?? "");
  const [summary, setSummary] = useState(layout.front?.summary ?? "");
  const [dirty, change] = useState(false);
  const [page, go] = useState(1);
  const [uri, show] = useState("");
  const [busy, wait] = useState("");
  const [error, fail] = useState("");
  const [message, tell] = useState("");
  const [zoom, enlarge] = useState(false);
  const viewer = useRef<HTMLDivElement>(null);
  async function run(text: string, work: () => Promise<void>) {
    if (busy) return;
    wait(text);
    fail("");
    tell("");
    try {
      await work();
    } catch (e) {
      fail(String(e));
    } finally {
      wait("");
    }
  }
  async function render(token: string, n: number) {
    const png = await invoke<string>("book_page", { token, page: n });
    show("data:image/png;base64," + png);
    go(n);
    viewer.current?.scrollTo(0, 0);
  }
  function compile() {
    void run("Componiendo libro…", async () => {
      const result = await invoke<Result>("compile_book", {
        notebookId,
        book: {
          header: layout.header,
          footer: layout.footer,
          columns: layout.columns,
          title: printed.trim(),
          cover: !!printed.trim(),
          outline: withIndex,
          author,
          subtitle,
          summary,
          rows: bookRows(
            sections.map((s) => ({ ...s, blocks: s.blocks.map(visualBlock) })),
          ),
        },
      });
      set(result);
      change(false);
      show("");
      go(1);
      await render(result.token, 1);
    });
  }
  function save(source: boolean) {
    if (!edition || dirty) return;
    void run("Guardando…", async () =>
      tell(
        "Guardado en " +
          (await invoke<string>("save_book", { token: edition.token, source })),
      ),
    );
  }
  useEffect(() => {
    compile();
  }, []);
  return (
    <Modal
      wide
      title="Edición de libro"
      onClose={() => {
        if (!busy) {
          if (edition) void invoke("close_book", { token: edition.token });
          onClose();
        }
      }}
    >
      <div className="publication">
        <fieldset disabled={!!busy} className="publication-tools">
          <strong>{title}</strong>
          <span>{state}</span>
          <small>
            {layout.format === "latex"
              ? "Este libro se compone con Typst a partir de Visual. Para obtener el PDF de LaTeX, exporta el proyecto desde Código fuente y compila main.tex en tu editor LaTeX."
              : layout.format === "markdown"
                ? "Este libro se compone con Typst a partir de Visual. En Código fuente puedes exportar el proyecto Markdown."
                : "Libro a partir de Visual. Para compilar archivos e instrucciones de Typst usa PDF en Código fuente."}
          </small>
          <label>
            Título de portada
            <input
              placeholder="Sin portada"
              maxLength={240}
              value={printed}
              onChange={(e) => {
                change(true);
                setPrinted(e.target.value);
              }}
            />
          </label>
          <label className="book-index">
            <input
              type="checkbox"
              checked={withIndex}
              onChange={(e) => {
                change(true);
                toggleIndex(e.target.checked);
              }}
            />
            Incluir índice
          </label>
          {printed.trim() && (
            <>
              <label>
                Curso o institución
                <input
                  value={subtitle}
                  maxLength={90}
                  onChange={(e) => {
                    change(true);
                    setSubtitle(e.target.value);
                  }}
                />
              </label>
              <label>
                Autoría
                <input
                  value={author}
                  maxLength={100}
                  onChange={(e) => {
                    change(true);
                    setAuthor(e.target.value);
                  }}
                />
              </label>
              <label>
                Resumen
                <textarea
                  rows={4}
                  value={summary}
                  maxLength={850}
                  onChange={(e) => {
                    change(true);
                    setSummary(e.target.value);
                  }}
                />
              </label>
              <p>Datos opcionales para esta edición. Se descartan al cerrar.</p>
            </>
          )}
          <button id="recompile" onClick={compile}>
            Actualizar libro
          </button>
          {dirty && edition && (
            <p className="warning">
              Estás viendo la versión anterior. Actualiza el libro antes de
              exportar.
            </p>
          )}
          {edition && edition.warnings.length > 0 && (
            <details open className="warning">
              <summary>
                Fórmulas sin componer ({edition.warnings.length})
              </summary>
              {edition.warnings.map((s, i) => (
                <p key={i}>{s}</p>
              ))}
            </details>
          )}
          <button
            className="primary"
            id="save-pdf"
            disabled={!edition || dirty}
            onClick={() => save(false)}
          >
            Guardar PDF
          </button>
          <button
            id="save-typst"
            disabled={!edition || dirty}
            onClick={() => save(true)}
          >
            Exportar esta edición en Typst
          </button>
          <p>
            El PDF incluye el contenido visible. El proyecto añade fuentes y
            figuras editables. El historial y las consultas quedan fuera.
          </p>
          {error && <p role="alert">{error}</p>}
          {message && <output>{message}</output>}
        </fieldset>
        <div className="proof">
          <div className="row">
            <button
              id="prev-page"
              disabled={!!busy || page <= 1}
              aria-label="Página anterior"
              onClick={() =>
                void run("Leyendo página…", () =>
                  render(edition!.token, page - 1),
                )
              }
            >
              ←
            </button>
            <span aria-live="polite">
              {busy ||
                (edition
                  ? "Página " + page + " de " + edition.pages
                  : "Sin edición")}
            </span>
            <button
              id="next-page"
              disabled={!!busy || page >= (edition?.pages ?? 1)}
              aria-label="Página siguiente"
              onClick={() =>
                void run("Leyendo página…", () =>
                  render(edition!.token, page + 1),
                )
              }
            >
              →
            </button>
            <button disabled={!uri} onClick={() => enlarge(!zoom)}>
              {zoom ? "Ajustar" : "Ampliar"}
            </button>
          </div>
          <div className="folio" ref={viewer}>
            {uri && (
              <img
                className={zoom ? "zoom" : ""}
                alt={"Página " + page + " del PDF"}
                src={uri}
              />
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
