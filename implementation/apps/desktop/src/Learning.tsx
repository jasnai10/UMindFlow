import { useEffect, useState, useRef } from "react";
import { Modal } from "./Assistance";
import { call, key, type Data } from "./api";
import { outline } from "./editor";
import { Investigation } from "./Diagnosis";
import type { Diagnosis } from "./contracts.generated";
import { Paragraph } from "./MathText";
import { ReadBlock } from "./NotebookEditor";
import type {
  Activity,
  Attempt,
  Assessment,
  AttemptEntry,
  AttemptResponse,
  Section,
  Revision,
  AttemptSummary,
} from "./contracts.generated";

const results = {
  supported: "Coincide con el criterio",
  discrepancy: "Hay una discrepancia",
  insufficientEvidence: "Información insuficiente",
};
const conditions = {
  unknown: "Sin información",
  noneRecorded: "Sin ayuda interna registrada",
  hint: "Pista entregada",
  solution: "Solución entregada",
};
const criteria = {
  initial: "Primer registro previo a la ayuda",
  final: "Respuesta final",
  sign: "Solo el signo de la respuesta final",
};
const status = { open: "En curso", submitted: "Enviado", ended: "Sin envío" };
const events = {
  response: "Respuesta guardada",
  submitted: "Respuesta enviada",
  ended: "Finalizado sin envío",
  hint: "Pista solicitada y entregada",
  solution: "Solución solicitada y entregada",
  assessment: "Valoración",
  challenge: "Objeción del estudiante",
};
type Help = NonNullable<AttemptEntry["helpUsed"]>;
const helpLabels = { unknown: "Sin declarar", yes: "Sí", no: "No" };
const date = (s: string) =>
  new Date(s).toLocaleString("es-PE", {
    dateStyle: "medium",
    timeStyle: "short",
  });
const empty: AttemptResponse = { answer: "", reasoning: "" };
const lastAnswer = (a: Attempt) =>
  a.entries.filter((e) => e.response).at(-1)?.response ?? empty;

function HelpInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Help;
  onChange: (next: Help) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value as Help)}>
        {Object.entries(helpLabels).map(([k, v]) => (
          <option value={k} key={k}>
            {v}
          </option>
        ))}
      </select>
    </label>
  );
}
function Report({
  a,
  entries,
  onQuestion,
}: {
  a: Assessment;
  entries: AttemptEntry[];
  onQuestion: () => void;
}) {
  const index = entries.findIndex((e) => e.entryId === a.evidenceId);
  return (
    <section className="study-item assessment" data-result={a.result}>
      <div className="study-eyebrow">
        {criteria[a.criterion]} ·{" "}
        {a.evaluatorType === "rule" ? "Regla local" : "Autoevaluación"} ·{" "}
        {a.criterionVersion}
      </div>
      <h3>{results[a.result]}</h3>
      <strong>{a.capability}</strong>
      <Paragraph text={a.rationale} />
      <p>{a.limits}</p>
      <small>
        {conditions[a.assistance]}
        {index >= 0 ? " · Paso " + (index + 1) : ""} · {date(a.createdAt)}
      </small>
      <button className="link" onClick={onQuestion}>
        Cuestionar esta valoración
      </button>
      {entries
        .filter((e) => e.assessmentId === a.assessmentId)
        .map((e) => (
          <p className="provider-note" key={e.entryId}>
            Tu objeción · {e.text}
          </p>
        ))}
    </section>
  );
}
function Timeline({ entries }: { entries: AttemptEntry[] }) {
  return (
    <details className="timeline">
      <summary>Secuencia del intento · {entries.length} pasos</summary>
      <ol>
        {entries.map((e) => (
          <li key={e.entryId}>
            <strong>{events[e.kind]}</strong> ·{" "}
            <small>{date(e.createdAt)}</small>
            {e.response?.performedAt && (
              <p>
                Respuesta elaborada el {date(e.response.performedAt)} según el
                estudiante.
              </p>
            )}
            {e.response && (
              <>
                <Paragraph text={e.response.answer} />
                <Paragraph text={e.response.reasoning} />
              </>
            )}
            {e.text && <Paragraph text={e.text} />}
            {e.assessment && (
              <p>
                {results[e.assessment.result]} ·{" "}
                {criteria[e.assessment.criterion]}
              </p>
            )}
            {e.externalHelp && (
              <p>
                Ayuda externa · {helpLabels[e.externalHelp]} · Uso de ayuda
                interna · {helpLabels[e.helpUsed ?? "unknown"]}
              </p>
            )}
          </li>
        ))}
      </ol>
    </details>
  );
}

export function Learning({
  book,
  history,
  initial,
  onClose,
  closing,
}: {
  book: Data<"get_notebook">;
  history: Revision[];
  initial?: string;
  onClose: () => void;
  closing: { current: (() => void) | null };
}) {
  const notebookId = book.notebookId;
  const sections = outline(book.snapshot?.sections ?? []);
  const [section, chooseSection] = useState(
    initial ?? sections[0]?.section.sectionId,
  );
  const [catalog, setCatalog] = useState<Activity[]>([]);
  const [template, choose] = useState<Activity["template"]>("explain");
  const [profile, update] = useState<AttemptSummary[]>([]);
  const [attempt, show] = useState<Attempt>();
  const [diagnosis, inspect] = useState<Diagnosis>();
  const [original, read] = useState<Section>();
  const [draft, write] = useState(empty);
  const [question, ask] = useState("");
  const [timestamp, setTime] = useState("");
  const [help, used] = useState<Help>("unknown");
  const [external, setExternal] = useState<Help>("unknown");
  const [busy, setBusy] = useState(false);
  const [error, fail] = useState("");
  const [challenge, target] = useState("");
  const [objection, object] = useState("");
  const [rationale, explain] = useState("");
  const [self, rate] = useState<Assessment["result"]>("insufficientEvidence");
  const [solution, confirm] = useState(false);
  const [discard, setDiscard] = useState<(() => void) | null>(null);
  const [ending, end] = useState(false);
  const popup = useRef<HTMLDivElement>(null);
  const scroll = () =>
    requestAnimationFrame(() =>
      popup.current?.closest("dialog")?.scrollTo({ top: 0 }),
    );
  const task = catalog.find((c) => c.template === template);
  const response: AttemptResponse = timestamp
    ? { ...draft, performedAt: new Date(timestamp).toISOString() }
    : draft;
  const filled = !!(draft.answer.trim() || draft.reasoning.trim());
  const previous = attempt && lastAnswer(attempt);
  const dirty = !!(
    question.trim() ||
    objection.trim() ||
    rationale.trim() ||
    (attempt?.status === "open" &&
      filled &&
      (response.answer !== previous?.answer ||
        response.reasoning !== previous.reasoning ||
        response.performedAt !== previous.performedAt))
  );
  const events = attempt?.entries ?? [];
  const shownHint = events.some((e) => e.kind === "hint");
  const shownSolution = events.some((e) => e.kind === "solution");
  const summaries = events
    .flatMap((e) => (e.assessment ? [e.assessment] : []))
    .reverse();
  const sent = events.find((e) => e.kind === "submitted");
  const revision = (id: string) =>
    "R" + (history.length - history.findIndex((r) => r.revisionId === id));
  const known = profile.filter((a) => a.assessments > 0).length;
  const changes = () => ({
    notebookId,
    attemptId: attempt!.attemptId,
    expectedEntries: events.length,
    requestId: key(),
  });

  function leave(next: () => void) {
    if (busy) return;
    if (dirty) {
      setDiscard(() => next);
      scroll();
    } else next();
  }
  useEffect(() => {
    if (diagnosis) return;
    closing.current = () => leave(onClose);
    return () => {
      closing.current = null;
    };
  });
  async function refresh() {
    update((await call("get_learning_profile", { notebookId })).attempts);
  }
  async function run(work: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    fail("");
    try {
      await work();
    } catch (e) {
      fail(e instanceof Error ? e.message : String(e));
      scroll();
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void run(async () => {
      const { activities } = await call("list_activities", {});
      await refresh();
      setCatalog(activities);
    });
  }, [notebookId]);
  function clear() {
    show(undefined);
    read(undefined);
    write(empty);
    ask("");
    setTime("");
    object("");
    target("");
    explain("");
    rate("insufficientEvidence");
    confirm(false);
    end(false);
    used("unknown");
    setExternal("unknown");
    fail("");
    scroll();
  }
  async function enter(a: Attempt) {
    clear();
    show(a);
    chooseSection(a.sectionId);
    choose(a.activity.template);
    const prev = lastAnswer(a);
    write({ answer: prev.answer, reasoning: prev.reasoning });
    if (prev.performedAt) {
      const when = new Date(prev.performedAt);
      setTime(
        new Date(when.getTime() - when.getTimezoneOffset() * 60000)
          .toISOString()
          .slice(0, 16),
      );
    }
    const revision = await call("get_revision", {
      notebookId,
      revisionId: a.revisionId,
    });
    read(revision.snapshot.sections.find((s) => s.sectionId === a.sectionId));
    await refresh();
  }
  function step(work: () => Promise<Attempt>) {
    void run(async () => {
      const next = await work();
      show(next);
      confirm(false);
      end(false);
      if (next.entries.at(-1)?.kind === "challenge") {
        object("");
        target("");
      }
      if (next.entries.at(-1)?.assessment?.evaluatorType === "self")
        explain("");
      if (next.status !== "open") scroll();
      await refresh();
    });
  }
  function request(kind: "hint" | "solution") {
    step(() =>
      call("request_hint", {
        ...changes(),
        kind,
        ...(filled ? { response } : {}),
      }),
    );
  }
  function finish(send: boolean) {
    step(() =>
      call("submit_attempt", {
        ...changes(),
        helpUsed: help,
        externalHelp: external,
        ...(send ? { response } : {}),
      }),
    );
  }
  function assess(criterion: Assessment["criterion"], declare = false) {
    step(() =>
      call("assess_attempt", {
        ...changes(),
        criterion,
        ...(declare ? { selfReview: { result: self, rationale } } : {}),
      }),
    );
  }
  if (diagnosis && attempt)
    return (
      <Investigation
        initial={diagnosis}
        attempt={attempt}
        revision={revision(attempt.revisionId)}
        closing={closing}
        back={() => {
          inspect(undefined);
          scroll();
        }}
      />
    );
  return (
    <Modal title="Ponerme a prueba" wide onClose={() => leave(onClose)}>
      <div ref={popup}>
        {discard && (
          <div role="alert">
            Hay texto sin guardar en esta actividad. Puedes volver y guardarlo
            antes de salir.
            <div className="chips">
              <button onClick={() => setDiscard(null)}>
                Volver al intento
              </button>
              <button
                onClick={() => {
                  setDiscard(null);
                  discard();
                }}
              >
                Descartar este borrador
              </button>
            </div>
          </div>
        )}
        {error && <div role="alert">{error}</div>}
        <div className="study-grid">
          <div className="study-rail">
            <div className="study-eyebrow">Mi perfil · {book.title}</div>
            <h3>
              {known
                ? known === 1
                  ? "1 intento valorado"
                  : known + " intentos valorados"
                : "Sin valoraciones"}
            </h3>
            <p>
              {profile.length
                ? "Los resultados corresponden a cada actividad."
                : "Las ediciones del cuaderno no acreditan comprensión. Empieza con una pregunta."}
            </p>
            <button
              id="new-activity"
              disabled={busy || !attempt}
              onClick={() =>
                leave(() => {
                  clear();
                  if (!sections.some((s) => s.section.sectionId === section))
                    chooseSection(sections[0]?.section.sectionId);
                })
              }
            >
              + Nueva actividad
            </button>
            {profile.map((a) => (
              <button
                className="study-link"
                key={a.attemptId}
                data-attempt={a.status}
                aria-pressed={a.attemptId === attempt?.attemptId}
                disabled={busy}
                onClick={() =>
                  leave(
                    () =>
                      void run(async () =>
                        enter(
                          await call("get_attempt", {
                            notebookId,
                            attemptId: a.attemptId,
                          }),
                        ),
                      ),
                  )
                }
              >
                <strong>{a.activity.title}</strong>
                <small>
                  {a.sectionTitle} · {revision(a.revisionId)}
                </small>
                {status[a.status]}
                {a.assessments > 0 &&
                  (a.assessments === 1
                    ? " · 1 valoración"
                    : " · " + a.assessments + " valoraciones")}
                <small>{date(a.createdAt)}</small>
              </button>
            ))}
          </div>
          <fieldset
            className="study-pane study-form"
            disabled={busy || !!discard}
          >
            {!attempt ? (
              <>
                <h3 className="study-title">Elige qué quieres comprobar</h3>
                <label>
                  Sección guardada · {revision(book.headRevisionId!)}
                  <select
                    id="activity-section"
                    value={section}
                    onChange={(e) => chooseSection(e.target.value)}
                  >
                    {sections.map((s) => (
                      <option
                        key={s.section.sectionId}
                        value={s.section.sectionId}
                      >
                        {s.number} {s.section.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Actividad
                  <select
                    id="activity-template"
                    value={template}
                    onChange={(e) => {
                      const next = e.target.value as Activity["template"];
                      leave(() => {
                        ask("");
                        choose(next);
                      });
                    }}
                  >
                    {catalog.map((a) => (
                      <option key={a.template} value={a.template}>
                        {a.title}
                      </option>
                    ))}
                  </select>
                </label>
                {task && (
                  <>
                    <div className="provider-note">
                      <strong>{task.capability}</strong>
                      <p>{task.criterion}</p>
                    </div>
                    {template === "explain" ? (
                      <label>
                        Tu pregunta, si quieres cambiar la consigna
                        <textarea
                          value={question}
                          placeholder={task.prompt}
                          rows={4}
                          maxLength={1200}
                          onChange={(e) => ask(e.target.value)}
                        />
                      </label>
                    ) : (
                      <Paragraph text={task.prompt} />
                    )}
                    <p>
                      Las pistas son opcionales. La actividad se guarda en este
                      equipo y funciona sin conexión.
                    </p>
                    <button
                      className="primary"
                      id="start-activity"
                      disabled={
                        !sections.some((s) => s.section.sectionId === section)
                      }
                      onClick={() =>
                        void run(async () =>
                          enter(
                            await call("start_activity", {
                              notebookId,
                              revisionId: book.headRevisionId!,
                              requestId: key(),
                              sectionId: section,
                              template,
                              ...(template === "explain" && question.trim()
                                ? { question }
                                : {}),
                            }),
                          ),
                        )
                      }
                    >
                      Empezar sin ayuda
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <div className="study-eyebrow">
                  {revision(attempt.revisionId)} · {attempt.sectionTitle} ·{" "}
                  {status[attempt.status]}
                </div>
                <div className="question-body">
                  <h3 className="study-title">{attempt.activity.title}</h3>
                  <Paragraph text={attempt.activity.prompt} />
                </div>
                {attempt.status === "open" ? (
                  <>
                    <label>
                      {attempt.activity.answerLabel}
                      <textarea
                        id="activity-answer"
                        maxLength={4000}
                        rows={attempt.activity.template === "explain" ? 5 : 1}
                        value={draft.answer}
                        onChange={(e) =>
                          write({ ...draft, answer: e.target.value })
                        }
                        placeholder={
                          attempt.activity.template === "explain"
                            ? "Desarrolla tu idea…"
                            : "Escribe solo el número con su signo"
                        }
                      />
                    </label>
                    <label>
                      Razonamiento
                      <textarea
                        id="activity-reasoning"
                        maxLength={8000}
                        rows={3}
                        value={draft.reasoning}
                        onChange={(e) =>
                          write({ ...draft, reasoning: e.target.value })
                        }
                        placeholder="¿Cómo llegaste a esa respuesta?"
                      />
                    </label>
                    <div className="chips">
                      <button
                        id="save-response"
                        disabled={!filled || !dirty}
                        onClick={() =>
                          step(() =>
                            call("record_response", { ...changes(), response }),
                          )
                        }
                      >
                        Guardar avance
                      </button>
                      {!shownHint && !shownSolution && (
                        <button id="hint" onClick={() => request("hint")}>
                          Pedir pista
                        </button>
                      )}
                      {attempt.activity.template !== "explain" &&
                        !shownSolution && (
                          <button
                            className="link"
                            onClick={() => confirm(!solution)}
                          >
                            Ver solución
                          </button>
                        )}
                    </div>
                    {solution && (
                      <div className="provider-note">
                        Abrir la solución quedará registrado. Se guardará lo que
                        hayas escrito.
                        <div className="chips">
                          <button onClick={() => request("solution")}>
                            Mostrar solución completa
                          </button>
                          <button onClick={() => confirm(false)}>
                            Seguir pensando
                          </button>
                        </div>
                      </div>
                    )}
                    {events
                      .filter((e) => e.kind === "hint" || e.kind === "solution")
                      .map((e) => (
                        <div
                          key={e.entryId}
                          className="provider-note"
                          data-help={e.kind}
                        >
                          <strong>
                            {e.kind === "hint" ? "Pista" : "Solución"}
                          </strong>
                          <Paragraph text={e.text!} />
                        </div>
                      ))}
                    <small role="status">
                      {dirty
                        ? "Borrador sin guardar. Al pedir ayuda se conserva la respuesta previa."
                        : events.length
                          ? "Avance guardado en el equipo. Puedes continuar después."
                          : "Puedes guardar avances y retomarlos después."}
                    </small>
                    <details>
                      <summary>Condiciones de la respuesta</summary>
                      <label>
                        Fecha original si respondiste antes de registrarla
                        <input
                          type="datetime-local"
                          value={timestamp}
                          onChange={(e) => setTime(e.target.value)}
                        />
                      </label>
                      <HelpInput
                        label="¿Usaste ayuda externa?"
                        value={external}
                        onChange={setExternal}
                      />
                      {(shownHint || shownSolution) && (
                        <HelpInput
                          label="¿Usaste la ayuda entregada?"
                          value={help}
                          onChange={used}
                        />
                      )}
                    </details>
                    <div className="chips">
                      <button
                        id="submit-attempt"
                        className="primary"
                        disabled={!filled}
                        onClick={() => finish(true)}
                      >
                        Enviar respuesta
                      </button>
                      <button className="link" onClick={() => end(!ending)}>
                        Terminar sin enviar
                      </button>
                    </div>
                    {ending && (
                      <div className="provider-note">
                        Se conservarán los avances guardados. El texto sin
                        guardar se perderá.
                        <div className="chips">
                          <button onClick={() => finish(false)}>
                            Cerrar sin respuesta final
                          </button>
                          <button onClick={() => end(false)}>Cancelar</button>
                        </div>
                      </div>
                    )}
                  </>
                ) : attempt.status === "ended" ? (
                  <p>
                    El intento terminó sin respuesta final. No hay evidencia
                    suficiente para valorar el resultado.
                  </p>
                ) : (
                  <>
                    {sent?.response && (
                      <div className="provider-note">
                        <strong>Tu respuesta final</strong>
                        <Paragraph text={sent.response.answer} />
                        <Paragraph text={sent.response.reasoning} />
                      </div>
                    )}
                    <p>{attempt.activity.criterion}</p>
                    <div className="chips">
                      {!summaries.some((a) => a.criterion === "final") && (
                        <button
                          className="primary"
                          id="assess"
                          onClick={() => assess("final")}
                        >
                          Valorar respuesta final
                        </button>
                      )}
                      {!summaries.some((a) => a.criterion === "initial") && (
                        <button id="reassess" onClick={() => assess("initial")}>
                          Valorar primer registro sin pista
                        </button>
                      )}
                      {["potential", "angular", "fourier"].includes(
                        attempt.activity.template,
                      ) &&
                        !summaries.some((a) => a.criterion === "sign") && (
                          <button
                            id="check-sign"
                            onClick={() => assess("sign")}
                          >
                            Contrastar solo el signo
                          </button>
                        )}
                    </div>
                    {attempt.activity.template === "explain" && (
                      <details>
                        <summary>Registrar autoevaluación</summary>
                        <label>
                          Resultado
                          <select
                            value={self}
                            onChange={(e) =>
                              rate(e.target.value as Assessment["result"])
                            }
                          >
                            {Object.entries(results).map(([k, v]) => (
                              <option value={k} key={k}>
                                {v}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label>
                          Fundamento
                          <textarea
                            rows={3}
                            value={rationale}
                            maxLength={2000}
                            onChange={(e) => explain(e.target.value)}
                          />
                        </label>
                        <button
                          disabled={!rationale.trim()}
                          onClick={() => assess("final", true)}
                        >
                          Guardar autoevaluación
                        </button>
                      </details>
                    )}
                    {summaries.map((a) => (
                      <div key={a.assessmentId}>
                        <Report
                          a={a}
                          entries={events}
                          onQuestion={() => {
                            if (challenge !== a.assessmentId) {
                              if (objection.trim()) {
                                setDiscard(() => () => {
                                  object("");
                                  target(a.assessmentId);
                                });
                                scroll();
                              } else target(a.assessmentId);
                            }
                          }}
                        />
                        {a.result !== "supported" && (
                          <button
                            className="explore"
                            data-assessment={a.assessmentId}
                            onClick={() =>
                              void run(async () => {
                                const ctx = {
                                  notebookId,
                                  attemptId: attempt.attemptId,
                                  assessmentId: a.assessmentId,
                                };
                                const existing = await call(
                                  "get_diagnosis",
                                  ctx,
                                );
                                inspect(
                                  existing.diagnosis ??
                                    (await call("diagnose_attempt", {
                                      requestId: key(),
                                      ...ctx,
                                    })),
                                );
                                scroll();
                              })
                            }
                          >
                            {a.result === "discrepancy"
                              ? "Explorar la discrepancia"
                              : "Revisar la evidencia"}
                          </button>
                        )}
                        {challenge === a.assessmentId && (
                          <>
                            <label>
                              ¿Qué debería revisarse?
                              <textarea
                                rows={2}
                                value={objection}
                                maxLength={2000}
                                onChange={(e) => object(e.target.value)}
                              />
                            </label>
                            <button
                              disabled={!objection.trim()}
                              onClick={() =>
                                step(() =>
                                  call("challenge_assessment", {
                                    ...changes(),
                                    assessmentId: challenge,
                                    text: objection,
                                  }),
                                )
                              }
                            >
                              Guardar objeción
                            </button>
                          </>
                        )}
                      </div>
                    ))}
                  </>
                )}
                {events.length > 0 && <Timeline entries={events} />}
                {original && (
                  <details>
                    <summary>
                      Sección de origen · {revision(attempt.revisionId)}
                      {book.headRevisionId !== attempt.revisionId &&
                        " · El cuaderno tiene cambios posteriores"}
                    </summary>
                    <div className="source-copy">
                      {original.blocks.map((b) => (
                        <ReadBlock key={b.blockId} block={b} />
                      ))}
                    </div>
                  </details>
                )}
                <small>
                  Actividad {attempt.activity.version} ·{" "}
                  {date(attempt.createdAt)}
                </small>
              </>
            )}
          </fieldset>
        </div>
      </div>
    </Modal>
  );
}
