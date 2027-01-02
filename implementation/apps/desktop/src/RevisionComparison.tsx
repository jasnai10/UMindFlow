import { titleCSS } from "./titleStyle";
import { useMemo } from "react";
import type { Data } from "./api";
import type { Revision, Section } from "./contracts.generated";
import {
  changedSpan,
  compareSnapshots,
  sameStyle,
  type Difference,
} from "./comparison";
import { Icon } from "./WorkspaceIcon";
import { MathText } from "./MathText";
import { ReadBlock } from "./NotebookEditor";
import "./revisionViews.css";

type Saved = Data<"get_revision">;
export type Pair = [Saved, Saved];

const names = {
  section: "Sección",
  resource: "Recurso",
  layout: "Diseño editorial",
  file: "Archivo",
  folder: "Carpeta",
  paragraph: "Párrafo",
  h1: "Título 1",
  h2: "Título 2",
  h3: "Título 3",
  list: "Lista",
  equation: "Ecuación LaTeX",
  typst: "Ecuación Typst",
  image: "Figura",
  note: "Nota",
};
function description(change: Difference) {
  const section = (change.after ?? change.before)?.kind === "section";
  if (!change.before || !change.after) {
    const kind = (change.before ?? change.after)!.kind;
    const feminine =
      section ||
      ["folder", "equation", "list", "image", "note", "typst"].includes(kind);
    return (
      names[kind] +
      (change.before ? " eliminad" : " añadid") +
      (feminine ? "a" : "o")
    );
  }
  const labels = [];
  if (change.moved) labels.push("Cambio de posición");
  if (change.before.kind !== change.after.kind)
    labels.push("Cambio de formato");
  if (change.before.text !== change.after.text)
    labels.push(section ? "Cambio de título" : "Cambio de texto");
  return labels.join(" · ");
}

export function RevisionBar({
  id,
  title,
  head,
  busy,
  onBack,
}: {
  id: string;
  title: string;
  head: string;
  busy: boolean;
  onBack: () => void;
}) {
  return (
    <nav className="revision-bar" aria-label={title}>
      <button id={id} autoFocus disabled={busy} onClick={onBack}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M9 4l-6 6 6 6M3 10h14" />
        </svg>
        Volver al cuaderno
      </button>
      <span>{title}</span>
      <small>Actual · {head}</small>
    </nav>
  );
}

// Los extremos de una diferencia pueden cortar una fórmula o una marca de
// énfasis. En esos casos mostramos las dos expresiones completas.
export function DifferenceText({
  before,
  after,
  side,
  raw = false,
}: {
  before?: string;
  after?: string;
  side?: "before" | "after";
  raw?: boolean;
}) {
  if (before === after) return raw ? before : <MathText text={before ?? ""} />;
  const rich = !raw && /[\\*$\u005b_]/.test((before ?? "") + (after ?? ""));
  const [prefix, , suffix] = changedSpan(before ?? "", after ?? "");
  const start = rich ? prefix.slice(0, prefix.lastIndexOf("\n") + 1) : prefix;
  const end = rich
    ? suffix.slice(
        suffix.indexOf("\n") === -1 ? suffix.length : suffix.indexOf("\n"),
      )
    : suffix;
  const removed = before?.slice(start.length, before.length - end.length);
  const inserted = after?.slice(start.length, after.length - end.length);
  return (
    <>
      {rich ? <MathText text={start} /> : start}
      {side !== "after" && removed && (
        <del>{rich ? <MathText text={removed} /> : removed}</del>
      )}
      {side !== "before" && inserted && (
        <ins>{rich ? <MathText text={inserted} /> : inserted}</ins>
      )}
      {rich ? <MathText text={end} /> : end}
    </>
  );
}

export function NearbyFigure({
  section,
  id,
}: {
  section: Section;
  id: string;
}) {
  const index = section.blocks.findIndex((b) => b.blockId === id);
  const previous = section.blocks[index - 1];
  const figure =
    previous?.type === "heading" ? section.blocks[index - 2] : previous;
  return (
    <>
      {figure?.type === "image" && <ReadBlock block={figure} />}
      {previous?.type === "heading" && (
        <h3>
          <MathText text={previous.content.text} />
        </h3>
      )}
    </>
  );
}

function Side({
  change,
  side,
  section,
  single,
}: {
  change: Difference;
  side: "before" | "after";
  section?: Section;
  single: boolean;
}) {
  const item = change[side];
  if (!item) return <div className="absent">Ausente en esta revisión</div>;
  if (!change.id.startsWith("block/")) section = undefined;
  const block = section?.blocks[item.position - 1];
  const raw = ["layout", "folder", "file"].includes(item.kind);
  const rich =
    block &&
    (item.kind === "image" ||
      item.kind === "resource" ||
      block.type === "equation" ||
      (block.type === "paragraph" && block.content.styles?.length));
  const diff = (
    <DifferenceText
      before={change.before?.text}
      after={change.after?.text}
      side={side}
      raw={raw || !!rich}
    />
  );
  return (
    <div className={side}>
      {single && section && !section.isBody && (
        <h3 className="section-name">{section.title}</h3>
      )}
      {single && section && block && block.type !== "image" && (
        <NearbyFigure section={section} id={block.blockId} />
      )}
      <div className="change-location">
        {single && section ? "" : item.context + " · "}
        {names[item.kind]} {item.position || ""}
      </div>
      {!sameStyle(change.before?.style, change.after?.style) && (
        <small>
          Formato del título ·{" "}
          {item.style
            ? [
                item.style.font,
                item.style.spacing && "Interlineado " + item.style.spacing,
                item.style.indent && "Sangría " + item.style.indent,
                item.style.size && item.style.size + " pt",
                item.style.color,
                item.style.bold === false
                  ? "Peso normal"
                  : item.style.bold
                    ? "Negrita"
                    : "",
                item.style.italic && "Cursiva",
                item.style.underline && "Subrayado",
                item.style.align &&
                  {
                    left: "Izquierda",
                    center: "Centro",
                    right: "Derecha",
                    justify: "Justificado",
                  }[item.style.align],
              ]
                .filter(Boolean)
                .join(" · ")
            : "Predeterminado"}
        </small>
      )}
      {block && rich ? (
        <>
          <ReadBlock block={block} />
          <details>
            <summary>Ver datos del bloque</summary>
            <pre>{diff}</pre>
          </details>
        </>
      ) : raw ? (
        <pre>{diff}</pre>
      ) : (
        <p style={titleCSS(item.style)}>
          {item.text ? diff : <em>Texto vacío</em>}
        </p>
      )}
    </div>
  );
}

type Props = {
  title: string;
  history: Revision[];
  pair: Pair;
  busy: boolean;
  dirty: boolean;
  onCompare: (from: string, to: string) => void;
  onBack: () => void;
  onHistory?: () => void;
  onRestore?: (revisionId: string) => void;
};

export function RevisionComparison({
  title,
  history,
  pair,
  busy,
  dirty,
  onCompare,
  onBack,
  onHistory,
  onRestore,
}: Props) {
  const differences = useMemo(
    () => compareSnapshots(pair[0].snapshot, pair[1].snapshot),
    [pair],
  );
  const sections = useMemo(
    () =>
      pair.map(
        ({ snapshot }) =>
          new Map(snapshot.sections.map((s) => [s.sectionId, s])),
      ),
    [pair],
  );
  const [from, to] = pair.map((entry) => entry.revision.revisionId);
  const revision = (id: string) =>
    history.length - history.findIndex((r) => r.revisionId === id);
  const older = revision(from) < revision(to) ? from : to;
  const select = (first: boolean) => {
    const value = first ? from : to;
    const label =
      value === history[0].revisionId
        ? "Versión actual"
        : value === older
          ? "Versión anterior"
          : "Versión posterior";
    return (
      <label title={first ? "Desde" : "Hasta"}>
        <span className="revision-chip">R{revision(value)}</span>
        {label} <span aria-hidden="true">⌄</span>
        <select
          aria-label={first ? "Desde" : "Hasta"}
          disabled={busy}
          value={value}
          onChange={(e) =>
            first
              ? onCompare(e.target.value, to)
              : onCompare(from, e.target.value)
          }
        >
          {history.map((r, index) => (
            <option
              key={r.revisionId}
              value={r.revisionId}
              disabled={r.revisionId === (first ? to : from)}
            >
              Revisión {history.length - index}
              {!index ? " · Actual" : ""}
            </option>
          ))}
        </select>
      </label>
    );
  };
  const single = differences.length === 1;
  const only = single
    ? (differences[0].after ?? differences[0].before)
    : undefined;
  const paragraph =
    single &&
    !differences[0].moved &&
    differences[0].before?.kind === "paragraph" &&
    differences[0].after?.kind === "paragraph";
  return (
    <article className="comparison revision-view">
      <RevisionBar
        id="end-compare"
        title="Comparar revisiones"
        head={"R" + history.length}
        busy={busy}
        onBack={onBack}
      />
      <div className="revision-spread">
        <div className="revision-kicker">
          <Icon name="compare" size={16} /> Historial del cuaderno
        </div>
        <h1>Comparar revisiones</h1>
        <p className="revision-lead" role="status">
          {title}
          {only && " / " + only.context} ·{" "}
          {differences.length
            ? paragraph
              ? "1 párrafo modificado"
              : single
                ? "1 diferencia"
                : differences.length + " diferencias"
            : "Las dos revisiones tienen el mismo contenido y orden."}
        </p>
        {dirty && (
          <p className="draft-notice">
            Tu borrador sigue en memoria. Solo se comparan revisiones guardadas.
          </p>
        )}
        <div className="revision-pair">
          <div className="selectors">
            {select(true)}
            <button
              id="swap"
              aria-label="Invertir comparación"
              title="Invertir comparación"
              disabled={busy}
              onClick={() => onCompare(to, from)}
            >
              ⇄
            </button>
            {select(false)}
          </div>
          {differences.map((change) => (
            <section
              className={
                paragraph ? "difference paragraph-comparison" : "difference"
              }
              key={change.id}
            >
              <h2>{description(change)}</h2>
              <div className="sides">
                <Side
                  change={change}
                  side="before"
                  section={sections[0].get(change.before?.parent ?? "")}
                  single={single}
                />
                <Side
                  change={change}
                  side="after"
                  section={sections[1].get(change.after?.parent ?? "")}
                  single={single}
                />
              </div>
            </section>
          ))}
        </div>
        <div className="revision-actions">
          {onHistory && (
            <button disabled={busy} onClick={onHistory}>
              <Icon name="clock" size={16} /> Ver historial
            </button>
          )}
          {onRestore && (
            <button
              className="primary"
              disabled={busy || dirty}
              title={
                dirty
                  ? "Guarda tu borrador para recuperar una revisión"
                  : undefined
              }
              onClick={() => onRestore(older)}
            >
              <Icon name="undo" size={16} /> Recuperar R{revision(older)} como
              nueva
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
