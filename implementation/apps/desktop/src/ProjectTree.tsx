import { putFigure, FigureContext } from "./Figure";
import { useContext, useEffect, useRef, useState } from "react";
import type { PageLayout, ProjectEntry } from "./contracts.generated";
import type { Draft } from "./editor";
import { createEntry, relocate, nameOf, parentOf } from "./files";
import { extensions } from "./project";
import { Icon } from "./WorkspaceIcon";
import "./fileExplorer.css";
type Action = "file" | "folder" | "rename" | "delete";
export function ProjectTree({
  layout,
  draft,
  active,
  select,
  busy,
  change,
  run,
}: {
  run: (work: () => Promise<void>) => Promise<void>;
  layout: PageLayout;
  draft: Draft;
  active: string;
  select: (path: string) => void;
  busy: boolean;
  change: (d: Draft) => void;
}) {
  const notebookId = useContext(FigureContext);
  const upload = useRef<HTMLInputElement>(null);
  const explorer = useRef<HTMLElement>(null);
  const newMenu = useRef<HTMLDetailsElement>(null);
  const [collapsed, fold] = useState(() => new Set<string>());
  const [chosen, choose] = useState("");
  const [editing, start] = useState<Action>();
  const [path, write] = useState("");
  const [error, warn] = useState("");
  const entries = layout.entries ?? [];
  const item = entries.find((e) => e.path === chosen);
  const parent =
    item?.kind === "folder" ? item.path : parentOf(item?.path ?? "");
  const ext = extensions[layout.format];
  useEffect(() => {
    choose(active === "main" ? "" : active);
    start(undefined);
    fold(
      (previous) =>
        new Set(
          [...previous].filter((folder) => !active.startsWith(folder + "/")),
        ),
    );
  }, [active]);
  useEffect(() => {
    function dismiss(event: Event) {
      for (const menu of explorer.current?.querySelectorAll<HTMLDetailsElement>(
        "details[open]",
      ) ?? []) {
        if (!menu.contains(event.target as Node)) menu.open = false;
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);
  function importFile(file: File) {
    start(undefined);
    warn("");
    void run(async () => {
      const image = file.type.startsWith("image/");
      const path =
        (parent ? parent + "/" : "") +
        (image
          ? file.name.replace(/\.[^.]+$/, "") + ".png"
          : file.name
        ).normalize("NFC");
      if (entries.some((e) => e.path === path))
        throw Error(
          "Ya existe " +
            path +
            ". Cambia su nombre antes de incorporar otra copia.",
        );
      if (!image && file.size > 1048576)
        throw Error("El archivo de texto supera 1 MiB.");
      const text = image
        ? ""
        : new TextDecoder("utf-8", { fatal: true })
            .decode(await file.arrayBuffer())
            .replace(/\r\n?/g, "\n");
      const assetId = image ? await putFigure(notebookId, file) : undefined;
      change(
        createEntry(
          draft,
          layout,
          image ? "image" : "file",
          path,
          text,
          assetId,
        ),
      );
      fold(new Set([...collapsed].filter((p) => !path.startsWith(p + "/"))));
      select(path);
      choose(path);
    });
  }
  function begin(mode: Action, node?: ProjectEntry) {
    if (newMenu.current) newMenu.current.open = false;
    choose(node?.path ?? "");
    start(mode);
    warn("");
    write(
      mode === "rename" || mode === "delete"
        ? node!.path
        : node
          ? node.path + "/"
          : "",
    );
  }
  function submit() {
    if (busy || !editing) return;
    try {
      let target = path.trim().normalize("NFC");
      if (!target) throw Error("Escribe un nombre.");
      if (editing === "file" && !nameOf(target).includes("."))
        target += "." + ext;
      const creating = editing === "file" || editing === "folder";
      const deleting = editing === "delete";
      const updated = creating
        ? createEntry(draft, layout, editing, target)
        : relocate(draft, layout, chosen, deleting ? undefined : target);
      change(updated);
      if (editing === "file") select(target);
      else if (
        !creating &&
        (active === chosen || active.startsWith(chosen + "/"))
      )
        select(deleting ? "main" : target + active.slice(chosen.length));
      fold(
        new Set(
          [...collapsed].filter(
            (k) => k !== target && !target.startsWith(k + "/"),
          ),
        ),
      );
      choose(deleting ? "" : target);
      start(undefined);
      warn("");
    } catch (e) {
      warn((e as Error).message);
    }
  }
  function toggle(p: string) {
    const next = new Set(collapsed);
    if (!next.delete(p)) next.add(p);
    fold(next);
  }
  function tree(folder = "", depth = 0): React.ReactNode {
    return entries
      .filter((e) => parentOf(e.path) === folder)
      .sort((a, b) =>
        (a.kind === "folder") === (b.kind === "folder")
          ? a.path.localeCompare(b.path, "es", { numeric: true })
          : a.kind === "folder"
            ? -1
            : 1,
      )
      .map((e) => {
        const dir = e.kind === "folder";
        return (
          <div className="file-node" key={e.path}>
            <div
              className="file-row"
              onContextMenu={(event) => {
                event.preventDefault();
                const menu = event.currentTarget.querySelector("details");
                if (menu) {
                  menu.open = true;
                  menu.querySelector("summary")?.focus();
                }
              }}
            >
              <button
                type="button"
                title={e.path}
                data-path={e.path}
                aria-expanded={dir ? !collapsed.has(e.path) : undefined}
                aria-current={!dir && active === e.path}
                className={dir && chosen === e.path ? "folder-selected" : ""}
                style={{ paddingInlineStart: 9 + Math.min(depth, 7) * 17 }}
                onKeyDown={(event) => {
                  if (busy) return;
                  if (event.key === "F2" || event.key === "Delete") {
                    event.preventDefault();
                    event.stopPropagation();
                    begin(event.key === "F2" ? "rename" : "delete", e);
                  }
                }}
                onClick={() => {
                  choose(e.path);
                  if (dir) toggle(e.path);
                  else select(e.path);
                  start(undefined);
                }}
              >
                <Icon
                  size={16}
                  name={
                    !dir
                      ? "sheet"
                      : collapsed.has(e.path)
                        ? "folder"
                        : "folderOpen"
                  }
                />
                <span>{nameOf(e.path)}</span>
              </button>
              <details className="node-menu">
                <summary aria-label={"Opciones de " + e.path}>•••</summary>
                <div
                  onMouseDown={(ev) => ev.preventDefault()}
                  onClick={(ev) => {
                    ev.currentTarget.closest("details")!.open = false;
                  }}
                >
                  {dir && (
                    <>
                      <button onClick={() => begin("file", e)}>
                        Nuevo archivo
                      </button>
                      <button onClick={() => begin("folder", e)}>
                        Nueva carpeta
                      </button>
                    </>
                  )}
                  <button onClick={() => begin("rename", e)}>
                    Renombrar o mover
                  </button>
                  <button onClick={() => begin("delete", e)}>Eliminar</button>
                </div>
              </details>
            </div>
            {dir && !collapsed.has(e.path) && (
              <div className="children">{tree(e.path, depth + 1)}</div>
            )}
          </div>
        );
      });
  }
  return (
    <section
      className="file-explorer"
      ref={explorer}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        const menu =
          explorer.current?.querySelector<HTMLDetailsElement>("details[open]");
        if (menu) {
          event.stopPropagation();
          menu.open = false;
          menu.querySelector("summary")?.focus();
        }
      }}
    >
      <div className="row">
        <div className="label">Archivos</div>
        <details id="project-add" ref={newMenu}>
          <summary
            aria-label="Crear archivo o carpeta"
            title="Crear archivo o carpeta"
          >
            <Icon name="plus" />
          </summary>
          <div>
            <button
              className="tree-root"
              onClick={() => {
                choose("");
                start(undefined);
              }}
              title="Seleccionar la raíz"
            >
              {parent ? "Proyecto / " + parent : "Raíz del proyecto"}
            </button>
            {(["file", "folder"] as const).map((kind) => {
              const label = kind === "file" ? "Nuevo archivo" : "Nueva carpeta";
              return (
                <button
                  key={kind}
                  id={"new-" + kind}
                  aria-label={label}
                  title={label + " en " + (parent || "la raíz")}
                  disabled={busy}
                  onClick={() =>
                    begin(
                      kind,
                      entries.find((e) => e.path === parent),
                    )
                  }
                >
                  <Icon name={kind === "file" ? "sheet" : "folder"} size={16} />{" "}
                  {label}
                </button>
              );
            })}
            <button
              id="upload-file"
              aria-label="Importar archivo"
              title={"Importar texto o imagen en " + (parent || "la raíz")}
              disabled={busy}
              onClick={() => {
                if (newMenu.current) newMenu.current.open = false;
                upload.current?.click();
              }}
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M10 13V3M5 8l5-5 5 5M3 13v4h14v-4" />
              </svg>{" "}
              Importar archivo
            </button>
          </div>
        </details>
        <input
          type="file"
          id="project-upload"
          hidden
          ref={upload}
          accept=".typ,.tex,.md,.bib,.txt,.csv,.json,.yaml,.yml,image/png,image/webp,image/jpeg"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) importFile(file);
          }}
        />
      </div>
      {editing && (
        <form
          key={editing + chosen}
          className="file-form"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") start(undefined);
          }}
        >
          {editing === "delete" ? (
            <p>
              ¿Eliminar «{chosen}»
              {item?.kind === "folder" ? " y su contenido" : ""}?
            </p>
          ) : (
            <label>
              {editing === "rename"
                ? "Nueva ruta"
                : editing === "file"
                  ? "Nuevo archivo"
                  : "Nueva carpeta"}
              <input
                id="entry-path"
                autoFocus
                maxLength={240}
                value={path}
                placeholder={editing === "file" ? "nombre." + ext : "nombre"}
                onChange={(e) => write(e.target.value)}
              />
            </label>
          )}
          {error && <small role="alert">{error}</small>}
          <div>
            <button className="primary" id="confirm-entry" disabled={busy}>
              {editing === "delete"
                ? "Eliminar"
                : editing === "rename"
                  ? "Guardar"
                  : "Crear"}
            </button>
            <button type="button" onClick={() => start(undefined)}>
              Cancelar
            </button>
          </div>
        </form>
      )}
      <nav className="project-tree" id="project-entries" aria-label="Archivos">
        {tree()}
        <button
          className="main-file"
          title={"Archivo principal · main." + ext}
          aria-current={active === "main"}
          onClick={() => {
            select("main");
            choose("");
            start(undefined);
          }}
        >
          <Icon name="sheet" size={16} />
          main.{ext}
        </button>
      </nav>
    </section>
  );
}
