import { useEffect, useState } from "react";
import { call } from "./api";
import { compareSnapshots } from "./comparison";
import type { Revision, Snapshot } from "./contracts.generated";
import { Icon } from "./WorkspaceIcon";

const dateLabel = new Intl.DateTimeFormat("es-PE", {
  day: "numeric",
  month: "short",
  year: "numeric",
});
const hourLabel = new Intl.DateTimeFormat("es-PE", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function describe(snapshot: Snapshot, previous: Snapshot | undefined) {
  if (!previous)
    return snapshot.sections.find((s) => !s.isBody)?.title || "Primera versión";
  const differences = compareSnapshots(previous, snapshot);
  const first =
    differences.find((d) => d.id.startsWith("block/")) ?? differences[0];
  const item = first?.after ?? first?.before;
  if (!item) return;
  if (
    item.kind === "section" ||
    item.kind === "h1" ||
    item.kind === "h2" ||
    item.kind === "h3"
  )
    return item.text;
  const section = snapshot.sections.find((s) => s.sectionId === item.parent);
  const target =
    section?.blocks.findIndex((b) => "block/" + b.blockId === first.id) ?? -1;
  if (section && target >= 0) {
    if (item.kind === "image") return "Figura · " + item.context;
    if (item.kind === "equation" || item.kind === "typst")
      return "Ecuación · " + item.context;
    for (let i = target - 1; i >= 0; i--) {
      const block = section.blocks[i];
      if (block.type === "heading") return block.content.text;
    }
  }
  return item.context;
}

// Las revisiones no tienen títulos propios. Calculamos una referencia local para
// las más recientes solo al abrir el panel, sin cargar todo el historial.
function useRecentTopics(visible: boolean, history: Revision[]) {
  const [topics, setTopics] = useState(new Map<string, string>());
  useEffect(() => {
    if (!visible) return;
    let closed = false;
    async function read() {
      const recent = history.slice(0, 8);
      const names = new Map<string, string>();
      let previous: Snapshot | undefined;
      for (const row of recent.reverse()) {
        if (closed) return;
        const { snapshot } = await call("get_revision", {
          notebookId: row.notebookId,
          revisionId: row.revisionId,
        });
        if (closed) return;
        if (previous || !row.parentRevisionId) {
          const label = describe(snapshot, previous);
          if (label) names.set(row.revisionId, label);
        }
        previous = snapshot;
      }
      if (!closed) setTopics(names);
    }
    // Un fallo en los rótulos opcionales deja intactos los metadatos del historial.
    void read().catch(() => {
      if (!closed) setTopics(new Map());
    });
    return () => {
      closed = true;
    };
  }, [visible, history]);
  return topics;
}

export function RevisionTimeline({
  history,
  active,
  visible,
  busy,
  locked,
  showIds,
  inspect,
  compare,
  restore,
}: {
  history: Revision[];
  active?: string | null;
  visible: boolean;
  busy: boolean;
  locked: boolean;
  showIds: boolean;
  inspect: (id: string) => void;
  compare: (id: string) => void;
  restore: (id: string) => void;
}) {
  const topics = useRecentTopics(visible, history);
  const today = new Date(),
    yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const current = history.length;
  const target =
    active === history[0]?.revisionId
      ? 1
      : history.findIndex((r) => r.revisionId === active);
  const earlier = history[target];
  return (
    <div hidden={!visible} className="timeline">
      <div className="timeline-scroll">
        {!current && (
          <p>Aquí aparecerán las revisiones que guardes con Ctrl+S.</p>
        )}
        {history.map((r, i) => {
          const at = new Date(r.createdAt);
          const day = dateLabel.format(at);
          const start =
            !i || day !== dateLabel.format(new Date(history[i - 1].createdAt));
          const dayLabel =
            day === dateLabel.format(today)
              ? "Hoy · "
              : day === dateLabel.format(yesterday)
                ? "Ayer · "
                : "";
          const origin =
            r.origin === "restore"
              ? "Restauración"
              : r.origin === "integration"
                ? "Integración de propuesta"
                : "Edición propia";
          return (
            <button
              key={r.revisionId}
              data-revision={r.revisionId}
              aria-current={active === r.revisionId ? "true" : undefined}
              disabled={busy}
              onClick={() => inspect(r.revisionId)}
            >
              {start && (
                <small className="day">
                  {dayLabel}
                  {day}
                </small>
              )}
              <div className="timeline-entry">
                <div className="timeline-number">
                  R{current - i}
                  {!i && <small>Actual</small>}
                  <time dateTime={r.createdAt}>{hourLabel.format(at)}</time>
                </div>
                <strong>
                  {topics.get(r.revisionId) ||
                    (i === current - 1
                      ? "Primera versión"
                      : "Revisión " + (current - i))}
                </strong>
                <small>{origin}</small>
                {showIds && (
                  <code>
                    {r.revisionId}
                    <br />
                    Padre {r.parentRevisionId ?? "—"}
                    {r.restoredFromRevisionId &&
                      " · Fuente " + r.restoredFromRevisionId}
                  </code>
                )}
              </div>
            </button>
          );
        })}
      </div>
      {earlier && (
        <div className="timeline-actions">
          <button
            id="compare"
            disabled={busy}
            onClick={() => compare(earlier.revisionId)}
          >
            <Icon name="compare" size={17} />
            Comparar revisiones
          </button>
          <button
            id="restore"
            disabled={locked}
            onClick={() => restore(earlier.revisionId)}
          >
            <Icon name="undo" size={16} />
            Recuperar R{current - target} como nueva
          </button>
          {locked && !busy && (
            <small>Guarda los cambios para recuperar una revisión.</small>
          )}
        </div>
      )}
    </div>
  );
}
