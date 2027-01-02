import { useEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./WorkspaceIcon";
import { PageLabels } from "./PageLabels";
import { TemplateForm, presets, type Kind } from "./Templates";
import { configure, content, outline, type Draft } from "./editor";
import type { PageLayout, Section } from "./contracts.generated";
import { place, placedBlockId, type DropSpot } from "./placement";
import { usePlacement, type Piece } from "./usePlacement";
import {
  captureTemplate,
  materialize,
  readTemplates,
  saveTemplate,
  type PersonalTemplate,
} from "./personalTemplates";
import "./construction.css";

type Props = {
  surface: RefObject<HTMLDivElement | null>;
  draft: Draft;
  current: Section;
  index: number;
  change: (next: Draft) => void;
  editBlock: (next: Draft, id: string) => void;
  before: () => void;
  addSection: (parent: string) => void;
  view: () => void;
  pageText: (count: PageLayout["columns"] | undefined) => void;
  busy: boolean;
};
type Panel = "structure" | "templates" | "page";
const panels = [
  ["structure", "Estructuras", "list"],
  ["templates", "Plantillas", "grid"],
  ["page", "Página", "sheet"],
] as const;
const pageFields = {
  header: "Cabecera de página",
  footer: "Pie de página",
} as const;
const fronts = {
  cover: "Carátula",
  contents: "Índice automático",
  summary: "Resumen",
} as const;
const columns = [1, 2, 3, 4, 5, 6] as const;

function pageChoices() {
  return columns.map((n) => (
    <option value={n} key={n}>
      {n === 1 ? "1 columna" : n + " columnas"}
    </option>
  ));
}

export function Construction({
  surface,
  draft,
  current,
  index,
  change,
  editBlock,
  before,
  addSection,
  view,
  pageText,
  busy,
}: Props) {
  const layout = draft.layout!;
  const [expanded, expand] = useState(false);
  const toggleButton = useRef<HTMLButtonElement>(null);
  const [panel, open] = useState<Panel>();
  const [form, choose] = useState<Kind>();
  const [message, notice] = useState("");
  const [name, write] = useState<string>();
  const [templates, load] = useState<PersonalTemplate[]>();
  const [pageScope, scope] = useState("all");
  const [remove, confirm] = useState<string>();
  const front = layout.front;
  const applied = {
    cover: front?.cover,
    contents: front?.contents || front?.figures || front?.tables,
    summary: !!front?.summary,
  };
  function manage(fn: () => void) {
    notice("");
    try {
      fn();
    } catch (e) {
      notice(
        e instanceof Error && !(e instanceof DOMException)
          ? e.message
          : "No se pudo acceder a las plantillas locales.",
      );
    }
  }
  function toggle(id: Panel) {
    notice("");
    open(panel === id ? undefined : id);
    if (id === "templates" && panel !== id)
      manage(() => load(readTemplates(localStorage)));
  }
  function update(values: Partial<PageLayout>) {
    change(configure(draft, { ...layout, ...values }));
  }

  function insert(piece: Piece, spot?: DropSpot) {
    if (busy) return;
    notice("");
    if (piece.kind === "page") {
      open("page");
      requestAnimationFrame(() =>
        document
          .querySelector<HTMLInputElement>(
            '.construction-panel [data-label="' + piece.field + '"] input',
          )
          ?.focus(),
      );
      return;
    }
    if (piece.kind === "front") {
      choose(piece.form);
      return;
    }
    if (piece.kind === "create" && !spot) {
      addSection(piece.subsection ? current.sectionId : "");
      return;
    }
    const last = outline(draft.sections).at(-1)?.section;
    const target =
      spot ??
      (piece.kind === "template"
        ? {
            sectionId: last?.sectionId ?? "",
            index: last?.blocks.length ?? 0,
            edge: "after",
          }
        : {
            sectionId: draft.sections.length ? current.sectionId : "",
            index: draft.sections.length
              ? Math.min(index, current.blocks.length)
              : 0,
            edge: "after",
          });
    manage(() => {
      const next = place(draft, piece, target);
      if (next === draft) {
        notice("Elige otra posición para colocar este elemento.");
        return;
      }
      const created = next.ops
        .slice(draft.ops.length)
        .find((o) => o.operation === "createSection" && !o.isBody);
      const title =
        piece.kind === "section"
          ? piece.sectionId
          : created?.operation === "createSection"
            ? created.sectionId
            : undefined;
      if (title) {
        change(next);
        requestAnimationFrame(() => {
          const el = document
            .getElementById("section-" + title)
            ?.querySelector("h2");
          if (!el) return;
          el.scrollIntoView({ block: "nearest" });
          el.focus({ preventScroll: true });
          if (piece.kind === "create")
            window.getSelection()?.selectAllChildren(el);
        });
        return;
      }
      const block = placedBlockId(draft, next, piece);
      if (block) editBlock(next, block);
      else change(next);
    });
  }
  const { start, handle, marker } = usePlacement(draft, !busy, insert);
  useEffect(() => {
    const node = surface.current;
    node?.addEventListener("pointerdown", handle);
    return () => node?.removeEventListener("pointerdown", handle);
  }, [surface, handle]);

  function tile(
    id: string,
    label: string,
    symbol: string,
    piece: Piece,
    selected = false,
    hint?: string,
  ) {
    const sub = piece.kind === "create" && piece.subsection;
    return (
      <button
        key={id}
        type="button"
        className={"piece add-" + id}
        disabled={busy || (!!sub && !draft.sections.some((s) => !s.isBody))}
        data-template={piece.kind === "front" ? piece.form : undefined}
        aria-label={
          sub && !current.isBody
            ? "Añadir subsección de " + current.title
            : label
        }
        title={hint ?? "Arrastra a la hoja o pulsa para añadir"}
        onPointerDown={(e) => start(e, piece, label)}
        onClick={() => {
          if (sub && current.isBody) {
            notice(
              "Sitúa el cursor en una sección o arrastra la subsección hasta ella.",
            );
            return;
          }
          insert(piece);
        }}
      >
        <span className="piece-icon">
          {symbol === "sheet" ||
          symbol === "list" ||
          symbol === "book" ||
          symbol === "align" ||
          symbol === "grid" ? (
            <Icon name={symbol} size={16} />
          ) : (
            symbol
          )}
        </span>
        <span>{label}</span>
        {selected ? (
          <span className="in-use" aria-label="En uso">
            ✓
          </span>
        ) : (
          <i className="drag-dots" aria-hidden />
        )}
      </button>
    );
  }
  const markdown = layout.format === "markdown";
  const toggleLabel = expanded
    ? "Recoger herramientas del cuaderno"
    : "Mostrar estructuras, plantillas y opciones de página";
  function closePanel() {
    toggleButton.current?.parentElement
      ?.querySelector<HTMLButtonElement>(
        ".construction-tabs [aria-expanded=true]",
      )
      ?.focus({ preventScroll: true });
    open(undefined);
    notice("");
  }
  return (
    <>
      <div
        className="construction-dock"
        onKeyDown={(event) => {
          if (
            event.key !== "Escape" ||
            !expanded ||
            document.body.classList.contains("placing-block")
          )
            return;
          event.stopPropagation();
          if (panel) closePanel();
          else {
            expand(false);
            toggleButton.current?.focus({ preventScroll: true });
          }
        }}
      >
        <button
          ref={toggleButton}
          type="button"
          className="construction-toggle"
          title={toggleLabel}
          aria-label={toggleLabel}
          aria-expanded={expanded}
          aria-controls="construction-tools"
          onClick={() => expand(!expanded)}
        >
          <Icon name="right" size={18} />
        </button>
        <div
          id="construction-tools"
          className="construction-tools"
          hidden={!expanded}
        >
          <div
            className="construction-tabs"
            role="group"
            aria-label="Construir el cuaderno"
          >
            {panels.map(([id, label, icon]) =>
              id === "page" && markdown ? null : (
                <button
                  type="button"
                  key={id}
                  className={id + "-tab"}
                  id={id === "templates" ? "templates" : undefined}
                  aria-label={label}
                  title={label}
                  aria-expanded={panel === id}
                  onClick={() => toggle(id)}
                >
                  <Icon name={icon} size={19} />
                  <span>{label}</span>
                </button>
              ),
            )}
          </div>
          {panel && (panel !== "page" || !markdown) && (
            <div
              key={panel}
              className="construction-panel"
              role="region"
              aria-labelledby="construction-heading"
            >
              <div className="construction-heading">
                <strong id="construction-heading">
                  {panels.find(([id]) => id === panel)?.[1]}
                </strong>
                <button
                  type="button"
                  title="Cerrar panel"
                  aria-label="Cerrar panel de herramientas"
                  onClick={closePanel}
                >
                  <Icon name="close" size={16} />
                </button>
              </div>
              {message && (
                <div className="construction-warning" role="status">
                  {message}
                  <button aria-label="Cerrar aviso" onClick={() => notice("")}>
                    <Icon name="close" size={15} />
                  </button>
                </div>
              )}
              {panel === "structure" && (
                <>
                  <p>Arrastra a la hoja o pulsa para añadir.</p>
                  <details open className="structure-menu">
                    <summary>Secciones</summary>
                    {tile("section", "Sección", "1", {
                      kind: "create",
                      title: "Nueva sección",
                    })}
                    {tile("subsection", "Subsección", "1.1", {
                      kind: "create",
                      title: "Nueva subsección",
                      subsection: true,
                    })}
                    {!current.isBody && (
                      <button
                        type="button"
                        className="insert-before"
                        disabled={busy}
                        onClick={before}
                      >
                        Párrafo antes de esta sección
                      </button>
                    )}
                  </details>
                  <details open>
                    <summary>Texto</summary>
                    {tile("heading", "Encabezado", "T", {
                      kind: "insert",
                      content: content("h2", ""),
                    })}
                    {tile("paragraph", "Párrafo", "¶", {
                      kind: "insert",
                      content: content("paragraph", ""),
                    })}
                    {tile("list", "Lista con viñetas", "list", {
                      kind: "insert",
                      content: content("paragraph", "- "),
                    })}
                    {tile("note", "Nota científica", "book", {
                      kind: "insert",
                      content: content("note", ""),
                    })}
                  </details>
                  {!markdown && (
                    <details open>
                      <summary>En cada página</summary>
                      {(["header", "footer"] as const).map((field) =>
                        tile(
                          field,
                          pageFields[field],
                          "sheet",
                          { kind: "page", field },
                          !!layout[field],
                          "Abre la edición del texto que se repite en las páginas",
                        ),
                      )}
                    </details>
                  )}
                </>
              )}
              {panel === "templates" && (
                <>
                  <p>
                    Arrastra para elegir el lugar. Pulsa para añadir al final o
                    configurar la portada y los índices.
                  </p>
                  <details open className="personal-templates">
                    <summary>Mis plantillas</summary>
                    {templates?.map((t) => (
                      <div className="template-row" key={t.name}>
                        {tile("personal", t.name, "grid", {
                          kind: "template",
                          sections: materialize(t),
                        })}
                        <button
                          className="remove-template"
                          aria-label={"Eliminar plantilla " + t.name}
                          onClick={() => confirm(t.name)}
                        >
                          <Icon name="delete" size={15} />
                        </button>
                        {remove === t.name && (
                          <div className="confirm-template">
                            ¿Eliminar esta plantilla?
                            <button onClick={() => confirm(undefined)}>
                              Cancelar
                            </button>
                            <button
                              onClick={() =>
                                manage(() => {
                                  load(saveTemplate(localStorage, t.name));
                                  confirm(undefined);
                                })
                              }
                            >
                              Eliminar
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                    {name === undefined ? (
                      <button
                        className="save-template"
                        disabled={!templates || busy}
                        onClick={() => write("")}
                      >
                        <Icon name="plus" size={15} /> Guardar esquema actual
                      </button>
                    ) : (
                      <form
                        className="name-template"
                        onSubmit={(e) => {
                          e.preventDefault();
                          manage(() => {
                            load(
                              saveTemplate(
                                localStorage,
                                captureTemplate(name, draft),
                              ),
                            );
                            write(undefined);
                          });
                        }}
                      >
                        <p>
                          Se guardan en este equipo los títulos y la estructura
                          de texto de esta división. Los apuntes y archivos
                          quedan fuera.
                        </p>
                        <input
                          autoFocus
                          maxLength={70}
                          aria-label="Nombre de plantilla"
                          placeholder="Nombre de plantilla"
                          value={name}
                          onChange={(e) => write(e.target.value)}
                        />
                        <button type="button" onClick={() => write(undefined)}>
                          Cancelar
                        </button>
                        <button disabled={!name.trim()} type="submit">
                          Guardar
                        </button>
                      </form>
                    )}
                  </details>
                  <details open className="platform-templates">
                    <summary>U-MindFlow</summary>
                    {tile(
                      "index",
                      "Índice de ejemplo",
                      "list",
                      {
                        kind: "template",
                        sections: [
                          {
                            depth: 0,
                            title: "",
                            blocks: [
                              content("h2", "Índice"),
                              content(
                                "paragraph",
                                "1. Introducción\n2. Desarrollo\n3. Conclusiones\n4. Referencias",
                              ),
                            ],
                          },
                        ],
                      },
                      false,
                      "Inserta un ejemplo editable en el texto",
                    )}
                    {!markdown &&
                      (Object.keys(fronts) as (keyof typeof fronts)[]).map(
                        (k) =>
                          tile(
                            k,
                            fronts[k],
                            "sheet",
                            { kind: "front", form: k },
                            applied[k],
                            "Configura los preliminares de esta división",
                          ),
                      )}
                    {Object.entries(presets).map(([id, preset]) =>
                      tile(
                        id,
                        preset.label,
                        "book",
                        {
                          kind: "template",
                          sections: preset.sections.map((title) => ({
                            title,
                            depth: 0,
                            blocks: [],
                          })),
                        },
                        false,
                        preset.sections.join(" · "),
                      ),
                    )}
                    <button
                      className="compare-presets"
                      data-template="structure"
                      onClick={() => choose("structure")}
                    >
                      Consultar los esquemas
                    </button>
                  </details>
                </>
              )}
              {panel === "page" && !markdown && (
                <fieldset disabled={busy} className="page-design">
                  <legend>Columnas</legend>
                  <select
                    aria-label="Alcance de columnas"
                    value={pageScope}
                    onChange={(e) => {
                      scope(e.target.value);
                      notice("");
                    }}
                  >
                    <option value="all">Todas las páginas</option>
                    <option value="current">Párrafos de esta página</option>
                  </select>
                  <select
                    aria-label={
                      pageScope === "all"
                        ? "Columnas del documento"
                        : "Columnas en esta página"
                    }
                    value={pageScope === "all" ? layout.columns : ""}
                    onChange={(e) => {
                      const count = Number(
                        e.target.value,
                      ) as PageLayout["columns"];
                      if (pageScope === "all") update({ columns: count });
                      else manage(() => pageText(count || undefined));
                    }}
                  >
                    {pageScope === "current" && (
                      <>
                        <option value="" disabled>
                          Aplicar columnas…
                        </option>
                        <option value="0">Usar valor general</option>
                      </>
                    )}
                    {pageChoices()}
                  </select>
                  <p>
                    {pageScope === "all"
                      ? "Los párrafos con columnas propias conservan su diseño. Usa Formato para la selección."
                      : "En vista paginada se aplica a los párrafos que empiezan en la hoja del cursor o la más visible."}
                  </p>
                  <PageLabels layout={layout} update={update} />
                  <label className="inline-check">
                    <input
                      type="checkbox"
                      checked={!!front?.folios}
                      onChange={(e) =>
                        update({
                          front: { ...front, folios: e.target.checked },
                        })
                      }
                    />
                    Numerar páginas
                  </label>
                </fieldset>
              )}
            </div>
          )}
        </div>
      </div>
      {form &&
        createPortal(
          <TemplateForm
            kind={form}
            draft={draft}
            layout={layout}
            apply={(next) => {
              change(next);
              choose(undefined);
            }}
            close={() => choose(undefined)}
            view={view}
          />,
          document.body,
        )}
      {marker}
    </>
  );
}
