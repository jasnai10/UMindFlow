import { useEffect, useMemo, useState, type FormEvent } from "react";
import { call, key, type Data } from "./api";
import { Locations, kinds, located } from "./Locations";
import { Modal } from "./Assistance";
import { outline } from "./editor";
import type {
  Collection,
  KnowledgeElement,
  KnowledgeGraph,
  Relation,
} from "./contracts.generated";

type Book = Data<"list_notebooks">["notebooks"][number];
type Kind = Relation["relationType"];
const labels: Record<Kind, string> = {
  dependsOn: "depende de",
  derivedFrom: "se deriva de",
  references: "hace referencia a",
  relatedTo: "se relaciona con",
  analogousTo: "es análogo a",
};
const empty: KnowledgeGraph = {
  collections: [],
  locations: [],
  elements: [],
  placements: [],
  relations: [],
};
const fold = (value: string) =>
  value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const row = 58;
const quantity = (n: number, label: string) =>
  n + " " + label + (n === 1 ? "" : "s");
type Open = (
  notebookId: string,
  sectionId: string,
  revisionId?: string,
) => Promise<void>;
export function KnowledgeMap({
  books,
  initial,
  onClose,
  onOpen,
  onImpact,
  locked,
}: {
  books: Book[];
  initial?: string;
  onClose: () => void;
  onOpen: Open;
  onImpact: (element: KnowledgeElement) => Promise<void>;
  locked: boolean;
}) {
  const [graph, setGraph] = useState(empty);
  const [selected, select] = useState("");
  const [focus, inspect] = useState("");
  const [perspective, filter] = useState("all");
  const [query, search] = useState("");
  const [busy, wait] = useState(false);
  const [failure, fail] = useState("");
  const [confirm, retire] = useState(false);
  const [relationType, relation] = useState<Kind>("dependsOn");
  const [type, filterType] = useState("");
  const [mode, changeMode] = useState<"add" | "link" | "edit" | "">("");
  async function run(work: () => Promise<void>) {
    if (busy) return;
    wait(true);
    fail("");
    try {
      await work();
    } catch (e) {
      fail(String(e));
    } finally {
      wait(false);
    }
  }
  async function refresh(start = false) {
    const data = await call("get_graph", { overview: true });
    setGraph(data);
    if (start && initial)
      select(
        located(data, initial).find((c) => !c.retired)?.collectionId ?? "",
      );
    retire(false);
    changeMode("");
  }
  useEffect(() => {
    void run(() => refresh(true));
  }, []);
  function activate(id: string) {
    select(id);
    retire(false);
    changeMode("");
    inspect("");
    fail("");
  }
  function submit(work: (fields: FormData) => Promise<void>) {
    return (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const fields = new FormData(e.currentTarget);
      void run(async () => {
        await work(fields);
        await refresh();
      });
    };
  }
  const collections = graph.collections.filter((c) =>
    perspective === "retired"
      ? c.retired
      : !c.retired && (perspective === "all" || c.kind === perspective),
  );
  const current = collections.find((c) => c.collectionId === selected);
  const active = graph.elements.find((e) => e.elementId === focus);
  const sections = useMemo(
    () =>
      books.flatMap((b) =>
        outline(b.sections ?? []).map(({ section, number }) => ({
          section,
          book: b,
          caption: b.title + " · " + number + " " + section.title,
        })),
      ),
    [books],
  );
  const sectionIndex = useMemo(
    () =>
      new Map(
        sections.map((s) => [s.book.notebookId + "/" + s.section.sectionId, s]),
      ),
    [sections],
  );
  const anchor = (e: KnowledgeElement) =>
    sectionIndex.get(e.notebookId + "/" + e.sectionId);
  const attached = useMemo(
    () => new Set(graph.elements.map(anchor)),
    [graph, sections],
  );
  const membership = useMemo(
    () =>
      new Set(graph.placements.map((p) => p.collectionId + "/" + p.elementId)),
    [graph],
  );
  const visible = new Set(collections.map((c) => c.collectionId));
  const visibleIds = new Set(
    graph.placements
      .filter((p) => visible.has(p.collectionId))
      .map((p) => p.elementId),
  );
  const matches = (s: string) => fold(s).includes(fold(query.trim()));
  const hits = query.trim()
    ? sections.filter(
        (s) => matches(s.caption) || matches(s.section.searchText),
      )
    : [];
  const linked = (c: Collection, e: KnowledgeElement) =>
    membership.has(c.collectionId + "/" + e.elementId);
  const elements = graph.elements.filter(
    (e) => perspective === "all" || visibleIds.has(e.elementId),
  );
  const available = sections.filter((s) => !attached.has(s));
  const shared = graph.elements.filter((e) => !current || !linked(current, e));
  const [page, setPage] = useState<Data<"list_relations">>({
    relations: [],
    more: false,
  });
  const [offset, skip] = useState(0);
  useEffect(() => {
    skip(0);
  }, [focus, type, graph]);
  useEffect(() => {
    if (graph === empty) return;
    let live = true;
    setPage({ relations: [], more: false });
    call("list_relations", {
      offset,
      elementId: focus || undefined,
      relationType: (type || undefined) as Kind | undefined,
    })
      .then((result) => {
        if (live) setPage(result);
      })
      .catch((error) => {
        if (live) fail(String(error));
      });
    return () => {
      live = false;
    };
  }, [graph, type, focus, offset]);
  const byId = new Map(graph.elements.map((e) => [e.elementId, e]));
  const edges = page.relations.filter(
    (r) => byId.has(r.sourceElementId) && byId.has(r.targetElementId),
  );
  const element = (id: string) => byId.get(id)!;
  const positions = new Map(elements.map((e, i) => [e.elementId, i]));
  function jump(n: string, s: string, r?: string) {
    void run(() => onOpen(n, s, r));
  }
  function toggle(c: Collection) {
    void run(async () => {
      await call("set_collection_retired", {
        requestId: key(),
        collectionId: c.collectionId,
        retired: !c.retired,
        confirmed: true,
      });
      activate("");
      await refresh();
    });
  }
  function visit(e: KnowledgeElement) {
    inspect(e.elementId);
    changeMode("");
    retire(false);
    fail("");
  }
  return (
    <Modal
      wide
      title="Mapa de conocimientos"
      onClose={() => {
        if (!busy) onClose();
      }}
    >
      {failure && <p role="alert">{failure}</p>}
      {locked && (
        <p className="warning">
          Guarda tu edición para abrir otro contenido. Aquí se muestran las
          revisiones guardadas.
        </p>
      )}
      <fieldset disabled={busy} className="map-body">
        <Locations
          initial={initial}
          graph={graph}
          books={books}
          locked={locked}
          open={jump}
          activate={(id) => {
            filter(
              graph.collections.find((c) => c.collectionId === id)?.retired
                ? "retired"
                : "all",
            );
            activate(id);
          }}
          update={(work) =>
            void run(async () => {
              await work();
              await refresh();
            })
          }
        />
        <details className="new-collection">
          <summary>Crear una colección sin cuaderno</summary>
          <form
            className="map-line"
            onSubmit={submit(async (fields) => {
              const kind = String(fields.get("kind")) as Collection["kind"];
              const { collectionId } = await call("create_collection", {
                requestId: key(),
                kind,
                title: String(fields.get("title")),
                description: String(fields.get("description")),
              });
              filter("all");
              activate(collectionId);
              search("");
              document.querySelector<HTMLFormElement>(".map-line")?.reset();
            })}
          >
            <select name="kind" aria-label="Tipo de colección">
              {Object.entries(kinds).map(([k, name]) => (
                <option key={k} value={k}>
                  {name}
                </option>
              ))}
            </select>
            <input
              name="title"
              placeholder="Nombre"
              aria-label="Nombre de colección"
              required
              maxLength={240}
            />
            <input
              name="description"
              placeholder="Descripción opcional"
              aria-label="Descripción"
              maxLength={1000}
            />
            <button className="primary" id="create-collection">
              Crear
            </button>
          </form>
        </details>
        <h3>Colecciones y conceptos</h3>
        {current && (
          <div className="location-tags">
            <strong>Cuadernos en {current.title}</strong>
            {books
              .filter((b) =>
                graph.locations.some(
                  (l) =>
                    l.collectionId === selected &&
                    l.notebookId === b.notebookId,
                ),
              )
              .map((b) => (
                <button
                  key={b.notebookId}
                  disabled={locked}
                  onClick={() => jump(b.notebookId, "")}
                >
                  {b.title}
                </button>
              ))}
            {!graph.locations.some((l) => l.collectionId === selected) &&
              "Sin cuadernos vinculados"}
          </div>
        )}
        <div className="map-line">
          <select
            value={perspective}
            aria-label="Perspectiva"
            onChange={(e) => {
              filter(e.target.value);
              activate("");
            }}
          >
            <option value="all">Vista general</option>
            <option value="course">Cursos</option>
            <option value="project">Proyectos</option>
            <option value="research">Investigaciones</option>
            <option value="discipline">Disciplinas</option>
            <option value="retired">Retirados</option>
          </select>
          <input
            type="search"
            aria-label="Buscar"
            placeholder="Buscar en colecciones, elementos y texto de los cuadernos"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </div>
        {query.trim() && (
          <div className="matches">
            <div className="label">Resultados en el espacio</div>
            {graph.collections
              .filter((c) => matches(c.title + " " + c.description))
              .map((c) => (
                <button
                  key={c.collectionId}
                  onClick={() => {
                    filter(c.retired ? "retired" : "all");
                    activate(c.collectionId);
                    search("");
                  }}
                >
                  {c.title}
                </button>
              ))}
            {graph.elements
              .filter((e) => matches(e.name))
              .map((e) => (
                <button
                  key={e.elementId}
                  onClick={() => {
                    filter("all");
                    visit(e);
                    search("");
                  }}
                >
                  {e.name}
                </button>
              ))}
            {hits.map(({ book, section, caption }) => (
              <button
                key={section.sectionId}
                disabled={locked}
                onClick={() => jump(book.notebookId, section.sectionId)}
              >
                {caption}
              </button>
            ))}
            <p>
              {hits.length === 1
                ? "1 sección coincidente"
                : hits.length + " secciones coincidentes"}
            </p>
          </div>
        )}
        <div className="map-head">
          <div className="label">
            Colecciones <span>{collections.length}</span>
          </div>
          <div className="label">
            Elementos <span>{elements.length}</span>
          </div>
        </div>
        <div className="map-scroll">
          <div
            className="map-plot"
            style={{
              height: Math.max(1, collections.length, elements.length) * row,
            }}
          >
            <svg
              preserveAspectRatio="none"
              aria-hidden="true"
              viewBox={
                "0 0 100 " +
                Math.max(1, collections.length, elements.length) * row
              }
            >
              {graph.placements.map((p) => {
                const i = collections.findIndex(
                    (c) => c.collectionId === p.collectionId,
                  ),
                  j = positions.get(p.elementId) ?? -1;
                if (i < 0 || j < 0) return null;
                const y = (i + 0.5) * row,
                  z = (j + 0.5) * row;
                return (
                  <path
                    key={p.collectionId + p.elementId}
                    d={"M 0 " + y + " C 50 " + y + " 50 " + z + " 100 " + z}
                    vectorEffect="non-scaling-stroke"
                    className={
                      (
                        focus
                          ? focus === p.elementId
                          : selected === p.collectionId
                      )
                        ? "lit"
                        : ""
                    }
                  />
                );
              })}
            </svg>
            <div>
              {!collections.length && (
                <p>
                  {perspective === "all"
                    ? "Vincula un cuaderno o crea una colección."
                    : "Sin colecciones."}
                </p>
              )}
              {collections.map((c) => (
                <button
                  key={c.collectionId}
                  data-collection={c.collectionId}
                  title={c.title}
                  aria-pressed={current === c && !active}
                  onClick={() => activate(c.collectionId)}
                >
                  <small>
                    {kinds[c.kind]} ·{" "}
                    {quantity(
                      elements.filter((e) => linked(c, e)).length,
                      "elemento",
                    )}
                  </small>
                  <strong>{c.title}</strong>
                </button>
              ))}
            </div>
            <div>
              {!elements.length && (
                <p>
                  Elige una colección para identificar conceptos en las
                  secciones guardadas.
                </p>
              )}
              {elements.map((e) => (
                <button
                  data-element={e.elementId}
                  key={e.elementId}
                  title={e.name}
                  aria-pressed={active === e}
                  onClick={() => visit(e)}
                >
                  <small>
                    {books.find((b) => b.notebookId === e.notebookId)?.title} ·{" "}
                    {quantity(
                      graph.placements.filter(
                        (p) => p.elementId === e.elementId,
                      ).length,
                      "referencia",
                    )}
                  </small>
                  <strong>{e.name}</strong>
                </button>
              ))}
            </div>
          </div>
        </div>
        {current && !active && (
          <div className="inspector" key={current.collectionId}>
            <div className="row">
              <h3>{current.title}</h3>
              <div>
                {!current.retired && (
                  <button className="link" onClick={() => changeMode("edit")}>
                    Editar
                  </button>
                )}{" "}
                <button
                  className="link"
                  onClick={() =>
                    current.retired ? toggle(current) : retire(true)
                  }
                >
                  {current.retired ? "Recuperar" : "Retirar"}
                </button>
              </div>
            </div>
            {current.description && <p>{current.description}</p>}
            {confirm && (
              <div role="alert">
                Se ocultará la colección. Sus referencias, relaciones y
                cuadernos se conservarán. Podrás recuperarla en Retirados.{" "}
                <button onClick={() => toggle(current)}>
                  Confirmar retirada
                </button>{" "}
                <button onClick={() => retire(false)}>Cancelar</button>
              </div>
            )}
            {mode === "edit" && (
              <form
                className="map-line"
                onSubmit={submit(async (f) => {
                  await call("update_collection", {
                    requestId: key(),
                    collectionId: current.collectionId,
                    title: String(f.get("title")),
                    description: String(f.get("description")),
                  });
                })}
              >
                <input
                  name="title"
                  aria-label="Nuevo nombre"
                  defaultValue={current.title}
                  required
                  maxLength={240}
                />
                <input
                  name="description"
                  aria-label="Nueva descripción"
                  defaultValue={current.description}
                  maxLength={1000}
                />
                <button>Guardar</button>
              </form>
            )}
            <div className="chips">
              {graph.elements
                .filter((e) => linked(current, e))
                .map((e) => (
                  <button key={e.elementId} onClick={() => visit(e)}>
                    {e.name} →
                  </button>
                ))}
            </div>
            {!current.retired && (
              <>
                <div className="chips">
                  <button id="anchor" onClick={() => changeMode("add")}>
                    + Vincular sección
                  </button>
                  <button
                    id="share"
                    disabled={!shared.length}
                    onClick={() => changeMode("link")}
                  >
                    Compartir existente
                  </button>
                </div>
                {mode === "add" &&
                  (available.length ? (
                    <form
                      className="map-line"
                      onSubmit={submit(async (f) => {
                        const { book, section } =
                          available[Number(f.get("index"))];
                        const r = await call("create_element", {
                          requestId: key(),
                          collectionId: current.collectionId,
                          name:
                            String(f.get("name")).trim() ||
                            section.title.slice(0, 240),
                          notebookId: book.notebookId,
                          revisionId: book.headRevisionId!,
                          sectionId: section.sectionId,
                        });
                        inspect(r.elementId);
                      })}
                    >
                      <select name="index" aria-label="Sección">
                        {available.map((s, i) => (
                          <option key={s.section.sectionId} value={i}>
                            {s.caption}
                          </option>
                        ))}
                      </select>
                      <input
                        name="name"
                        placeholder="Nombre opcional del elemento"
                        aria-label="Nombre del elemento"
                        maxLength={240}
                      />
                      <button>Vincular</button>
                    </form>
                  ) : (
                    <p>
                      Guarda una sección nueva o comparte un elemento existente.
                    </p>
                  ))}
                {mode === "link" && (
                  <form
                    className="map-line"
                    onSubmit={submit(async (f) => {
                      const elementId = String(f.get("element"));
                      await call("link_element", {
                        requestId: key(),
                        collectionId: current.collectionId,
                        elementId,
                      });
                      inspect(elementId);
                    })}
                  >
                    <select name="element" aria-label="Elemento existente">
                      {shared.map((e) => (
                        <option key={e.elementId} value={e.elementId}>
                          {e.name} · {anchor(e)?.caption ?? "Revisión original"}
                        </option>
                      ))}
                    </select>
                    <button>Compartir</button>
                  </form>
                )}
              </>
            )}
          </div>
        )}
        {active && (
          <div className="inspector" key={active.elementId}>
            <div className="row">
              <h3>{active.name}</h3>
              <button className="link" onClick={() => activate("")}>
                Ver todo
              </button>
            </div>
            <p>
              {anchor(active)?.caption ??
                "Esta sección solo está disponible en su revisión original."}
            </p>
            <div className="chips">
              <button
                id="open-element"
                className="primary"
                disabled={locked}
                onClick={() =>
                  jump(
                    active.notebookId,
                    active.sectionId,
                    anchor(active) ? undefined : active.revisionId,
                  )
                }
              >
                Abrir sección
              </button>
              <button
                disabled={locked}
                onClick={() =>
                  jump(active.notebookId, active.sectionId, active.revisionId)
                }
              >
                Ver origen
              </button>
              <button
                disabled={
                  locked ||
                  active.excludedFromImpact ||
                  !graph.collections.some(
                    (c) => !c.retired && linked(c, active),
                  )
                }
                onClick={() => void run(() => onImpact(active))}
              >
                Consecuencias
              </button>
              {graph.collections
                .filter((c) => linked(c, active))
                .map((c) => (
                  <button
                    key={c.collectionId}
                    onClick={() => {
                      filter(c.retired ? "retired" : "all");
                      activate(c.collectionId);
                    }}
                  >
                    {c.title}
                    {c.retired ? " · Retirado" : ""}
                  </button>
                ))}
            </div>
            <label className="impact-check">
              <input
                type="checkbox"
                checked={!!active.excludedFromImpact}
                onChange={(e) => {
                  const excludedFromImpact = e.target.checked;
                  void run(async () => {
                    await call("set_impact_visibility", {
                      requestId: key(),
                      elementId: active.elementId,
                      excludedFromImpact,
                    });
                    await refresh();
                  });
                }}
              />{" "}
              Excluir este elemento y sus rutas del análisis de consecuencias
            </label>
            <details>
              <summary>Identidad y referencia original</summary>
              <code>
                Elemento {active.elementId}
                <br />
                Sección {active.sectionId}
                <br />
                Revisión {active.revisionId}
              </code>
            </details>
            {graph.elements.length > 1 && (
              <form
                className="map-line"
                onSubmit={submit(async (f) => {
                  await call("create_relation", {
                    requestId: key(),
                    sourceElementId: active.elementId,
                    relationType: String(f.get("type")) as Kind,
                    targetElementId: String(f.get("target")),
                    justification: String(f.get("reason")),
                    ...(f.has("fixed")
                      ? {
                          pinnedRevisionId: element(String(f.get("target")))
                            .revisionId,
                        }
                      : {}),
                  });
                  filterType("");
                })}
              >
                <select
                  name="type"
                  value={relationType}
                  onChange={(e) => relation(e.target.value as Kind)}
                  aria-label="Tipo de relación"
                >
                  {Object.entries(labels).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
                <select name="target" aria-label="Destino">
                  {graph.elements
                    .filter((e) => e !== active)
                    .map((e) => (
                      <option key={e.elementId} value={e.elementId}>
                        {e.name} · {anchor(e)?.caption}
                      </option>
                    ))}
                </select>
                <input
                  name="reason"
                  aria-label="Justificación"
                  placeholder="Motivo opcional"
                  maxLength={1000}
                />
                {relationType === "references" && (
                  <label className="impact-check">
                    <input name="fixed" type="checkbox" /> Fijar a la revisión
                    original del destino
                  </label>
                )}
                <button id="add-relation">Relacionar</button>
              </form>
            )}
          </div>
        )}
        <div className="row">
          <div className="label">
            Relaciones {active ? "del elemento" : "del espacio"}{" "}
            <span>
              {offset
                ? offset + 1 + "–" + (offset + edges.length)
                : edges.length}
              {page.more ? "+" : ""}
            </span>
          </div>
          <select
            aria-label="Filtrar relaciones"
            value={type}
            onChange={(e) => filterType(e.target.value)}
          >
            <option value="">Todos los tipos</option>
            {Object.entries(labels).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>
        {(offset > 0 || page.more) && (
          <div className="row">
            <button disabled={!offset} onClick={() => skip(offset - 50)}>
              Anteriores
            </button>
            <button disabled={!page.more} onClick={() => skip(offset + 50)}>
              Siguientes 50
            </button>
          </div>
        )}
        {edges.map((r) => (
          <div className="edge" key={r.relationId}>
            <button onClick={() => visit(element(r.sourceElementId))}>
              {element(r.sourceElementId).name}
            </button>{" "}
            {labels[r.relationType]}{" "}
            <button
              disabled={!!r.pinnedRevisionId && locked}
              onClick={() => {
                const target = element(r.targetElementId);
                if (r.pinnedRevisionId)
                  jump(target.notebookId, target.sectionId, r.pinnedRevisionId);
                else visit(target);
              }}
            >
              {element(r.targetElementId).name}
              {r.pinnedRevisionId && " · Referencia histórica"}
            </button>
            <button
              className="link"
              onClick={() =>
                void run(async () => {
                  await call("remove_relation", {
                    requestId: key(),
                    relationId: r.relationId,
                  });
                  await refresh();
                })
              }
            >
              Retirar relación
            </button>
            {r.justification && <p>{r.justification}</p>}
          </div>
        ))}
      </fieldset>
    </Modal>
  );
}
