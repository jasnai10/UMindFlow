import { useState } from "react";
import { call, key } from "./api";
import type { Block, ProposalChange, Snapshot } from "./contracts.generated";
import { withText, format, outline, source } from "./editor";
import type { PanelProps } from "./ProposalPanel";

type Entry = {
  changeId: string;
  remove: boolean;
  text: string;
  reason: string;
  requires: string;
};
export function ComposeProposal({
  snapshot,
  head,
  busy,
  run,
  requestId,
  onResult,
  onDirty,
}: PanelProps & { snapshot: Snapshot }) {
  const [selected, setSelected] = useState<Record<string, Entry>>({});
  const [simulate, setSimulate] = useState(false);
  const items = outline(snapshot.sections).flatMap(({ number, section }) =>
    section.blocks.map((block, i) => ({
      block,
      caption: number + " " + section.title + " · Bloque " + (i + 1),
    })),
  );
  const chosen = items.filter(({ block }) => selected[block.blockId]);
  const valid =
    chosen.length > 0 &&
    chosen.length <= 32 &&
    (simulate ||
      chosen.every(({ block }) => {
        const entry = selected[block.blockId];
        return (
          entry.remove ||
          (entry.text !== source(block) &&
            (!format(block).startsWith("h") || !entry.text.includes("\n")))
        );
      }));
  function change(block: Block, patch: Partial<Entry> | null) {
    const next = { ...selected };
    const id = block.blockId;
    if (patch)
      next[id] = {
        ...(next[id] ?? {
          changeId: key(),
          remove: false,
          text: source(block),
          reason: "",
          requires: "",
        }),
        ...patch,
      };
    else {
      const old = next[id].changeId;
      delete next[id];
      for (const [k, v] of Object.entries(next))
        if (v.requires === old) next[k] = { ...v, requires: "" };
    }
    setSelected(next);
    onDirty(Object.keys(next).length > 0);
  }
  function create() {
    const scope = { notebookId: snapshot.notebookId, baseRevisionId: head };
    const changes = chosen.map(({ block }): ProposalChange => {
      const entry = selected[block.blockId];
      const props = {
        changeId: entry.changeId,
        targetBlockId: block.blockId,
        requiredChangeIds: entry.requires ? [entry.requires] : [],
        reason:
          entry.reason.trim() ||
          (entry.remove
            ? "Retirada propuesta por el autor."
            : "Edición propuesta por el autor."),
      };
      return entry.remove
        ? { ...props, operation: "removeBlock" }
        : {
            ...props,
            operation: "replaceBlock",
            newContent: withText(block, entry.text),
          };
    });
    const payload = simulate
      ? {
          ...scope,
          origin: "simulation" as const,
          targetBlockIds: chosen.map((i) => i.block.blockId) as [
            string,
            ...string[],
          ],
        }
      : {
          ...scope,
          origin: "manual" as const,
          changes: changes as [ProposalChange, ...ProposalChange[]],
        };
    void run(async () => {
      const result = await call("request_proposal", {
        ...payload,
        requestId: requestId(payload),
      });
      await onResult(result);
    });
  }
  return (
    <>
      <div className="mode">
        <button
          disabled={busy}
          aria-pressed={!simulate}
          onClick={() => setSimulate(false)}
        >
          Preparar cambios
        </button>
        <button
          disabled={busy}
          aria-pressed={simulate}
          id="simulate"
          onClick={() => setSimulate(true)}
        >
          Simular respuesta tardía
        </button>
      </div>
      <p>
        {simulate
          ? "Prueba local sin envío de datos. Selecciona los bloques, solicita la propuesta y sigue editando. Pulsa Recibir respuesta cuando quieras contrastarla. Se propondrá retirar el tercer bloque en el orden del cuaderno."
          : "Marca los bloques que quieres revisar. Edita la propuesta o plantea retirar un bloque. El cuaderno seguirá intacto hasta que confirmes el resultado."}
      </p>
      <div className="panel-actions">
        <strong>{chosen.length} de 32 bloques seleccionados</strong>
        <button
          id="submit-proposal"
          className="primary"
          disabled={!valid || busy}
          onClick={create}
        >
          {simulate ? "Solicitar prueba local" : "Guardar propuesta"}
        </button>
      </div>
      {items.length === 0 && (
        <p>Escribe y guarda al menos un bloque para preparar una propuesta.</p>
      )}
      {items.map(({ block, caption }) => {
        const id = block.blockId,
          entry = selected[id];
        return (
          <section key={id} className={"candidate" + (entry ? " checked" : "")}>
            <label className="pick">
              <input
                type="checkbox"
                className="pick-block"
                disabled={busy || (!entry && chosen.length === 32)}
                checked={!!entry}
                onChange={(e) => change(block, e.target.checked ? {} : null)}
              />
              {caption}
            </label>
            <div className="excerpt">{source(block) || "Bloque vacío"}</div>
            {entry && !simulate && (
              <fieldset disabled={busy}>
                <div className="options">
                  <label>
                    <input
                      type="checkbox"
                      className="remove-block"
                      checked={entry.remove}
                      onChange={(e) =>
                        change(block, { remove: e.target.checked })
                      }
                    />{" "}
                    Proponer retirada
                  </label>
                  {chosen.length > 1 && (
                    <label>
                      Requiere{" "}
                      <select
                        value={entry.requires}
                        onChange={(e) =>
                          change(block, { requires: e.target.value })
                        }
                      >
                        <option value="">Ningún otro cambio</option>
                        {chosen.map(
                          ({ block: b }, i) =>
                            b.blockId !== id && (
                              <option
                                key={b.blockId}
                                value={selected[b.blockId].changeId}
                              >
                                Cambio {i + 1}
                              </option>
                            ),
                        )}
                      </select>
                    </label>
                  )}
                </div>
                {!entry.remove && (
                  <label>
                    Texto propuesto
                    <textarea
                      className="suggestion"
                      value={entry.text}
                      onChange={(e) => change(block, { text: e.target.value })}
                      rows={3}
                    />
                  </label>
                )}
                {!entry.remove && entry.text === source(block) && (
                  <p>Escribe una alternativa para este bloque.</p>
                )}
                {format(block).startsWith("h") && entry.text.includes("\n") && (
                  <p>El título admite una sola línea.</p>
                )}
                <input
                  aria-label="Motivo del cambio"
                  placeholder="Motivo del cambio (opcional)"
                  value={entry.reason}
                  onChange={(e) => change(block, { reason: e.target.value })}
                />
              </fieldset>
            )}
          </section>
        );
      })}
    </>
  );
}
