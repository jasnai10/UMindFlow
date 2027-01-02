import { Icon } from "./WorkspaceIcon";
import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import { Divisions } from "./Divisions";
import { hasTabs, tabs, type Tab } from "./divisions";
import type {
  Collection,
  CollectionKind,
  LibraryFolder,
} from "./contracts.generated";
import type { Data } from "./api";
import { byParent, type LibraryAction, type LibraryEntry } from "./folders";
import { LibraryMenu, type MenuPoint } from "./LibraryMenu";
import { useLibraryDrag } from "./useLibraryDrag";
import { kinds } from "./Locations";

const categories: Record<CollectionKind, [string, string]> = {
  discipline: [
    "Disciplinas",
    "Un área amplia, como Física, que puedes estudiar durante varios años.",
  ],
  course: ["Cursos", "Una asignatura concreta, como Electromagnetismo I."],
  project: [
    "Proyectos",
    "Un trabajo con un resultado previsto, como diseñar una antena.",
  ],
  research: [
    "Investigaciones",
    "Una pregunta de investigación, con lecturas y resultados.",
  ],
};
const keys = Object.keys(categories) as CollectionKind[];

export function Placement({
  value,
  choose,
  collections,
  disabled,
  title,
}: {
  value: string;
  choose: (id: string) => void;
  collections: Collection[];
  disabled: boolean;
  title: string;
}) {
  const selected = collections.find((c) => "id-" + c.collectionId === value);
  const kind = selected?.kind ?? keys.find((k) => k === value);
  const options = collections.filter((c) => !c.retired && c.kind === kind);
  return (
    <fieldset className="placement" disabled={disabled}>
      <legend>Clasificación en el mapa</legend>
      <div id="location">
        {keys.map((k) => (
          <button
            type="button"
            key={k}
            data-kind={k}
            aria-pressed={kind === k}
            onClick={() => choose(k === kind ? "" : k)}
          >
            {kinds[k]}
          </button>
        ))}
      </div>
      {kind && (
        <>
          <p>{categories[kind][1]}</p>
          {options.length > 0 && (
            <select
              id="collection"
              aria-label="Colección"
              value={value}
              onChange={(e) => choose(e.target.value)}
            >
              <option value={kind}>Nueva colección con el mismo nombre</option>
              <optgroup label={categories[kind][0]}>
                {options.map((c) => (
                  <option key={c.collectionId} value={"id-" + c.collectionId}>
                    {c.title}
                  </option>
                ))}
              </optgroup>
            </select>
          )}
          {!selected && (
            <small>
              {title.trim()
                ? kinds[kind] + " · " + title.trim()
                : "La colección tomará el nombre del cuaderno."}
            </small>
          )}
        </>
      )}
    </fieldset>
  );
}

type Books = Data<"list_notebooks">["notebooks"];
type Actions = {
  organize: (action: LibraryAction) => void;
  move: (entry: LibraryEntry, parentId: string | null) => void;
  disabled: boolean;
  open: (id: string, divisionId?: string) => void;
  divide?: (notebookId: string) => void;
  edit: (divisionId: string) => void;
};

function Chevron() {
  return (
    <svg
      aria-hidden
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 3 5 5-5 5" />
    </svg>
  );
}

function entryControls(
  entry: LibraryEntry,
  disabled: boolean,
  drag: ReturnType<typeof useLibraryDrag>,
  menu: (point: MenuPoint) => void,
  organize: Actions["organize"],
) {
  const label =
    (entry.kind === "folder" ? "carpeta " : "cuaderno ") + entry.title;
  function show(anchor: HTMLElement, x?: number, y?: number) {
    if (disabled) return;
    const rect = anchor.getBoundingClientRect();
    menu({ entry, anchor, x: x ?? rect.left, y: y ?? rect.bottom });
  }
  return {
    row: {
      onPointerDown: (e: React.PointerEvent<HTMLElement>) => drag(e, entry),
      onContextMenu: (e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        show(e.currentTarget, e.clientX || undefined, e.clientY || undefined);
      },
      onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
        if (disabled || e.repeat) return;
        if (e.key === "F2" || e.key === "Delete") {
          e.preventDefault();
          organize({ mode: e.key === "F2" ? "rename" : "delete", entry });
        } else if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
          e.preventDefault();
          show(e.currentTarget);
        }
      },
      "aria-keyshortcuts": "F2 Delete Shift+F10",
    },
    options: (
      <button
        type="button"
        className="shelf-action shelf-options"
        aria-label={"Organizar " + label}
        aria-haspopup="menu"
        title="Renombrar, mover o eliminar"
        disabled={disabled}
        onClick={(e) => show(e.currentTarget)}
      >
        •••
      </button>
    ),
  };
}

function NotebookBranch({
  book,
  selected,
  items,
  controls,
  dragging,
  disabled,
  open,
  divide,
  edit,
}: Omit<Actions, "organize" | "move"> & {
  controls: ReturnType<typeof entryControls>;
  dragging: boolean;
  book: Books[number];
  selected?: string;
  items: Tab[];
}) {
  const current = selected !== undefined;
  const [expanded, expand] = useState(current);
  const group = useId();
  const node = useRef<HTMLDivElement>(null);
  const { notebookId, title } = book;

  // Una selección desde el mapa o una división recién creada también revela su rama.
  useLayoutEffect(() => {
    if (!current) return;
    if (node.current) revealBranch(node.current);
    expand(true);
  }, [current, selected, items.length]);
  useLayoutEffect(() => {
    if (!current || !node.current) return;
    const row =
      node.current.querySelector<HTMLElement>(
        '.tab-row[data-current="true"]',
      ) ?? node.current;
    const view = row.closest<HTMLElement>(".library");
    if (!view || !view.clientHeight) return;
    const bounds = view.getBoundingClientRect();
    const target = row.getBoundingClientRect();
    const top = node.current.getBoundingClientRect().top;
    if (target.bottom > bounds.bottom)
      view.scrollTop += target.bottom - bounds.bottom + 4;
    else if (target.top < bounds.top)
      view.scrollTop +=
        (target.bottom - top < bounds.height ? top : target.top) -
        bounds.top -
        4;
  }, [current, selected, items.length, expanded]);

  return (
    <div className="notebook-node" ref={node} data-notebook={notebookId}>
      <div className="book-row" data-active={current}>
        {items.length > 0 ? (
          <button
            type="button"
            className="toggle-tabs"
            aria-label={
              (expanded ? "Plegar" : "Desplegar") + " divisiones de " + title
            }
            aria-expanded={expanded}
            aria-controls={group}
            title={(expanded ? "Plegar" : "Desplegar") + " divisiones"}
            onClick={() => expand(!expanded)}
          >
            <Chevron />
          </button>
        ) : (
          <span className="book-spacer" aria-hidden />
        )}
        <button
          type="button"
          title={dragging ? undefined : title}
          disabled={disabled}
          {...controls.row}
          data-book={notebookId}
          aria-current={current ? "true" : undefined}
          className={current ? "chosen" : ""}
          onClick={() => {
            if (current) expand(true);
            open(notebookId);
          }}
        >
          <Icon name="book" size={17} />
          <span>{title}</span>
        </button>
        {controls.options}
        {divide && (
          <button
            type="button"
            disabled={disabled}
            title={"Nueva división en " + title}
            aria-label={"Nueva división en " + title}
            className="add-tab"
            onClick={() => divide(notebookId)}
          >
            +
          </button>
        )}
      </div>
      {items.length > 0 && (
        <div id={group} hidden={!expanded}>
          {expanded && (
            <Divisions
              book={title}
              items={items}
              active={selected}
              busy={disabled}
              choose={(id) => open(notebookId, id)}
              edit={current && divide ? edit : undefined}
            />
          )}
        </div>
      )}
    </div>
  );
}

export function FolderIcon({ variant }: { variant?: "add" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 16V4a1 1 0 0 1 1-1h5l2 2h7a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z" />
      {variant === "add" && <path d="M7 11h6m-3-3v6" />}
    </svg>
  );
}

function revealBranch(node: HTMLElement) {
  let element: HTMLElement | null = node;
  while (element) {
    if (element instanceof HTMLDetailsElement) element.open = true;
    if (element.classList.contains("library-panel")) break;
    element = element.parentElement;
  }
}

export function Library({
  books,
  folders,
  current,
  active,
  items,
  newBook,
  reveal,
  move,
  ...actions
}: Actions & {
  books: Books;
  folders: LibraryFolder[];
  current?: string;
  active: string;
  items: Tab[];
  newBook: (parentId: string) => void;
  reveal?: { kind: "folder" | "book"; id: string };
}) {
  const view = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState<MenuPoint>();
  const dismiss = useCallback(() => setMenu(undefined), []);
  const [dragging, setDragging] = useState(false);
  const drag = useLibraryDrag(
    view,
    folders,
    move,
    actions.disabled,
    setDragging,
  );
  const controls = (entry: LibraryEntry) =>
    entryControls(entry, actions.disabled, drag, setMenu, actions.organize);
  const branches = byParent(folders, (f) => f.parentId);
  const contents = byParent(books, (b) => b.folderId);
  useLayoutEffect(() => {
    if (!reveal) return;
    const node = view.current?.querySelector<HTMLElement>(
      reveal.kind === "folder"
        ? `[data-folder="` + CSS.escape(reveal.id) + `"]`
        : `[data-notebook="` + CSS.escape(reveal.id) + `"]`,
    );
    if (!node) return;
    revealBranch(node);
    node
      .querySelector("summary, [data-book]")
      ?.scrollIntoView({ block: "nearest" });
  }, [reveal]);
  function item(b: Books[number]) {
    const chosen = b.notebookId === current;
    return (
      <NotebookBranch
        key={b.notebookId}
        book={b}
        dragging={dragging}
        {...actions}
        controls={controls({
          kind: "notebook",
          itemId: b.notebookId,
          parentId: b.folderId ?? null,
          title: b.title,
        })}
        selected={chosen ? active : undefined}
        items={chosen ? items : hasTabs(b) ? tabs(b) : []}
      />
    );
  }
  function branch(parent: string | null, depth: number): React.ReactNode {
    const groups = branches.get(parent) ?? [];
    const entries = contents.get(parent) ?? [];
    if (parent && !groups.length && !entries.length)
      return (
        <p className="empty-folder" data-drop={parent}>
          Carpeta vacía
        </p>
      );
    return (
      <>
        {groups.map((folder) => {
          const { folderId: id, title } = folder;
          const events = controls({
            kind: "folder",
            itemId: id,
            parentId: folder.parentId,
            title,
          });
          return (
            <div className="shelf" key={id}>
              <details className="collection" data-folder={id} open>
                <summary
                  title={dragging ? undefined : title}
                  data-drop={id}
                  {...events.row}
                >
                  <Chevron />
                  <Icon name="folderOpen" size={17} />
                  <Icon name="folder" size={17} />
                  <strong>{title}</strong>
                </summary>
                <div
                  className={
                    "collection-books" + (depth >= 4 ? " condensed" : "")
                  }
                >
                  {branch(id, depth + 1)}
                </div>
              </details>
              <div className="folder-actions">
                <button
                  type="button"
                  className="shelf-action"
                  disabled={actions.disabled}
                  aria-label={"Nuevo cuaderno en " + title}
                  title={"Nuevo cuaderno en " + title}
                  onClick={() => newBook(id)}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <rect x="3" y="2" width="14" height="16" rx="2" />
                    <path d="M6 2v16m3-8h6m-3-3v6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="shelf-action"
                  disabled={actions.disabled}
                  aria-label={"Nueva subcarpeta en " + title}
                  title={"Nueva subcarpeta en " + title}
                  onClick={() =>
                    actions.organize({ mode: "new", parentId: id })
                  }
                >
                  <FolderIcon variant="add" />
                </button>
                {events.options}
              </div>
            </div>
          );
        })}
        {entries.map(item)}
      </>
    );
  }
  return (
    <nav ref={view} className="library" aria-label="Cuadernos">
      {branch(null, 0)}
      {menu && !actions.disabled && (
        <LibraryMenu point={menu} close={dismiss} organize={actions.organize} />
      )}
    </nav>
  );
}
