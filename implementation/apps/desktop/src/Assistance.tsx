import {
  useLayoutEffect,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Icon } from "./WorkspaceIcon";
import { Paragraph } from "./MathText";
import { outline } from "./editor";
import { call, key } from "./api";
import type {
  Intervention,
  Section,
  ProviderInfo,
  ProviderName,
  Proposal,
} from "./contracts.generated";

import {
  type Selection,
  type Operation,
  type Mode,
  type Depth,
  modes,
  depthNames,
  containsSelection,
  composeInstruction,
  preferredDepth,
  answerExcerpt,
  instructionLimit,
  lengthOf,
  pauseRequested,
  questionOf,
} from "./mentor";
import "./mentor.css";
export type { Selection } from "./mentor";

const names: Record<ProviderName, string> = {
  openai: "OpenAI · GPT",
  anthropic: "Anthropic · Claude",
  gemini: "Google · Gemini",
  fixture: "Prueba determinista",
  invalid: "Prueba de respuesta inválida",
  offline: "Prueba sin conexión",
  limited: "Prueba de capacidad limitada",
};
const variables: Partial<Record<ProviderName, string>> = {
  openai: "OPENAI_API_KEY",
  anthropic: "ANTHROPIC_API_KEY",
  gemini: "GEMINI_API_KEY",
};
const issues: Record<NonNullable<Intervention["errorCode"]>, string> = {
  permission:
    "El servicio denegó el acceso. Revisa los permisos del proyecto y la disponibilidad regional.",
  rateLimit: "Demasiadas solicitudes. Espera antes de realizar otra consulta.",
  incomplete:
    "La respuesta quedó incompleta. Puedes pedir un cambio más breve.",
  rejected:
    "El servicio rechazó la solicitud. Revisa el fragmento y la configuración antes de volver a enviarlo.",
  context:
    "El contenido supera el límite del servicio. Selecciona un fragmento más breve.",
  parameter:
    "El servicio rechazó un parámetro. Comprueba la configuración del adaptador.",
  model:
    "El modelo indicado no está disponible para este proyecto. Comprueba su vigencia y los permisos de la clave.",
  invalid: "Respuesta inválida. Se descartó sin cambiar el cuaderno.",
  unsupported: "El proveedor no admite esta operación o configuración.",
  unavailable: "El proveedor no está disponible. Puedes seguir editando.",
  credentials: "Revisa la clave y los permisos del proveedor.",
  quota: "Se alcanzó un límite de uso o de saldo. Revisa tu cuenta.",
  interrupted: "Solicitud interrumpida. No se reenviará automáticamente.",
};
export function Modal({
  title,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      className={wide ? "lab-dialog map-dialog" : "lab-dialog"}
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="row dialog-title">
        <h2>{title}</h2>
        <button onClick={onClose} aria-label="Cerrar">
          Cerrar
        </button>
      </div>
      {children}
    </dialog>
  );
}

const symbols = {
  auto: "M10 3c0 7-1 8-8 8 7 0 8 1 8 9 0-8 1-9 8-9-7 0-8-1-8-8Zm9-2v6m-3-3h6",
  assisted: "M8 16c0-3-4-3-4-8a8 8 0 0 1 16 0c0 5-4 5-4 8ZM9 20h6",
  together:
    "M5 3h14a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H9l-6 3L2 6a3 3 0 0 1 3-3ZM7 9h10M7 13h5",
  supervised: "m4 12 5 5L20 6",
  independent: "M2 22 6 9l6-2 5 5-2 6zM12 7l3-5 7 7-5 3M2 22l8-8",
  down: "m6 9 6 6 6-6",
  back: "m10 5-7 7 7 7M3 12h18",
  send: "m5 10 7-7 7 7M12 3v18",
  quote: "M9 6H3v5h6c0 4-2 6-5 6m17-11h-6v5h6c0 4-2 6-5 6",
  attachment:
    "m20 11-8 8a6 6 0 0 1-9-8l9-9a4.5 4.5 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l8-8",
  shield: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6",
  resume: "M7 4v16l12-8z",
  pause: "M8 4v16m8-16v16",
  info: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v6m0-10v.5",
};
function SymbolIcon({
  name,
  size = 17,
}: {
  name: keyof typeof symbols;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={symbols[name]} />
    </svg>
  );
}
function ModePicker({
  mode,
  change,
}: {
  mode: Mode;
  change: (mode: Mode) => void;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) {
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    }
  }
  useEffect(() => {
    const dismiss = (e: PointerEvent) => {
      if (menu.current && !menu.current.contains(e.target as Node))
        menu.current.open = false;
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  return (
    <details
      className="mentor-mode"
      ref={menu}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          e.currentTarget.open = false;
      }}
    >
      <summary title="Participación del mentor">
        <SymbolIcon name={mode} />
        {modes[mode].name}
        <SymbolIcon name="down" size={14} />
      </summary>
      <div>
        <h3>Participación del mentor</h3>
        {(Object.keys(modes) as Mode[]).map((id) => (
          <button
            key={id}
            data-mode={id}
            aria-pressed={id === mode}
            onClick={() => {
              change(id);
              close();
            }}
          >
            <SymbolIcon name={id} size={18} />
            <span>
              {modes[id].name}
              <small>{modes[id].description}</small>
            </span>
            {id === mode && <SymbolIcon name="supervised" />}
          </button>
        ))}
        <p>Puedes cambiar de preferencia en cualquier momento.</p>
      </div>
    </details>
  );
}

function Turn({
  item,
  latest,
  blocked,
  cancel,
  review,
  prepare,
  cite,
}: {
  item: Intervention;
  latest: boolean;
  blocked: boolean;
  cancel: () => void;
  review: () => void;
  prepare?: () => void;
  cite?: () => void;
}) {
  const [details, expand] = useState(false);
  return (
    <section
      className={latest ? "answer mentor-turn" : "mentor-turn"}
      data-result={item.status}
      data-provider={item.provider}
    >
      <div className="mentor-question">
        {questionOf(item.instruction) ||
          (item.operation === "explainContent"
            ? "Explicar el fragmento"
            : "Proponer un cambio")}
      </div>
      <div className="mentor-byline">
        <Icon name="mentor" size={19} />
        {item.operation === "explainContent" ? "Mentor" : "Propuesta"}
        <small>{names[item.provider]}</small>
      </div>
      {item.status === "running" && (
        <>
          <p role="status">Esperando respuesta… Puedes seguir escribiendo.</p>
          <button disabled={blocked} onClick={cancel}>
            Cancelar consulta
          </button>
          <small>
            Al cancelar se descarta la respuesta. El proveedor podría haber
            recibido la consulta.
          </small>
        </>
      )}
      {item.status === "cancelled" && <p>Consulta cancelada.</p>}
      {item.errorCode && (
        <p className="warning" role="status">
          {issues[item.errorCode]}
        </p>
      )}
      {item.text && (
        <div className="answer-content">
          <Paragraph text={item.text} />
        </div>
      )}
      <div className="mentor-actions">
        {item.proposalId && (
          <button className="mentor-link" disabled={blocked} onClick={review}>
            <Icon name="compare" size={16} />
            Revisar propuesta
          </button>
        )}
        {prepare && (
          <button
            className="mentor-link follow-up"
            disabled={blocked}
            onClick={prepare}
          >
            <Icon name="pencil" size={16} />
            Preparar un cambio
          </button>
        )}
        {cite && (
          <button
            title="Citar la respuesta en mi pregunta"
            aria-label="Citar la respuesta en mi pregunta"
            disabled={blocked}
            onClick={cite}
          >
            <SymbolIcon name="quote" />
          </button>
        )}
        <button
          title="Ver contexto y procedencia"
          aria-label="Ver contexto y procedencia"
          aria-expanded={details}
          onClick={() => expand(!details)}
        >
          <SymbolIcon name="info" />
        </button>
      </div>
      <div className="mentor-provenance" hidden={!details}>
        <small>
          {new Date(item.createdAt).toLocaleString("es-PE")} · {item.model}
        </small>
        <p className="mentor-source">{item.fragment}</p>
        <strong>Instrucción enviada</strong>
        <p className="mentor-source" data-instruction>
          {item.instruction}
        </p>
        {item.reason && <p>{item.reason}</p>}
        {item.text && (
          <details>
            <summary>Respuesta original</summary>
            <p className="mentor-source">{item.text}</p>
          </details>
        )}
        <code>
          Revisión {item.baseRevisionId.slice(0, 8)} · {item.instructionVersion}{" "}
          · {item.interventionId}
        </code>
      </div>
    </section>
  );
}

function dayLabel(date: Date) {
  const today = new Date();
  if (date.toDateString() === today.toDateString()) return "Hoy";
  today.setDate(today.getDate() - 1);
  return date.toDateString() === today.toDateString()
    ? "Ayer"
    : date.toLocaleDateString("es-PE", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
}
function ConversationList({
  records,
  open,
  revisionLabel,
  onVersions,
}: {
  records: Intervention[];
  open: (item: Intervention) => void;
  revisionLabel: (id: string) => string;
  onVersions?: () => void;
}) {
  const [term, search] = useState("");
  const matches = records.filter((item) =>
    [questionOf(item.instruction), item.fragment, item.text].some((value) =>
      value?.toLowerCase().includes(term.trim().toLowerCase()),
    ),
  );
  return (
    <>
      <label className="mentor-search">
        <Icon name="search" size={16} />
        <input
          type="search"
          value={term}
          placeholder="Buscar en conversaciones"
          aria-label="Buscar en conversaciones"
          onChange={(e) => search(e.target.value)}
        />
      </label>
      <div className="mentor-list">
        {!matches.length && (
          <p>
            {records.length ? "Sin coincidencias." : "Aún no hay consultas."}
          </p>
        )}
        {matches.map((item, index) => {
          const date = new Date(item.createdAt);
          const day = dayLabel(date);
          const proposal = item.operation === "proposeRevision";
          const status =
            item.status === "completed"
              ? proposal
                ? "Propuesta"
                : "Explicación"
              : item.status === "failed"
                ? "Sin respuesta"
                : item.status === "cancelled"
                  ? "Cancelada"
                  : "En curso";
          return (
            <div key={item.interventionId}>
              {!index ||
              day !== dayLabel(new Date(matches[index - 1].createdAt)) ? (
                <h3>{day}</h3>
              ) : null}
              <button onClick={() => open(item)}>
                <SymbolIcon name={proposal ? "independent" : "together"} />
                <span>
                  <strong>{item.fragment}</strong>
                  <span>{questionOf(item.instruction)}</span>
                  <small>
                    {date.toLocaleTimeString("es-PE", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })}{" "}
                    · {status} · {revisionLabel(item.baseRevisionId)}
                  </small>
                </span>
              </button>
            </div>
          );
        })}
      </div>
      {onVersions && (
        <div className="mentor-versions">
          <button onClick={onVersions}>
            <Icon name="clock" />
            Ver versiones del cuaderno
          </button>
        </div>
      )}
    </>
  );
}
function contextTitle(section: Section, index: number) {
  const previous = section.blocks[index - 1];
  if (previous?.type === "heading" && previous.content.text.trim()) {
    return previous.content.text;
  }
  return section.title || "Párrafo " + (index + 1);
}

export function Assistance({
  notebookId,
  baseRevisionId,
  selection: initial,
  save,
  saving,
  failure,
  sections,
  records,
  onChange,
  onClose,
  onReview,
  locked,
  revisionNumbers,
  onVersions,
  onResume,
  onQuote,
  visible = true,
}: {
  notebookId: string;
  baseRevisionId?: string;
  save?: () => void;
  saving: boolean;
  failure: string;
  selection?: Selection;
  sections: Section[];
  records: Intervention[];
  onChange: (item: Intervention) => void;
  onClose: () => void;
  onReview: (proposal: Proposal) => void;
  locked: boolean;
  revisionNumbers?: ReadonlyMap<string, number>;
  onVersions?: () => void;
  onResume?: () => void;
  onQuote?: (value?: Selection) => void;
  visible?: boolean;
}) {
  function revisionLabel(id: string) {
    const number = revisionNumbers?.get(id);
    return number == null ? "Revisión " + id.slice(0, 8) : "R" + number;
  }
  const [scope, showScope] = useState(false);
  const scopePanel = useRef<HTMLDivElement>(null);
  const [providers, setProviders] = useState<ProviderInfo[]>([]);
  const [provider, choose] = useState<ProviderName>("openai");
  const [operation, setOperation] = useState<Operation>("explainContent");
  const [mode, setMode] = useState<Mode>("auto");
  const [depth, setDepth] = useState<Depth>("auto");
  const [question, write] = useState("");
  const [excerpt, quote] = useState("");
  const [selection, pick] = useState<Selection | undefined>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState("");
  const [paused, pause] = useState(false);
  const [history, showHistory] = useState(false);
  const [thread, setThread] = useState<string[]>([]);
  const stream = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const pending = useRef<{ fingerprint: string; id: string } | undefined>(
    undefined,
  );
  const choices = useMemo(
    () =>
      outline(sections).flatMap(({ section, number }) =>
        section.blocks.flatMap((b, i) =>
          b.type === "paragraph" && b.content.text.trim()
            ? [
                {
                  title: contextTitle(section, i),
                  label: [
                    section.title &&
                      [number, section.title.slice(0, 46)]
                        .filter(Boolean)
                        .join(" "),
                    "Párrafo " + (i + 1),
                    b.content.text.slice(0, 48),
                  ]
                    .filter(Boolean)
                    .join(" · "),
                  value: {
                    targetBlockId: b.blockId,
                    start: 0,
                    fragment: b.content.text,
                  },
                },
              ]
            : [],
        ),
      ),
    [sections],
  );
  const target = selection ?? choices[0]?.value;
  const valid =
    target && choices.some((c) => containsSelection(c.value, target));
  useLayoutEffect(() => {
    onQuote?.(visible && !history && valid ? selection : undefined);
    return () => onQuote?.(undefined);
  }, [visible, history, valid, selection, onQuote]);
  const index = choices.findIndex(
    (c) =>
      c.value.targetBlockId === target?.targetBlockId &&
      target.start === 0 &&
      target.fragment === c.value.fragment,
  );
  const running = records.find((r) => r.status === "running");
  const current = providers.find((p) => p.provider === provider);
  const length = lengthOf(target?.fragment ?? "");
  const nextDepth = preferredDepth(question, depth);
  const instruction = composeInstruction(
    mode,
    nextDepth,
    operation,
    question,
    excerpt,
  );
  const total = lengthOf(instruction);
  const visibleTurns = records
    .filter(
      (item) =>
        thread.includes(item.interventionId) || item.status === "running",
    )
    .reverse();
  const latest = visibleTurns.at(-1);
  const authorizedData =
    baseRevisionId && target && current && valid
      ? {
          notebookId,
          baseRevisionId,
          targetBlockId: target.targetBlockId,
          start: target.start,
          fragment: target.fragment,
          provider,
          operation,
          instruction,
          authorized: true as const,
        }
      : undefined;
  const fingerprint = authorizedData
    ? JSON.stringify([authorizedData, current?.model, mode, depth])
    : "";
  const allowed = !!(
    visible &&
    scope &&
    !paused &&
    !busy &&
    !locked &&
    !running &&
    current?.configured &&
    length <= 4000 &&
    total <= instructionLimit &&
    authorizedData &&
    (!current.remote || consent === fingerprint)
  );
  useEffect(() => {
    if (!visible) return;
    let here = true;
    void call("get_providers", {})
      .then((data) => {
        if (here) setProviders(data.providers);
      })
      .catch((e) => {
        if (here) setError(String(e));
      });
    return () => {
      here = false;
    };
  }, [visible]);
  useEffect(() => {
    setConsent("");
  }, [visible, locked, scope, fingerprint]);
  useEffect(() => {
    showScope(false);
  }, [visible, history, locked, initial]);
  useEffect(() => {
    if (!scope) return;
    const close = (event: PointerEvent | FocusEvent) => {
      if (!scopePanel.current?.contains(event.target as Node)) showScope(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        showScope(false);
        input.current?.focus();
      }
    };
    scopePanel.current?.focus();
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", escape);
    };
  }, [scope]);
  useLayoutEffect(() => {
    if (!visible) return;
    showHistory(false);
    if (
      initial &&
      (initial.targetBlockId !== selection?.targetBlockId ||
        initial.start !== selection.start ||
        initial.fragment !== selection.fragment)
    )
      changeTarget(initial);
  }, [visible, initial]);
  useEffect(() => {
    quote("");
    setThread([]);
    setOperation("explainContent");
    setDepth("auto");
  }, [baseRevisionId]);
  useEffect(() => {
    if (!visible || history || !stream.current) return;
    const box = stream.current;
    const last = box.querySelector<HTMLElement>(".answer");
    if (last) box.scrollTop = last.offsetTop - 8;
  }, [visible, history, latest?.interventionId, latest?.status]);
  useEffect(() => {
    const field = input.current;
    if (!visible || !field) return;
    field.style.height = "auto";
    field.style.height = field.scrollHeight + "px";
  }, [question, visible, history, paused, locked, baseRevisionId]);

  async function run(work: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  }
  function changeTarget(next: Selection | undefined) {
    pick(next);
    quote("");
    setConsent("");
    setThread([]);
    setDepth("auto");
    setOperation("explainContent");
  }
  function prepare(action: Operation, text: string) {
    setOperation(action);
    setConsent("");
    write((draft) =>
      draft.trim() && !draft.endsWith(text)
        ? draft.trimEnd() + "\n" + text
        : draft.trim() || text,
    );
    requestAnimationFrame(() => input.current?.focus());
  }
  function clear() {
    showHistory(false);
    setConsent("");
    quote("");
    write("");
    setThread([]);
    setOperation("explainContent");
    setDepth("auto");
    pause(false);
    setError("");
  }
  function useReply(item: Intervention, asProposal = false) {
    showHistory(false);
    pause(false);
    quote("");
    setConsent("");
    setOperation("explainContent");
    setError("");
    setThread([item.interventionId]);
    if (
      item.baseRevisionId !== baseRevisionId ||
      !choices.some((c) => containsSelection(c.value, item))
    )
      return;
    pick({
      targetBlockId: item.targetBlockId,
      start: item.start,
      fragment: item.fragment,
    });
    choose(item.provider);
    quote(answerExcerpt(item));
    if (asProposal)
      prepare(
        "proposeRevision",
        "Propón un cambio mínimo. Contrasta estas observaciones con el fragmento y descarta las infundadas.",
      );
  }
  function cancel(item: Intervention) {
    void run(async () =>
      onChange(
        await call("cancel_assistance", {
          notebookId,
          requestId: key(),
          interventionId: item.interventionId,
        }),
      ),
    );
  }
  function wait() {
    setConsent("");
    pause(true);
    if (onResume && document.getElementById("resume-mentor")) onClose();
    if (running) cancel(running);
  }
  function start() {
    if (pauseRequested(question)) {
      wait();
      write("");
      return;
    }
    showScope(true);
  }
  function send() {
    if (pauseRequested(question)) {
      wait();
      write("");
      return;
    }
    if (!allowed || !authorizedData) return;
    setConsent("");
    if (pending.current?.fingerprint !== fingerprint)
      pending.current = { fingerprint, id: key() };
    const requestId = pending.current.id;
    void run(async () => {
      const item = await call("request_assistance", {
        ...authorizedData,
        requestId,
      });
      pending.current = undefined;
      showScope(false);
      requestAnimationFrame(() => input.current?.focus());
      quote("");
      write("");
      setDepth(nextDepth);
      setOperation("explainContent");
      setThread((ids) => [...ids, item.interventionId]);
      onChange(item);
    });
  }

  const attachment = choices.find(
    (c) => c.value.targetBlockId === target?.targetBlockId,
  );
  const canAsk = !!(
    target &&
    choices.length &&
    !locked &&
    baseRevisionId &&
    !paused
  );
  const resumeSlot =
    onResume && !visible ? document.getElementById("resume-mentor") : null;
  const pausedBar = (
    <div className="mentor-paused">
      <span>
        <SymbolIcon name="pause" />
        Mentor en pausa
      </span>
      <button
        onClick={() => {
          pause(false);
          if (!visible) onResume?.();
          requestAnimationFrame(() => input.current?.focus());
        }}
      >
        <SymbolIcon name="resume" size={15} />
        Retomar la conversación
      </button>
    </div>
  );
  return (
    <section className="mentor-panel" aria-label="Mentor del cuaderno">
      <div className="mentor-header">
        {history ? (
          <button
            aria-label="Volver al chat"
            onClick={() => showHistory(false)}
          >
            <SymbolIcon name="back" />
          </button>
        ) : (
          <Icon name="mentor" size={24} />
        )}
        <h2>{history ? "Conversaciones" : "Mentor"}</h2>
        {!history && (
          <>
            <button
              onClick={() => {
                setConsent("");
                showHistory(true);
              }}
              aria-label="Historial de consultas"
              title="Historial de consultas"
            >
              <Icon name="clock" />
            </button>
            <button
              aria-label="Nueva consulta"
              title="Nueva consulta"
              disabled={busy || !!running}
              onClick={() => {
                clear();
                requestAnimationFrame(() => input.current?.focus());
              }}
            >
              <Icon name="plus" />
            </button>
          </>
        )}
        <button
          id="close-mentor"
          aria-label="Cerrar mentor"
          title="Cerrar mentor"
          onClick={() => {
            setConsent("");
            onClose();
          }}
        >
          <Icon name="close" />
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      {history ? (
        <ConversationList
          records={records}
          open={useReply}
          revisionLabel={revisionLabel}
          onVersions={onVersions}
        />
      ) : (
        <>
          <div className="mentor-settings">
            <ModePicker mode={mode} change={setMode} />
            <select
              aria-label="Profundidad de la ayuda"
              title="Profundidad de la ayuda"
              value={nextDepth}
              disabled={busy || operation === "proposeRevision"}
              onChange={(e) => setDepth(e.target.value as Depth)}
            >
              {(Object.keys(depthNames) as Depth[]).map((value) => (
                <option key={value} value={value}>
                  {depthNames[value]}
                </option>
              ))}
            </select>
          </div>
          {target && choices.length > 0 && (
            <div className="lab-form mentor-selection">
              <SymbolIcon name="quote" />
              <div>
                <strong>
                  {attachment?.title ?? "Selección"} ·{" "}
                  {locked || !baseRevisionId
                    ? "Borrador"
                    : revisionLabel(baseRevisionId)}
                </strong>
                {valid ? (
                  <div className="fragment" tabIndex={0}>
                    {target.fragment}
                  </div>
                ) : (
                  <p>El fragmento cambió. Elige otro párrafo.</p>
                )}
              </div>
            </div>
          )}
          <div className="mentor-stream" ref={stream}>
            {!target || !choices.length ? (
              <p>Escribe un párrafo para consultarlo con el mentor.</p>
            ) : (
              !visibleTurns.length &&
              !paused && (
                <p className="mentor-empty">
                  ¿Qué te gustaría entender o revisar en este fragmento?
                </p>
              )
            )}
            {visibleTurns.map((item) => {
              const canUse =
                item.text &&
                item.baseRevisionId === baseRevisionId &&
                choices.some((c) => containsSelection(c.value, item));
              return (
                <Turn
                  key={item.interventionId}
                  item={item}
                  latest={item === latest}
                  blocked={
                    busy || (item.status !== "running" && (locked || !!running))
                  }
                  cancel={() => cancel(item)}
                  review={() =>
                    void run(async () =>
                      onReview(
                        await call("get_proposal", {
                          notebookId,
                          proposalId: item.proposalId!,
                        }),
                      ),
                    )
                  }
                  prepare={
                    canUse && item.operation === "explainContent"
                      ? () => useReply(item, true)
                      : undefined
                  }
                  cite={
                    canUse &&
                    item.targetBlockId === target?.targetBlockId &&
                    item.fragment === target.fragment
                      ? () => {
                          quote(answerExcerpt(item));
                          input.current?.focus();
                        }
                      : undefined
                  }
                />
              );
            })}
            {latest && latest.baseRevisionId !== baseRevisionId && (
              <p>
                La consulta pertenece a otra revisión. Una nueva pregunta usará
                la selección actual.
              </p>
            )}
          </div>
          {paused ? (
            resumeSlot ? (
              createPortal(pausedBar, resumeSlot)
            ) : (
              pausedBar
            )
          ) : locked || !baseRevisionId ? (
            <div className="mentor-locked">
              {failure && <p role="alert">{failure}</p>}
              {save && target ? (
                <>
                  <p>
                    Guarda el texto para vincular la consulta a esta revisión.
                    El envío se confirma después.
                  </p>
                  <button
                    id="save-and-ask"
                    disabled={saving}
                    className="primary"
                    onClick={save}
                  >
                    Guardar revisión y preparar consulta
                  </button>
                </>
              ) : (
                <p>
                  {saving
                    ? "Guardando…"
                    : "Vuelve a la edición actual y guarda el texto para consultar."}
                </p>
              )}
            </div>
          ) : (
            canAsk &&
            target && (
              <fieldset className="lab-form mentor-compose" disabled={busy}>
                <div className="mentor-quick">
                  <button
                    onClick={() => {
                      const steps = nextDepth === "hint";
                      setDepth(steps ? "steps" : "hint");
                      prepare(
                        "explainContent",
                        steps
                          ? "Explícame paso a paso."
                          : "Dame solo una pista.",
                      );
                    }}
                  >
                    {nextDepth === "hint" ? "Paso a paso" : "Una pista"}
                  </button>
                  <button onClick={wait}>Déjame probar</button>
                  {!latest && (
                    <button
                      id="check-reasoning"
                      onClick={() =>
                        prepare(
                          "explainContent",
                          "Revisa mi razonamiento y sus supuestos. Propón una comprobación.",
                        )
                      }
                    >
                      Revisar
                    </button>
                  )}
                </div>
                <div className="mentor-entry">
                  {excerpt && (
                    <div className="mentor-citation">
                      <button onClick={() => showScope(true)}>
                        <SymbolIcon name="quote" />
                        Cita de la respuesta
                      </button>
                      <button
                        aria-label="Quitar cita"
                        title="Quitar cita"
                        onClick={() => quote("")}
                      >
                        <Icon name="close" size={15} />
                      </button>
                    </div>
                  )}
                  <textarea
                    ref={input}
                    rows={2}
                    value={question}
                    aria-label="Mensaje al mentor"
                    placeholder="Pregúntame algo…"
                    onChange={(e) => {
                      setConsent("");
                      write(e.target.value);
                    }}
                    onKeyDown={(e) => {
                      if (
                        e.key === "Enter" &&
                        !e.shiftKey &&
                        !e.nativeEvent.isComposing
                      ) {
                        e.preventDefault();
                        start();
                      }
                    }}
                  />
                  <div className="mentor-controls">
                    <button
                      id="mentor-attachment"
                      onClick={() => showScope(true)}
                      title="Fragmento, proveedor y permisos"
                      aria-expanded={scope}
                    >
                      <SymbolIcon name="attachment" />
                      {valid ? "1 fragmento" : "Elegir texto"}
                    </button>
                    <button
                      id="prepare-assistance"
                      className="primary"
                      title="Revisar antes de enviar"
                      aria-label="Revisar antes de enviar"
                      onClick={start}
                    >
                      {pauseRequested(question) ? (
                        <>
                          <SymbolIcon name="pause" />
                          Pausar
                        </>
                      ) : (
                        <>
                          <SymbolIcon name="send" size={16} />
                          {operation === "proposeRevision"
                            ? "Proponer"
                            : "Enviar"}
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <div
                  className="mentor-scope"
                  ref={scopePanel}
                  role="dialog"
                  aria-label="Revisar envío"
                  tabIndex={-1}
                  hidden={!scope}
                >
                  <h3>
                    <SymbolIcon name="shield" size={20} />
                    Revisar envío
                  </h3>
                  <div className="mentor-scope-scroll">
                    <p>
                      Se compartirá el fragmento elegido y tu instrucción. El
                      historial se conserva en este equipo.
                    </p>
                    <label>
                      Fragmento
                      <select
                        id="context"
                        aria-label="Fragmento de la consulta"
                        value={valid ? index : -1}
                        onChange={(e) =>
                          changeTarget(choices[Number(e.target.value)]?.value)
                        }
                      >
                        {index < 0 && (
                          <option value="-1" disabled>
                            {valid ? "Texto seleccionado" : "Elige un párrafo"}
                          </option>
                        )}
                        {choices.map((c, i) => (
                          <option key={c.value.targetBlockId} value={i}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    {length > 4000 && (
                      <p role="alert">
                        Elige hasta 4000 caracteres del párrafo.
                      </p>
                    )}
                    <label>
                      Acción
                      <select
                        id="assistance-action"
                        aria-label="Acción del mentor"
                        value={operation}
                        onChange={(e) =>
                          setOperation(e.target.value as Operation)
                        }
                      >
                        <option value="explainContent">Conversar</option>
                        <option value="proposeRevision">Proponer cambio</option>
                      </select>
                    </label>
                    <label>
                      Proveedor
                      <select
                        id="provider"
                        value={provider}
                        aria-label="Proveedor de IA"
                        onChange={(e) => {
                          quote("");
                          choose(e.target.value as ProviderName);
                        }}
                      >
                        {[true, false].map((remote) => (
                          <optgroup
                            key={String(remote)}
                            label={
                              remote
                                ? "Servicios externos"
                                : "Pruebas sin IA ni red"
                            }
                          >
                            {providers
                              .filter((p) => p.remote === remote)
                              .map((p) => (
                                <option key={p.provider} value={p.provider}>
                                  {names[p.provider]}
                                </option>
                              ))}
                          </optgroup>
                        ))}
                      </select>
                    </label>
                    {current && <small>Modelo · {current.model}</small>}
                    {excerpt && (
                      <div className="mentor-excerpt">
                        <label>
                          Cita de la respuesta anterior
                          <textarea
                            rows={3}
                            value={excerpt}
                            onChange={(e) => quote(e.target.value)}
                          />
                        </label>
                        <button
                          className="mentor-link"
                          onClick={() => quote("")}
                        >
                          Quitar cita
                        </button>
                      </div>
                    )}
                    <details>
                      <summary>
                        Ver contexto e instrucción · {total} /{" "}
                        {instructionLimit}
                      </summary>
                      <div className="mentor-source">{instruction}</div>
                      <strong>Fragmento · {length} / 4000</strong>
                      <div className="mentor-source">{target.fragment}</div>
                      <small>
                        El proveedor recibe también la consigna de U-MindFlow.
                      </small>
                    </details>
                    {total > instructionLimit && (
                      <p role="alert">
                        Acorta la pregunta o la cita en{" "}
                        {total - instructionLimit} caracteres.
                      </p>
                    )}
                  </div>
                  {current &&
                    (current.remote ? (
                      current.configured ? (
                        <label className="consent">
                          <input
                            type="checkbox"
                            disabled={!fingerprint}
                            checked={!!fingerprint && consent === fingerprint}
                            onChange={(e) =>
                              setConsent(e.target.checked ? fingerprint : "")
                            }
                          />
                          Autorizo este envío a {names[provider]} y su posible
                          coste.
                        </label>
                      ) : (
                        <p className="warning">
                          Falta {variables[provider]}. Configúrala en el entorno
                          antes de abrir la aplicación. No pegues la clave aquí.
                        </p>
                      )
                    ) : (
                      <small>
                        Simulación sin IA, red ni coste.
                        {operation === "proposeRevision" && !current.canRevise
                          ? " Esta prueba devuelve una capacidad no admitida."
                          : ""}
                      </small>
                    ))}
                  <div className="mentor-confirm">
                    <button
                      onClick={() => {
                        showScope(false);
                        input.current?.focus();
                      }}
                    >
                      Volver
                    </button>
                    <button
                      id="send-assistance"
                      className="primary"
                      disabled={!allowed}
                      onClick={send}
                    >
                      {current?.remote ? "Enviar" : "Ejecutar prueba"}
                    </button>
                  </div>
                </div>
              </fieldset>
            )
          )}
        </>
      )}
    </section>
  );
}
