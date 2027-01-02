import { useEffect, useRef, useState } from "react";
import { Modal } from "./Assistance";
import { key, ExchangeError } from "./api";
import type { LibraryFolder, TrashEntry } from "./contracts.generated";
import {
  folderPaths,
  moveItem,
  removal,
  type LibraryEdit,
  type LibraryAction,
  type BookEntry,
} from "./folders";

export function FolderPicker({
  folders,
  value,
  pick,
  exclude,
  id,
  disabled,
}: {
  folders: LibraryFolder[];
  value: string | null;
  pick: (value: string | null) => void;
  exclude?: string;
  id: string;
  disabled: boolean;
}) {
  return (
    <select
      id={id}
      value={value ?? ""}
      disabled={disabled}
      onChange={(e) => pick(e.target.value || null)}
    >
      <option value="">Sin carpeta</option>
      {Array.from(folderPaths(folders, exclude), ([id, path]) => (
        <option value={id} key={id}>
          {path}
        </option>
      ))}
    </select>
  );
}

function amount(folders: number, books: number) {
  const result = [];
  if (folders)
    result.push(folders === 1 ? "1 subcarpeta" : folders + " subcarpetas");
  if (books) result.push(books === 1 ? "1 cuaderno" : books + " cuadernos");
  return result.join(" y ") || "Carpeta vacía";
}

export function TrashDialog({
  entries,
  paths,
  restore,
  close,
}: {
  entries: TrashEntry[];
  paths: Map<string, string>;
  restore: (entry: TrashEntry) => void;
  close: () => void;
}) {
  return (
    <Modal title="Papelera" onClose={close}>
      <p className="trash-help">
        Puedes recuperar los cuadernos con sus borradores y revisiones. Cada
        carpeta se restaura con todo lo que contenía al eliminarla.
      </p>
      {!entries.length ? (
        <p>La papelera está vacía.</p>
      ) : (
        <ul className="trash-list">
          {entries.map((entry) => (
            <li key={entry.trashId}>
              <div>
                <small>
                  {entry.kind === "folder" ? "Carpeta" : "Cuaderno"} ·{" "}
                  {new Date(entry.deletedAt).toLocaleString("es", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </small>
                <strong>{entry.title}</strong>
                {entry.kind === "folder" && (
                  <span>{amount(entry.folderCount, entry.notebookCount)}</span>
                )}
                <small>
                  {entry.parentId
                    ? (paths.get(entry.parentId) ??
                      "Carpeta de origen en la papelera")
                    : "Sin carpeta"}
                </small>
              </div>
              <button
                aria-label={"Restaurar " + entry.title}
                onClick={() => restore(entry)}
              >
                Restaurar…
              </button>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}

export function FolderDialog({
  action,
  folders,
  books,
  close,
  commit,
}: {
  action: LibraryAction;
  folders: LibraryFolder[];
  books: BookEntry[];
  close: () => void;
  commit: (change: LibraryEdit, requestId: string) => Promise<void>;
}) {
  const mode = action.mode;
  const entry = action.mode === "new" ? undefined : action.entry;
  const folder = entry?.kind !== "notebook";
  const name = folder ? "carpeta" : "cuaderno";
  const initial =
    action.mode === "new" ? action.parentId : action.entry.parentId;
  const missing =
    mode === "restore" &&
    !!initial &&
    !folders.some((f) => f.folderId === initial);
  const [parentId, pick] = useState(missing ? null : initial);
  const [title, setTitle] = useState(entry?.title ?? "");
  const [saving, save] = useState(false);
  const [error, warn] = useState("");
  const receipt = useRef({ data: "", requestId: "" });
  const input = useRef<HTMLInputElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const deleting =
    mode === "delete" && entry ? removal(entry, folders, books) : undefined;
  const editing =
    mode === "new" || mode === "rename" || (mode === "restore" && folder);
  const heading =
    mode === "new"
      ? "Nueva carpeta"
      : {
          delete: "Eliminar",
          rename: "Renombrar",
          move: "Mover",
          restore: "Restaurar",
        }[mode] +
        " " +
        name;
  const submit = {
    delete: "Mover a la papelera",
    rename: "Guardar nombre",
    move: "Mover " + name,
    restore: "Restaurar " + name,
    new: "Crear carpeta",
  }[mode];
  const disabled =
    saving ||
    (editing && !title.trim()) ||
    (mode === "rename" && title.trim() === entry?.title) ||
    (mode === "move" && initial === parentId);
  useEffect(() => {
    if (mode === "delete") cancel.current?.focus();
    else if (editing) {
      input.current?.focus();
      input.current?.select();
    } else document.getElementById("folder-parent")?.focus();
  }, [mode, editing]);

  function mutation(): LibraryEdit {
    const nextTitle = title.trim();
    if (action.mode === "new")
      return { action: "createFolder", title: nextTitle, parentId };
    const {
      itemId,
      title: expectedTitle,
      parentId: expectedParentId,
    } = action.entry;
    if (action.mode === "restore")
      return {
        action: "restoreItem",
        trashId: action.entry.trashId,
        parentId,
        title: folder ? nextTitle : undefined,
      };
    if (action.mode === "delete") return removal(action.entry, folders, books);
    if (action.mode === "move") return moveItem(action.entry, parentId);
    return folder
      ? {
          action: "editFolder",
          folderId: itemId,
          title: nextTitle,
          expectedTitle,
          expectedParentId,
          parentId,
        }
      : {
          action: "renameNotebook",
          notebookId: itemId,
          title: nextTitle,
          expectedTitle,
        };
  }
  async function apply() {
    if (disabled) return;
    const change = mutation();
    const data = JSON.stringify(change);
    if (receipt.current.data !== data)
      receipt.current = { data, requestId: key() };
    save(true);
    warn("");
    try {
      await commit(change, receipt.current.requestId);
    } catch (e) {
      warn(
        e instanceof ExchangeError
          ? e.detail.message
          : e instanceof Error
            ? e.message
            : "No se pudo confirmar el cambio. Vuelve a intentarlo.",
      );
      save(false);
    }
  }
  return (
    <Modal
      title={heading}
      onClose={() => {
        if (!saving) close();
      }}
    >
      <form
        className="folder-form"
        onSubmit={(e) => {
          e.preventDefault();
          void apply();
        }}
      >
        {entry && !editing && (
          <div className="library-subject">
            <strong>{entry.title}</strong>
            {deleting?.action === "trashFolder" && (
              <small>
                {amount(deleting.folderCount, deleting.notebookCount)}
              </small>
            )}
          </div>
        )}
        {deleting && (
          <p>
            {folder
              ? "Esta carpeta y todo su contenido irán a la papelera."
              : "Este cuaderno y sus divisiones irán a la papelera."}{" "}
            Puedes recuperar los borradores, el historial y los vínculos del
            mapa al restaurar.
          </p>
        )}
        {editing && (
          <label>
            {folder ? "Nombre de la carpeta" : "Nombre del cuaderno"}
            <input
              ref={input}
              required
              maxLength={240}
              id="folder-title"
              placeholder={folder ? "Ej. Física o Sexto ciclo" : undefined}
              disabled={saving}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
        )}
        {mode !== "delete" && mode !== "rename" && (
          <label>
            {mode === "new" ? "Dentro de" : "Destino"}
            <FolderPicker
              id="folder-parent"
              value={parentId}
              pick={pick}
              folders={folders}
              disabled={saving}
              exclude={mode === "move" && folder ? entry?.itemId : undefined}
            />
          </label>
        )}
        {missing && (
          <small>
            La carpeta de origen está en la papelera. Puedes recuperar el
            elemento en el primer nivel o elegir otra carpeta.
          </small>
        )}
        {mode === "move" && folder && (
          <small>Se moverán también sus cuadernos y subcarpetas.</small>
        )}
        {mode === "restore" && folder && (
          <small>
            Si ya existe una carpeta con ese nombre, puedes cambiarlo aquí.
          </small>
        )}
        {error && <p role="alert">{error}</p>}
        <div className="folder-controls">
          <button type="button" ref={cancel} disabled={saving} onClick={close}>
            Cancelar
          </button>
          <button
            type="submit"
            id="confirm-folder"
            className={deleting ? "primary danger" : "primary"}
            disabled={disabled}
          >
            {submit}
          </button>
        </div>
      </form>
    </Modal>
  );
}
