import { useEffect, useState } from "react";
import { call } from "./api";
import { RevisionBar } from "./RevisionComparison";
import "./revisionViews.css";
import { ComposeProposal } from "./ComposeProposal";
import { ReviewProposal } from "./ReviewProposal";
import type {
  Proposal,
  Revision,
  Snapshot,
  Intervention,
} from "./contracts.generated";

export const origins: Record<Proposal["origin"], string> = {
  manual: "Manual",
  simulation: "Simulación",
  ai: "IA externa",
  fixture: "Prueba sin IA",
};

export type PanelProps = {
  snapshot: Snapshot;
  head: string;
  busy: boolean;
  run: (work: () => Promise<void>) => Promise<void>;
  requestId: (payload: unknown) => string;
  onDirty: (value: boolean) => void;
  onResult: (proposal: Proposal) => Promise<void>;
};
export const proposalStatus: Record<Proposal["status"], string> = {
  requested: "Respuesta pendiente",
  pending: "Por revisar",
  applied: "Integrada",
  partiallyApplied: "Integración parcial",
  rejected: "Rechazada",
};
export function ProposalPanel(
  props: PanelProps & {
    history: Revision[];
    proposal?: Proposal;
    intervention?: Intervention;
    onBack: () => void;
    dirty: boolean;
  },
) {
  const { proposal: p, head, history, snapshot, onBack, dirty, busy } = props;
  const [discard, setDiscard] = useState(false);
  const [copies, setCopies] = useState<{
    currentId: string;
    base: Snapshot;
    against: Snapshot;
    result?: Snapshot;
  }>();
  const [failure, setFailure] = useState("");
  const against = p?.againstRevisionId ?? head;
  const label = (id: string) =>
    "R" + (history.length - history.findIndex((r) => r.revisionId === id));
  useEffect(() => {
    document.querySelector("main")?.scrollTo(0, 0);
    if (!p) return;
    let live = true;
    const read = async (revisionId: string) =>
      revisionId === head
        ? snapshot
        : (await call("get_revision", { notebookId: p.notebookId, revisionId }))
            .snapshot;
    Promise.all([
      read(p.baseRevisionId),
      read(against),
      p.revisionId ? read(p.revisionId) : undefined,
    ])
      .then(([base, current, result]) => {
        if (live)
          setCopies({ currentId: against, base, against: current, result });
      })
      .catch((e) => {
        if (live) setFailure(String(e));
      });
    return () => {
      live = false;
    };
  }, [p, head, snapshot, against]);
  const conflict = p?.status === "pending" && p.baseRevisionId !== against;
  const split = p?.status === "pending" && !conflict;
  const leave = () => (dirty ? setDiscard(true) : onBack());
  const { intervention } = props;
  const references = p && (
    <details className="provenance">
      <summary>
        {intervention ? "Ver conversación y referencias" : "Ver referencias"}
      </summary>
      <p>
        {p.origin === "simulation"
          ? "Simulación local · Sin proveedor externo"
          : origins[p.origin]}
        {" · "}
        {new Date(p.createdAt).toLocaleString("es-PE")} ·{" "}
        {p.targetBlockIds.length}
        {p.targetBlockIds.length === 1 ? " bloque" : " bloques"}
      </p>
      {intervention && (
        <>
          <p>
            {intervention.provider} · {intervention.model} ·{" "}
            {intervention.instructionVersion}
          </p>
          <strong>Fragmento enviado</strong>
          <div className="fragment">{intervention.fragment}</div>
          <strong>Tu consulta</strong>
          <p>{intervention.instruction}</p>
          {intervention.text && (
            <>
              <strong>Respuesta</strong>
              <p>{intervention.text}</p>
            </>
          )}
        </>
      )}
      <code>Propuesta {p.proposalId}</code>
      <code>Base {p.baseRevisionId}</code>
      {p.interventionId && <code>Intervención {p.interventionId}</code>}
      {p.reconciliationId && <code>Conciliación {p.reconciliationId}</code>}
      {p.againstRevisionId && (
        <code>Revisión examinada {p.againstRevisionId}</code>
      )}
      {p.revisionId && <code>Resultado {p.revisionId}</code>}
    </details>
  );
  return (
    <article
      className={
        "proposal-panel revision-view" + (split ? " split-review" : "")
      }
    >
      <div className="revision-navigation">
        <RevisionBar
          id="back-proposals"
          title={
            !p
              ? "Nueva propuesta"
              : conflict
                ? "Revisión en conflicto"
                : split
                  ? "Revisar propuesta"
                  : proposalStatus[p.status]
          }
          head={label(head)}
          busy={busy}
          onBack={leave}
        />
        {discard && (
          <div role="alert">
            Si vuelves, perderás la selección y los ajustes sin confirmar.{" "}
            <button autoFocus onClick={() => setDiscard(false)}>
              Seguir aquí
            </button>{" "}
            <button disabled={busy} onClick={onBack}>
              Salir sin guardar
            </button>
          </div>
        )}
      </div>
      {!p ? (
        <div className="revision-spread">
          <div className="revision-kicker">
            Nueva propuesta · Base {label(head)}
          </div>
          <h1>Seleccionar bloques</h1>
          <ComposeProposal {...props} />
        </div>
      ) : failure ? (
        <p className="revision-spread" role="alert">
          {failure}
        </p>
      ) : !copies ? (
        <p className="revision-spread" role="status">
          Abriendo revisiones…
        </p>
      ) : (
        <ReviewProposal
          {...props}
          {...copies}
          proposal={p}
          label={label}
          nextRevision={"R" + (history.length + 1)}
          busy={busy || copies.currentId !== against}
          references={references}
          leave={leave}
        />
      )}
    </article>
  );
}
