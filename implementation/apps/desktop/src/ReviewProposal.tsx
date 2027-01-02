import { useMemo, useRef, useState, type ReactNode } from "react";
import type {
  Block,
  MergeDecision,
  NewContent,
  Proposal,
  Snapshot,
} from "./contracts.generated";
import { call } from "./api";
import { DifferenceText, NearbyFigure } from "./RevisionComparison";
import { Icon } from "./WorkspaceIcon";
import { Formula, MathText } from "./MathText";
import { Figure } from "./Figure";
import { content, format, outline, source, withText } from "./editor";
import { ReadBlock } from "./NotebookEditor";
import type { PanelProps } from "./ProposalPanel";

type Props = PanelProps & {
  proposal: Proposal;
  base: Snapshot;
  against: Snapshot;
  result?: Snapshot;
  label: (id: string) => string;
  nextRevision: string;
  references: ReactNode;
  leave: () => void;
};
type Preview = { snapshot: Snapshot; reconciliationId?: string; head: string };
function blocks(snapshot?: Snapshot) {
  return new Map(
    snapshot?.sections.flatMap((section) =>
      section.blocks.map(
        (block) => [block.blockId, { section, block }] as const,
      ),
    ),
  );
}
function textOf(value: NewContent) {
  if (value.type === "image") return value.caption;
  return value.type === "list"
    ? value.items.join("\n")
    : value.type === "equation"
      ? value.source
      : value.text;
}
function replaceText(value: NewContent, text: string): NewContent {
  if (value.type === "image") return { ...value, caption: text };
  if (value.type === "resource") return { ...value, text };
  if (value.type === "note") return { ...value, text };
  if (value.type === "equation") return { ...value, source: text };
  if (value.type === "heading") return { ...value, text };
  return content(value.type, text);
}
const outcomes = {
  accept: "Aceptado",
  reject: "Rechazado",
  edit: "Editado a mano",
};

function Fragment({ title, block }: { title: string; block?: Block }) {
  return (
    <div className="fragment">
      <strong>{title}</strong>
      <div className="excerpt">
        {block ? <ReadBlock block={block} /> : <em>Bloque ausente</em>}
      </div>
    </div>
  );
}

export function ReviewProposal(props: Props) {
  const {
    proposal: p,
    base,
    against,
    result,
    head,
    busy,
    run,
    onDirty,
    onResult,
    requestId,
    label,
  } = props;
  const [choices, setChoices] = useState<Record<string, MergeDecision>>(() =>
    Object.fromEntries((p.decisions ?? []).map((d) => [d.changeId, d])),
  );
  const edits = useRef(new Map<string, NewContent>());
  const [reviewed, setPreview] = useState<Preview>();
  const preview = reviewed?.head === head ? reviewed : undefined;
  const [rejecting, setRejecting] = useState(false);
  const anchor = useRef<HTMLDivElement>(null);
  const { notebookId, proposalId, baseRevisionId } = p;
  const ids = { notebookId, proposalId };
  const pending = p.status === "pending",
    requested = p.status === "requested";
  const currentId = p.againstRevisionId ?? head;
  const stale = baseRevisionId !== currentId;
  const original = useMemo(() => blocks(base), [base]);
  const live = useMemo(() => blocks(against), [against]);
  const final = useMemo(() => blocks(result), [result]);
  const changes = p.changes ?? [];
  const selected = changes.map((c) => choices[c.changeId]).filter(Boolean);
  const ready =
    selected.length === changes.length &&
    selected.some((d) => d.action !== "reject");
  const dependencies = changes.some(
    (c) =>
      choices[c.changeId] &&
      choices[c.changeId].action !== "reject" &&
      c.requiredChangeIds.some((id) => choices[id]?.action === "reject"),
  );
  const invalidTitle = selected.some(
    (d) =>
      d.action === "edit" &&
      d.newContent.type === "heading" &&
      d.newContent.text.includes("\n"),
  );
  const payload = {
    ...ids,
    expectedRevisionId: head,
    decisions: selected as [MergeDecision, ...MergeDecision[]],
  };
  function choose(d: MergeDecision) {
    if (d.action === "edit") edits.current.set(d.changeId, d.newContent);
    setChoices({ ...choices, [d.changeId]: d });
    onDirty(true);
    setPreview(undefined);
    setRejecting(false);
  }
  function inspect() {
    void run(async () => {
      const next = stale
        ? await call("reconcile_proposal", {
            ...payload,
            baseRevisionId,
            requestId: requestId(["reconcile", payload]),
          })
        : await call("preview_merge", payload);
      setPreview({ ...next, head });
      requestAnimationFrame(() => {
        anchor.current?.focus({ preventScroll: true });
        anchor.current?.scrollIntoView({ block: "start" });
      });
    });
  }
  function confirm() {
    if (!preview) return;
    const apply = { ...payload, reconciliationId: preview.reconciliationId };
    void run(async () =>
      onResult(
        await call("apply_proposal", {
          ...apply,
          requestId: requestId(["apply", apply]),
        }),
      ),
    );
  }
  function resolve(action: "receive_proposal" | "reject_proposal") {
    void run(async () =>
      onResult(
        await call(action, { ...ids, requestId: requestId([action, ids]) }),
      ),
    );
  }
  const split = pending && !stale;
  const first = original.get(p.targetBlockIds[0])?.section.title;
  const origin = {
    ai: "Propuesta del mentor",
    fixture: "Prueba sin IA",
    simulation: "Simulación local",
    manual: "Propuesta manual",
  }[p.origin];
  const save = (
    <button
      id="confirm-merge"
      className="primary"
      disabled={busy}
      onClick={confirm}
    >
      <Icon name="save" size={16} /> Guardar selección como {props.nextRevision}
    </button>
  );
  const controls = (pending || requested) && (
    <div className="review-controls">
      {pending && (
        <p role="status">
          {selected.length} de {changes.length} decisiones · El cuaderno sigue
          en {label(head)}.
        </p>
      )}
      {dependencies && (
        <p role="alert">
          Un cambio aceptado requiere otro rechazado. Revisa las dependencias.
        </p>
      )}
      {invalidTitle && (
        <p role="alert">Los títulos deben ocupar una sola línea.</p>
      )}
      {rejecting ? (
        <div role="alert">
          Se cerrará esta propuesta sin modificar el cuaderno.
          <button autoFocus disabled={busy} onClick={() => setRejecting(false)}>
            Volver
          </button>
          <button
            id="confirm-reject"
            disabled={busy}
            onClick={() => resolve("reject_proposal")}
          >
            Confirmar descarte
          </button>
        </div>
      ) : (
        <>
          {pending &&
            (!preview ? (
              <button
                disabled={!ready || busy || dependencies || invalidTitle}
                className="primary"
                id="preview-merge"
                onClick={inspect}
              >
                <Icon name="compare" size={16} />
                {stale
                  ? "Conciliar y ver resultado"
                  : "Ver resultado de la selección"}
              </button>
            ) : (
              split && save
            ))}
          <button
            className="discard-proposal"
            disabled={busy}
            id="reject-all"
            onClick={() => setRejecting(true)}
          >
            {requested ? "Cancelar solicitud" : "Descartar propuesta"}
          </button>
        </>
      )}
    </div>
  );
  return (
    <>
      <div className={split ? "review-paper" : "revision-spread"}>
        {pending && stale ? (
          <div id="divergence">
            <div className="revision-kicker conflict-kicker">
              <svg
                aria-hidden="true"
                width="17"
                height="17"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.4}
              >
                <path d="m10 2 9 16H1ZM10 7v5m0 2v1" />
              </svg>
              Propuesta pendiente
            </div>
            <h1>Tu cuaderno cambió desde la propuesta</h1>
            <p className="revision-lead">
              {origin} basada en {label(baseRevisionId)}. Compara los cambios
              con tu versión actual, {label(currentId)}.
            </p>
          </div>
        ) : (
          <>
            <div className="revision-kicker">
              {label(baseRevisionId)} <i /> {first || origin}
            </div>
            <h1>
              {pending
                ? "Revisar cambios"
                : requested
                  ? "Solicitud local"
                  : "Procedencia"}
            </h1>
            {pending && (
              <p className="revision-lead">
                Elige qué partes conservar en tu explicación.
              </p>
            )}
            {stale && (
              <p id="divergence" className="revision-lead">
                Base {label(baseRevisionId)} ·{" "}
                {requested ? "Revisión actual" : "Revisión examinada"}{" "}
                {label(currentId)}
              </p>
            )}
          </>
        )}
        {requested && (
          <>
            <p>
              Esta prueba usa los bloques seleccionados en{" "}
              {label(baseRevisionId)}. Puedes volver al cuaderno y guardar otra
              revisión antes de recibir la respuesta.
            </p>
            {p.targetBlockIds.map((id) => (
              <div key={id} className="candidate">
                <Fragment
                  title={original.get(id)?.section.title || "Texto libre"}
                  block={original.get(id)?.block}
                />
              </div>
            ))}
            <button
              id="receive"
              className="primary"
              disabled={busy}
              onClick={() => resolve("receive_proposal")}
            >
              Recibir respuesta
            </button>
          </>
        )}
        {!pending && !requested && (
          <p className="resolved">
            {result && p.revisionId
              ? "Resultado guardado en " + label(p.revisionId) + "."
              : "Se conservó el cuaderno sin crear otra revisión."}
          </p>
        )}
        {changes.map((c, index) => {
          const id = c.targetBlockId,
            choice = choices[c.changeId];
          const prior = original.get(id)!,
            current = live.get(id);
          const before = source(prior.block),
            now = current ? source(current.block) : undefined;
          const proposed =
            c.operation === "removeBlock" ? undefined : textOf(c.newContent);
          const changed =
            !current ||
            format(current.block) !== format(prior.block) ||
            JSON.stringify(current.block.content) !==
              JSON.stringify(prior.block.content);
          const editable =
            c.operation === "replaceBlock"
              ? c.newContent
              : withText(current?.block ?? prior.block, now ?? before);
          const sectionTitle = prior.section.title || "Texto libre";
          const originalText = stale && (
            <details className="original-text">
              <summary>Ver texto original de {label(baseRevisionId)}</summary>
              <div className="fragment">
                <ReadBlock block={prior.block} />
              </div>
            </details>
          );
          return (
            <section
              className={"candidate review" + (stale ? " conflicting" : "")}
              id={"review-" + index}
              key={c.changeId}
            >
              {!stale && (
                <div className="review-label">
                  <h2>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {proposed === undefined ? "Retirada" : "Corrección"} ·{" "}
                    {sectionTitle}
                  </h2>
                  {choice && (
                    <span className={"badge " + choice.action}>
                      {outcomes[choice.action]}
                    </span>
                  )}
                </div>
              )}
              {stale ? (
                <div className="revision-pair">
                  <div className="sides">
                    <div className="revision-side">
                      <div className="side-header">
                        <span className="revision-chip">
                          {label(currentId)}
                        </span>
                        {pending ? "Tu texto actual" : "Vigente al revisar"}
                      </div>
                      <div className="side-content">
                        <h2 className="section-name">
                          {current?.section.title || sectionTitle}
                        </h2>
                        {current && changes.length === 1 && (
                          <NearbyFigure section={current.section} id={id} />
                        )}
                        <div className="fragment">
                          {current ? (
                            <ReadBlock block={current.block} />
                          ) : (
                            <em>Bloque ausente</em>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="revision-side">
                      <div className="side-header">
                        <span className="revision-chip">
                          {label(baseRevisionId)}
                        </span>
                        {origin}
                      </div>
                      <div className="side-content">
                        <h2 className="section-name">{sectionTitle}</h2>
                        {changes.length === 1 && (
                          <NearbyFigure section={prior.section} id={id} />
                        )}
                        <div className="fragment proposed">
                          {c.operation === "removeBlock" ? (
                            <del>Retirar bloque</del>
                          ) : c.newContent.type === "equation" ? (
                            <Formula
                              source={c.newContent.source}
                              format={c.newContent.format}
                            />
                          ) : c.newContent.type === "image" ? (
                            <Figure
                              assetId={c.newContent.assetId}
                              caption={c.newContent.caption}
                            />
                          ) : (
                            <ins>
                              <MathText text={proposed ?? ""} />
                            </ins>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="inline-difference">
                  <DifferenceText
                    before={before}
                    after={proposed}
                    raw={
                      prior.block.type === "equation" ||
                      prior.block.type === "resource"
                    }
                  />
                </div>
              )}
              {(!pending || c.requiredChangeIds.length > 0) && (
                <p className="change-reason">
                  {pending ? "" : c.reason}
                  {!!c.requiredChangeIds.length &&
                    " Requiere el cambio " +
                      c.requiredChangeIds
                        .map(
                          (id) =>
                            changes.findIndex(
                              (other) => other.changeId === id,
                            ) + 1,
                        )
                        .join(", ") +
                      "."}
                </p>
              )}
              {pending && stale && (
                <p className="change-reason">
                  {c.reason}{" "}
                  {changed && (
                    <span className="warning">
                      {current
                        ? "Aceptar sustituye el contenido vigente."
                        : "El bloque original ya no existe. Conserva la versión vigente."}
                    </span>
                  )}
                </p>
              )}
              {!pending && originalText}
              {stale && !pending && choice && (
                <span className={"badge " + choice.action}>
                  {outcomes[choice.action]}
                </span>
              )}
              {pending ? (
                <fieldset
                  disabled={busy}
                  aria-label={"Cambio " + (index + 1) + " · " + sectionTitle}
                >
                  <div className="options">
                    {originalText}
                    <button
                      data-choice="accept"
                      disabled={!current}
                      aria-pressed={choice?.action === "accept"}
                      onClick={() =>
                        choose({ changeId: c.changeId, action: "accept" })
                      }
                    >
                      {proposed === undefined ? "Aceptar retirada" : "Aceptar"}
                    </button>
                    <button
                      data-choice="reject"
                      aria-pressed={choice?.action === "reject"}
                      onClick={() =>
                        choose({ changeId: c.changeId, action: "reject" })
                      }
                    >
                      {stale ? "Conservar mi texto" : "Rechazar"}
                    </button>
                    <button
                      data-choice="edit"
                      disabled={!current}
                      aria-pressed={choice?.action === "edit"}
                      onClick={() =>
                        choose({
                          changeId: c.changeId,
                          action: "edit",
                          newContent: edits.current.get(c.changeId) ?? editable,
                        })
                      }
                    >
                      <Icon name="pencil" size={15} />{" "}
                      {stale ? "Combinar manualmente" : "Editar"}
                    </button>
                  </div>
                  {choice?.action === "edit" && (
                    <label>
                      Resultado manual
                      <textarea
                        className="manual-result"
                        rows={3}
                        value={textOf(choice.newContent)}
                        onChange={(e) =>
                          choose({
                            ...choice,
                            newContent: replaceText(
                              choice.newContent,
                              e.target.value,
                            ),
                          })
                        }
                      />
                    </label>
                  )}
                </fieldset>
              ) : (
                result && (
                  <Fragment
                    title="Resultado confirmado"
                    block={final.get(id)?.block}
                  />
                )
              )}
            </section>
          );
        })}
        {!split && (
          <>
            {props.references}
            {controls}
          </>
        )}
        {preview && !rejecting && (
          <div tabIndex={-1} ref={anchor} className="merged-preview">
            <div className="preview-title">
              <h2>Así quedaría en {props.nextRevision}</h2>
              <button
                disabled={busy}
                onClick={() => {
                  setPreview(undefined);
                  document.querySelector(".review")?.scrollIntoView();
                }}
              >
                <Icon name="pencil" size={15} /> Revisar decisiones
              </button>
            </div>
            <p>
              Revisa el resultado completo antes de guardar. Se conservará{" "}
              {label(head)} en el historial.
            </p>
            {outline(preview.snapshot.sections).map(
              ({ section: s, number }) => (
                <section className="sheet" key={s.sectionId}>
                  {!s.isBody && (
                    <h2>
                      <small>{number}</small>
                      {s.title}
                    </h2>
                  )}
                  {s.blocks.map((b) => (
                    <ReadBlock key={b.blockId} block={b} />
                  ))}
                </section>
              ),
            )}
            {!split && save}
          </div>
        )}
      </div>
      {split && (
        <div
          role="complementary"
          aria-label="Decisiones de la propuesta"
          className="decision-column"
        >
          <div className="decision-title">
            <Icon name={p.origin === "ai" ? "mentor" : "pencil"} size={22} />
            <h2>{origin}</h2>
            <button
              title="Cerrar propuesta"
              aria-label="Cerrar propuesta"
              disabled={busy}
              onClick={props.leave}
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="decision-parts">
            <div className="label">
              {changes.length === 1
                ? "Un cambio para revisar"
                : changes.length + " cambios para revisar"}
            </div>
            {changes.map((c, index) => {
              const choice = choices[c.changeId];
              const accepted = choice && choice.action !== "reject";
              const title =
                original.get(c.targetBlockId)?.section.title || "Texto libre";
              return (
                <button
                  className="decision-part"
                  key={c.changeId}
                  disabled={busy}
                  aria-pressed={!!accepted}
                  aria-label={`${index + 1}. ${title}. ${c.reason} · ${choice ? outcomes[choice.action] : "Sin decidir"}`}
                  aria-controls={"review-" + index}
                  onClick={() => {
                    choose({
                      action: accepted ? "reject" : "accept",
                      changeId: c.changeId,
                    });
                    document
                      .getElementById("review-" + index)
                      ?.scrollIntoView({ block: "nearest" });
                  }}
                >
                  <span aria-hidden="true">
                    {accepted ? "✓" : choice ? "−" : ""}
                  </span>
                  <span>
                    <strong>
                      {index + 1}. {title}
                    </strong>
                    <small>{c.reason}</small>
                  </span>
                </button>
              );
            })}
            {props.references}
          </div>
          {controls}
        </div>
      )}
    </>
  );
}
