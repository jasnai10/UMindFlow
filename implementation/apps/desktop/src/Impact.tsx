import { useEffect, useState } from "react";
import { call, key, type Data } from "./api";
import { compareSnapshots } from "./comparison";
import { Modal } from "./Assistance";
import { ReadBlock } from "./NotebookEditor";
import type {
  ImpactReview,
  ImpactStep,
  ImpactCandidate,
  Revision,
  KnowledgeElement,
  Section,
  RecordImpactReviewRequest,
} from "./contracts.generated";

type View = Data<"find_impacts">;
type Pair = {
  before: Section[];
  after: Section[];
  sourceId: string;
  changed: Set<string>;
};
const changes = {
  edited: "Contenido modificado",
  moved: "Cambio de posición",
  removed: "Sección retirada",
  added: "Sección incorporada",
  renamed: "Cambio de título",
};
const decisions = {
  reviewRequired: "Por revisar",
  dismissed: "Descartado",
  resolved: "Revisado",
};
const relations = {
  dependsOn: "depende de",
  derivedFrom: "se deriva de",
  references: "hace referencia a",
};

function Path({ steps }: { steps: ImpactStep[] }) {
  return (
    <ol className="impact-path">
      {steps.map((step) => (
        <li key={step.relationId}>
          <strong>{step.sourceName}</strong> {relations[step.relationType]}{" "}
          <strong>{step.targetName}</strong>
          {step.justification && <p>{step.justification}</p>}
        </li>
      ))}
    </ol>
  );
}

function Excerpt({ title, section }: { title: string; section?: Section }) {
  return (
    <div className="source-copy">
      <small>{title}</small>
      {section ? (
        <>
          <h3>{section.title}</h3>
          {section.blocks.map((b) => (
            <ReadBlock key={b.blockId} block={b} />
          ))}
        </>
      ) : (
        <p>La sección no estaba en esta revisión.</p>
      )}
    </div>
  );
}

export function Impact({
  notebookId,
  history,
  graph,
  initial,
  selected,
  onClose,
  onMap,
  onOpen,
}: {
  notebookId: string;
  history: Revision[];
  graph: Data<"get_graph">;
  initial?: string;
  selected?: string;
  onClose: () => void;
  onMap: () => void;
  onOpen: (element: KnowledgeElement) => void;
}) {
  const available = graph.elements.filter(
    (e) =>
      e.notebookId === notebookId &&
      !e.excludedFromImpact &&
      graph.placements.some(
        (p) =>
          p.elementId === e.elementId &&
          graph.collections.some(
            (c) => c.collectionId === p.collectionId && !c.retired,
          ),
      ),
  );
  const [focus, setFocus] = useState(initial ?? "");
  const [source, choose] = useState(
    history.find((r) => r.revisionId === selected && r.parentRevisionId)
      ?.revisionId ?? history[0]?.revisionId,
  );
  const [pair, load] = useState<Pair>();
  const [view, display] = useState<View>();
  const [reviews, remember] = useState<ImpactReview[]>([]);
  const [depth, setDepth] = useState(4);
  const [limit, setLimit] = useState(25);
  const [busy, wait] = useState(false);
  const [failure, fail] = useState("");
  const [saving, save] = useState(false);
  const [generation, refresh] = useState(0);
  const parent = history.find((r) => r.revisionId === source)?.parentRevisionId;
  const label = (id: string) =>
    "R" + (history.length - history.findIndex((r) => r.revisionId === id));
  const roots = available.filter(
    (e) => pair?.sourceId === source && pair.changed.has(e.sectionId),
  );
  const root = roots.find((e) => e.elementId === focus) ?? roots[0];
  const rootId = root?.elementId;
  const getElement = (id: string) =>
    graph.elements.find((e) => e.elementId === id);
  useEffect(() => {
    let ignore = false;
    call("list_impact_reviews", { notebookId })
      .then((r) => {
        if (!ignore) remember(r.reviews);
      })
      .catch((e) => {
        if (!ignore) fail(String(e));
      });
    return () => {
      ignore = true;
    };
  }, [notebookId, generation]);
  useEffect(() => {
    if (!parent || !available.length) return;
    let ignore = false;
    fail("");
    wait(true);
    display(undefined);
    load(undefined);
    Promise.all([
      call("get_revision", { notebookId, revisionId: parent }),
      call("get_revision", { notebookId, revisionId: source }),
    ])
      .then(([a, b]) => {
        if (ignore) return;
        const changed = new Set<string>();
        for (const diff of compareSnapshots(a.snapshot, b.snapshot)) {
          if (diff.id.startsWith("section/")) changed.add(diff.id.slice(8));
          else
            for (const item of [diff.before, diff.after])
              if (item?.parent) changed.add(item.parent);
        }
        load({
          before: a.snapshot.sections,
          after: b.snapshot.sections,
          sourceId: source,
          changed,
        });
      })
      .catch((e) => {
        if (!ignore) fail(String(e));
      })
      .finally(() => {
        if (!ignore) wait(false);
      });
    return () => {
      ignore = true;
    };
  }, [notebookId, parent, source, generation, available.length]);
  useEffect(() => {
    if (!parent || !rootId) return;
    let ignore = false,
      done = false;
    const searchId = key();
    wait(true);
    fail("");
    display(undefined);
    call("find_impacts", {
      searchId,
      rootElementId: rootId,
      previousRevisionId: parent,
      sourceRevisionId: source,
      maxDepth: depth,
      maxResults: limit,
    })
      .then((v) => {
        if (ignore) return;
        display(v);
      })
      .catch((e) => {
        if (!ignore) fail(e instanceof Error ? e.message : String(e));
      })
      .finally(() => {
        done = true;
        if (!ignore) wait(false);
      });
    return () => {
      ignore = true;
      if (!done)
        void call("cancel_impact_search", { searchId }).catch(() => {});
    };
  }, [rootId, source, parent, depth, limit, generation, notebookId]);

  const latest = (candidate: ImpactCandidate) =>
    reviews.find(
      (r) =>
        r.rootElementId === rootId &&
        r.sourceRevisionId === source &&
        r.affectedElementId === candidate.affectedElementId,
    );
  async function decide(
    candidate: ImpactCandidate,
    decision: ImpactReview["status"],
  ) {
    if (!view || !parent || saving) return;
    save(true);
    fail("");
    try {
      const ids = candidate.path.map(
        (s) => s.relationId,
      ) as RecordImpactReviewRequest["payload"]["relationIds"];
      const saved = await call("record_impact_review", {
        requestId: key(),
        rootElementId: rootId,
        sourceRevisionId: source,
        previousRevisionId: parent,
        expectedRevisionId: view.headRevisionId,
        expectedReviewId: latest(candidate)?.reviewId ?? null,
        affectedElementId: candidate.affectedElementId,
        relationIds: ids,
        decision,
      });
      remember((old) => [
        saved,
        ...old.filter((r) => r.reviewId !== saved.reviewId),
      ]);
    } catch (e) {
      fail(String(e));
    } finally {
      save(false);
    }
  }

  const pending = reviews.filter(
    (r, i) =>
      r.status === "reviewRequired" &&
      reviews.findIndex(
        (s) =>
          s.rootElementId === r.rootElementId &&
          s.sourceRevisionId === r.sourceRevisionId &&
          s.affectedElementId === r.affectedElementId,
      ) === i,
  );
  return (
    <Modal
      title="Consecuencias de un cambio"
      wide
      onClose={() => {
        if (!saving) onClose();
      }}
    >
      <div className="study-grid">
        <div className="study-rail">
          <h3>Cambio de origen</h3>
          <fieldset className="study-form" disabled={saving}>
            {roots.length > 0 ? (
              <label>
                Elemento modificado
                <select
                  id="impact-root"
                  value={rootId}
                  onChange={(e) => setFocus(e.target.value)}
                >
                  {roots.map((e) => (
                    <option key={e.elementId} value={e.elementId}>
                      {e.name}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              !available.length && (
                <p>
                  Vincula una sección guardada con un elemento del mapa para
                  seguir sus dependencias.
                </p>
              )
            )}
            {parent && (
              <label>
                Revisiones
                <select
                  id="impact-pair"
                  value={source}
                  onChange={(e) => choose(e.target.value)}
                >
                  {history.map(
                    (r) =>
                      r.parentRevisionId && (
                        <option key={r.revisionId} value={r.revisionId}>
                          {label(r.parentRevisionId)} → {label(r.revisionId)} ·{" "}
                          {new Date(r.createdAt).toLocaleDateString("es-PE")}
                        </option>
                      ),
                  )}
                </select>
              </label>
            )}
            <details>
              <summary>Límites de la consulta</summary>
              <div className="lab-grid">
                <label>
                  Niveles
                  <select
                    value={depth}
                    onChange={(e) => setDepth(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 6, 12].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Resultados
                  <select
                    value={limit}
                    onChange={(e) => setLimit(Number(e.target.value))}
                  >
                    {[2, 3, 10, 25, 100, 250].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
              </div>
            </details>
            <button onClick={onMap}>Editar mapa</button>
          </fieldset>
          <h3>Por revisar · {pending.length}</h3>
          {pending.map((r) => (
            <button
              key={r.reviewId}
              className="study-link"
              disabled={saving}
              onClick={() => {
                choose(r.sourceRevisionId);
                setFocus(r.rootElementId);
                setDepth(12);
                setLimit(250);
              }}
            >
              {r.path.at(-1)?.sourceName}
              <small>
                {r.path[0].targetName} · {label(r.sourceRevisionId)}
              </small>
            </button>
          ))}
        </div>
        <div className="study-pane">
          {!available.length ? (
            <p>
              En el mapa, elige el elemento que usa la premisa y crea una
              relación «depende de» o «se deriva de» hacia ella.
            </p>
          ) : !parent ? (
            <p>
              Guarda una segunda revisión para comparar qué cambió en{" "}
              {available[0].name}.
            </p>
          ) : busy ? (
            <p role="status">Buscando dependencias…</p>
          ) : !root && pair ? (
            <p className="provider-note">
              Ninguna de las secciones vinculadas al mapa cambió entre estas
              revisiones. Elige otro par de revisiones.
            </p>
          ) : null}
          {failure && (
            <div role="alert">
              {failure}{" "}
              <button onClick={() => refresh((i) => i + 1)}>Actualizar</button>
            </div>
          )}
          {view && pair && parent && root && (
            <>
              <div className="study-eyebrow">
                {label(parent)} → {label(source)} · {changes[view.change]}
              </div>
              <h3 className="study-title">{view.rootName}</h3>
              {focus && focus !== rootId && (
                <p>
                  El elemento seleccionado no cambió. Se muestra la primera
                  sección vinculada que sí cambió.
                </p>
              )}
              <details>
                <summary>Comparar la sección original y la nueva</summary>
                <div className="source-pair">
                  <Excerpt
                    title={label(parent)}
                    section={pair.before.find(
                      (s) => s.sectionId === root.sectionId,
                    )}
                  />
                  <Excerpt
                    title={label(source)}
                    section={pair.after.find(
                      (s) => s.sectionId === root.sectionId,
                    )}
                  />
                </div>
              </details>
              <p>
                Estas rutas siguen el mapa actual. Tú decides si el cambio
                afecta a los materiales relacionados.
              </p>
              {view.truncated && (
                <p className="warning">
                  Quedan dependencias fuera de la consulta. Amplía los límites
                  para ver más.
                </p>
              )}
              {view.candidates.length === 0 && (
                <p className="provider-note">
                  No se encontraron dependencias vigentes dentro de los límites.
                </p>
              )}
              {view.candidates.map((c) => {
                const prior = latest(c),
                  target = getElement(c.affectedElementId);
                const state = prior?.status;
                return (
                  <section
                    className="study-item"
                    data-impact={state ?? "candidate"}
                    key={c.affectedElementId}
                  >
                    <div className="study-eyebrow">
                      {c.distance === 1
                        ? "Directa"
                        : "Indirecta · " + c.distance + " pasos"}
                      {state && " · " + decisions[state]}
                    </div>
                    {prior &&
                      prior.path.map((s) => s.relationId).join("/") !==
                        c.path.map((s) => s.relationId).join("/") && (
                        <details>
                          <summary>
                            La decisión se tomó por otra ruta. Ver el recorrido
                            anterior
                          </summary>
                          <Path steps={prior.path} />
                        </details>
                      )}
                    <Path steps={c.path} />
                    <div className="chips">
                      {state !== "reviewRequired" ? (
                        <button
                          disabled={saving}
                          className="mark-impact"
                          onClick={() => void decide(c, "reviewRequired")}
                        >
                          Revisar después
                        </button>
                      ) : (
                        <button
                          disabled={saving}
                          onClick={() => void decide(c, "resolved")}
                        >
                          Marcar como revisado
                        </button>
                      )}
                      {state !== "dismissed" && (
                        <button
                          disabled={saving}
                          onClick={() => void decide(c, "dismissed")}
                        >
                          Descartar
                        </button>
                      )}
                      {target && (
                        <button
                          className="link"
                          disabled={saving}
                          onClick={() => onOpen(target)}
                        >
                          Abrir sección
                        </button>
                      )}
                    </div>
                  </section>
                );
              })}
              {view.references.length > 0 && (
                <section className="study-item">
                  <h3>Referencias informativas</h3>
                  {view.references.map((step) => {
                    const target = getElement(step.sourceElementId);
                    return (
                      <div key={step.relationId}>
                        <Path steps={[step]} />
                        {target && (
                          <button
                            className="link"
                            disabled={saving}
                            onClick={() => onOpen(target)}
                          >
                            Abrir referencia
                          </button>
                        )}
                      </div>
                    );
                  })}
                  {view.referencesTruncated && (
                    <p>Se muestran las primeras 250 referencias.</p>
                  )}
                </section>
              )}
            </>
          )}
          {reviews.length > 0 && (
            <details className="study-item">
              <summary>Historial de decisiones · {reviews.length}</summary>
              {reviews.map((r) => (
                <div key={r.reviewId} className="study-item">
                  <strong>
                    {decisions[r.status]} · {label(r.sourceRevisionId)}
                  </strong>{" "}
                  · {new Date(r.createdAt).toLocaleString("es-PE")}
                  <Path steps={r.path} />
                </div>
              ))}
            </details>
          )}
        </div>
      </div>
    </Modal>
  );
}
