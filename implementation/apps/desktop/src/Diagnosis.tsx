import { useEffect, useState } from "react";
import { call, key } from "./api";
import { Paragraph, MathText } from "./MathText";
import { Modal } from "./Assistance";
import type { Attempt, Diagnosis, Contrast } from "./contracts.generated";

const outcomes = {
  convention: "Otro punto de partida",
  procedure: "Un paso que conviene revisar",
  slip: "Posible errata o cálculo intermedio",
  inconclusive: "La causa sigue abierta",
};
const help = {
  yes: "Con ayuda",
  no: "Sin otra ayuda",
  unknown: "Ayuda sin especificar",
};
const date = (value: string) =>
  new Date(value).toLocaleString("es", {
    dateStyle: "medium",
    timeStyle: "short",
  });

export function Investigation({
  initial,
  attempt,
  back,
  closing,
  revision,
}: {
  initial: Diagnosis;
  attempt: Attempt;
  back: () => void;
  closing: { current: (() => void) | null };
  revision: string;
}) {
  const [report, update] = useState(initial);
  const [first, chooseFirst] = useState<Contrast["first"]>();
  const [second, chooseSecond] = useState<Contrast["second"]>();
  const [consulted, read] = useState(false);
  const [helpUsed, aid] = useState<Contrast["helpUsed"]>("unknown");
  const [reflection, write] = useState("");
  const [busy, wait] = useState(false);
  const [error, fail] = useState("");
  const [editing, edit] = useState(!initial.contrasts.length);
  const [discard, warn] = useState(false);
  const evidence = attempt.entries.find((e) => e.entryId === report.evidenceId);
  const last = report.contrasts.at(-1);
  function leave() {
    if (busy) return;
    if (first || second || reflection.trim() || helpUsed !== "unknown") {
      warn(true);
      document.querySelector(".inquiry")?.closest("dialog")?.scrollTo(0, 0);
    } else back();
  }
  useEffect(() => {
    closing.current = leave;
    return () => {
      closing.current = null;
    };
  });
  async function save() {
    if (!first || !second || busy) return;
    wait(true);
    fail("");
    try {
      const next = await call("answer_contrast", {
        notebookId: report.notebookId,
        attemptId: report.attemptId,
        assessmentId: report.assessmentId,
        diagnosisId: report.diagnosisId,
        expectedContrasts: report.contrasts.length,
        requestId: key(),
        first,
        second,
        helpUsed,
        consulted,
        reflection,
      });
      update(next);
      edit(false);
      chooseFirst(undefined);
      chooseSecond(undefined);
      write("");
      aid("unknown");
      warn(false);
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>(".interpretation")?.focus(),
      );
    } catch (e) {
      fail(String(e));
    } finally {
      wait(false);
    }
  }
  function record(c: Contrast) {
    return (
      <div className="finding" data-outcome={c.outcome}>
        <h3>{outcomes[c.outcome]}</h3>
        <p>{c.reason}</p>
        {c.reflection && <blockquote>{c.reflection}</blockquote>}
        <small>
          {date(c.createdAt)} · {help[c.helpUsed]}
          {c.consulted ? " · Fundamento consultado" : ""}
        </small>
        <details>
          <summary>Mis elecciones</summary>
          {report.questions.map((q, i) => {
            const choice = i === 0 ? c.first : c.second;
            return (
              <p key={i}>
                <MathText text={q.prompt} />{" "}
                <strong>
                  <MathText
                    text={choice === "unknown" ? "No lo sé" : q[choice]}
                  />
                </strong>
              </p>
            );
          })}
        </details>
      </div>
    );
  }
  return (
    <Modal wide title="Explorar la discrepancia" onClose={leave}>
      {discard && (
        <div role="alert">
          Aún no se ha guardado el contraste.{" "}
          <button onClick={() => warn(false)}>Seguir aquí</button>{" "}
          <button onClick={back}>Descartar y volver</button>
        </div>
      )}
      <div className="inquiry">
        <div className="origin">
          <div className="study-eyebrow">Intento original · {revision}</div>
          <h3>{attempt.activity.title}</h3>
          <Paragraph text={attempt.activity.prompt} />
          {evidence?.response && (
            <>
              <h4>Tu respuesta en ese paso</h4>
              <Paragraph
                text={[evidence.response.answer, evidence.response.reasoning]
                  .filter(Boolean)
                  .join("\n")}
              />
            </>
          )}
          <h4>Lo observado</h4>
          <Paragraph text={report.observation} />
          {report.hypotheses.length > 0 && (
            <details>
              <summary>Explicaciones posibles</summary>
              <ul>
                {report.hypotheses.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </details>
          )}
          <button className="back-attempt" onClick={leave}>
            ← Volver al intento original
          </button>
        </div>
        <div>
          {last && (
            <section className="interpretation" tabIndex={-1}>
              <div className="study-eyebrow">
                Interpretación provisional · {report.contrasts.length}
              </div>
              {record(last)}
              <p className="qualifier">
                La regla solo compara tus elecciones. Tu explicación se conserva
                por separado y la valoración original sigue disponible.
              </p>
              {report.contrasts.length > 1 && (
                <details>
                  <summary>
                    Contrastes anteriores ({report.contrasts.length - 1})
                  </summary>
                  {report.contrasts
                    .slice(0, -1)
                    .reverse()
                    .map((c) => (
                      <div key={c.contrastId}>{record(c)}</div>
                    ))}
                </details>
              )}
              {!editing && report.contrasts.length < 64 && (
                <button onClick={() => edit(true)}>
                  Revisar con otro contraste
                </button>
              )}
            </section>
          )}
          {!report.questions.length ? (
            <>
              <h3>Falta evidencia para distinguir causas</h3>
              <p>
                Revisa la respuesta original. Puedes añadir una objeción a la
                valoración o iniciar otro intento.
              </p>
            </>
          ) : (
            <>
              {editing && (
                <fieldset disabled={busy} className="contrast">
                  <legend>
                    {last ? "Volver a contrastar" : "Reconstruye dos pasos"}
                  </legend>
                  <p>
                    Usa el procedimiento que seguiste. Si no lo recuerdas,
                    puedes indicarlo.
                  </p>
                  {report.questions.map((q, i) => (
                    <fieldset key={i}>
                      <legend>
                        <MathText text={q.prompt} />
                      </legend>
                      <div>
                        {(["a", "b", "unknown"] as const).map((v) => (
                          <label key={v}>
                            <input
                              type="radio"
                              name={i ? "second" : "first"}
                              value={v}
                              checked={(i ? second : first) === v}
                              onChange={() =>
                                i ? chooseSecond(v) : chooseFirst(v)
                              }
                            />
                            <MathText
                              text={v === "unknown" ? "No lo sé" : q[v]}
                            />
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ))}
                </fieldset>
              )}
              <details
                className="foundation"
                onToggle={(e) => {
                  if (e.currentTarget.open) read(true);
                }}
              >
                <summary>Revisar el fundamento</summary>
                <Paragraph text={report.foundation} />
              </details>
              {editing && (
                <div className="contrast-end">
                  <label>
                    Mi interpretación (opcional)
                    <textarea
                      maxLength={2000}
                      rows={2}
                      value={reflection}
                      disabled={busy}
                      onChange={(e) => write(e.target.value)}
                      placeholder="¿Qué paso cambiarías o qué duda te queda?"
                    />
                  </label>
                  <div className="row">
                    <select
                      aria-label="Otra ayuda en el contraste"
                      disabled={busy}
                      value={helpUsed}
                      onChange={(e) =>
                        aid(e.target.value as Contrast["helpUsed"])
                      }
                    >
                      {Object.entries(help).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v}
                        </option>
                      ))}
                    </select>
                    <button
                      className="primary"
                      id="answer-contrast"
                      disabled={!first || !second || busy}
                      onClick={() => void save()}
                    >
                      Guardar y contrastar
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
      </div>
    </Modal>
  );
}
