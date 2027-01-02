import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";
import { Modal } from "./Assistance";

type Entry = { id: string; bytes: number; time: number };
type Catalog = {
  backups: Entry[];
  copies: Entry[];
  active: string | null;
  folder: string;
};
type Summary = {
  notebooks: number;
  figures: number;
  revisions: number;
  attempts: number;
  drafts: number;
  relations: number;
  contrasts: number;
  unused: number;
  path?: string;
  id?: string;
};
const count = (n: number, singular: string, plural = singular + "s") =>
  n + " " + (n === 1 ? singular : plural);
const size = (n: number) =>
  n < 1048576
    ? Math.ceil(n / 1024) + " KiB"
    : (n / 1048576).toFixed(1) + " MiB";
const date = (t: number) =>
  new Date(t).toLocaleString("es", { dateStyle: "medium", timeStyle: "short" });

export function Archive({
  onClose,
  available,
  flush,
}: {
  onClose: () => void;
  available: boolean;
  flush: () => Promise<void>;
}) {
  const [catalog, list] = useState<Catalog>();
  const [summary, show] = useState<Summary>();
  const [busy, status] = useState("");
  const [failure, fail] = useState("");
  const [selected, choose] = useState("");
  async function run(label: string, action?: () => Promise<void>) {
    if (busy) return;
    status(label);
    fail("");
    try {
      await action?.();
      const items = await invoke<Catalog>("archive_catalog");
      list(items);
      choose(items.backups[0]?.id ?? "");
    } catch (e) {
      fail(e instanceof Error ? e.message : String(e));
    } finally {
      status("");
    }
  }
  useEffect(() => {
    void run("Buscando copias…");
  }, []);
  function open(id: string) {
    void run("Abriendo otra ventana…", async () => {
      await invoke("open_copy", { id });
    });
  }
  return (
    <Modal
      title="Copias y recuperación"
      onClose={() => {
        if (!busy) onClose();
      }}
    >
      <div className="archives">
        <p>
          Guarda el espacio completo, incluidos los borradores del editor,
          figuras, historial, mapa, consultas y actividades. Funciona sin
          conexión.
        </p>
        <fieldset disabled={!!busy}>
          <div className="archive-action">
            <button
              className="primary"
              id="backup"
              disabled={!available}
              onClick={() =>
                void run("Guardando y verificando…", async () => {
                  show(undefined);
                  await flush();
                  show(await invoke<Summary>("save_archive"));
                })
              }
            >
              Guardar copia en Descargas
            </button>
            <small>
              La copia incluye tus consultas y se guarda sin cifrar. Protégela.
            </small>
          </div>
          {busy && <p role="status">{busy}</p>}
          {failure && <p role="alert">{failure}</p>}
          {summary && (
            <div className="archive-result" role="status">
              <strong>
                {summary.path
                  ? "Copia verificada"
                  : "Espacio recuperado por separado"}
              </strong>
              <p>
                {[
                  count(summary.notebooks, "cuaderno"),
                  count(summary.revisions, "revisión", "revisiones"),
                  count(summary.figures, "figura"),
                  count(summary.relations, "relación", "relaciones"),
                  count(summary.attempts, "intento"),
                  count(summary.contrasts, "contraste"),
                  count(summary.drafts, "borrador", "borradores"),
                ].join(" · ")}
              </p>
              {summary.unused > 0 && (
                <p>
                  {count(summary.unused, "figura")} sin referencia en la copia.
                </p>
              )}
              {summary.path ? (
                <small>{summary.path}</small>
              ) : (
                <button id="open-copy" onClick={() => open(summary.id!)}>
                  Abrir en otra ventana
                </button>
              )}
            </div>
          )}
          <h3>Recuperar sin sobrescribir</h3>
          <p>
            Coloca una copia de confianza en Descargas y conserva su nombre
            original. La aplicación verificará el archivo .umf y creará un
            espacio independiente.
          </p>
          <div className="row">
            <select
              aria-label="Copia de seguridad"
              disabled={!selected}
              value={selected}
              onChange={(e) => choose(e.target.value)}
            >
              {!selected && <option>No hay copias en Descargas</option>}
              {catalog?.backups.map((b) => (
                <option key={b.id} value={b.id}>
                  {date(b.time)} · {size(b.bytes)} · {b.id.slice(0, 8)}
                </option>
              ))}
            </select>
            <button onClick={() => void run("Buscando copias…")}>
              Actualizar
            </button>
          </div>
          <button
            id="restore-copy"
            disabled={!selected}
            onClick={() =>
              void run("Verificando y recuperando…", async () => {
                show(undefined);
                show(
                  await invoke<Summary>("restore_archive", { id: selected }),
                );
              })
            }
          >
            Restaurar en un espacio nuevo
          </button>
          {!!catalog?.copies.length && (
            <>
              <h3>Espacios recuperados</h3>
              {catalog.copies.map((c) => (
                <div className="row" key={c.id}>
                  <span>
                    {date(c.time)} · {c.id.slice(0, 8)}
                  </span>
                  <button
                    disabled={catalog.active === c.id}
                    onClick={() => open(c.id)}
                  >
                    {catalog.active === c.id ? "Abierto aquí" : "Abrir"}
                  </button>
                </div>
              ))}
            </>
          )}
        </fieldset>
      </div>
    </Modal>
  );
}
