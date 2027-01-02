import type {
  LibraryChange,
  LibraryFolder,
  TrashEntry,
} from "./contracts.generated";
import type { Data } from "./api";

export type BookEntry = Data<"list_notebooks">["notebooks"][number];
export type LibraryEntry = {
  kind: "folder" | "notebook";
  itemId: string;
  parentId: string | null;
  title: string;
};
export type ItemMode = "move" | "rename" | "delete";
export type LibraryAction =
  | { mode: "new"; parentId: string | null; forBook?: boolean }
  | { mode: ItemMode; entry: LibraryEntry }
  | { mode: "restore"; entry: TrashEntry };

export type LibraryEdit =
  | LibraryChange
  | {
      action: "renameNotebook";
      notebookId: string;
      expectedTitle: string;
      title: string;
    };

export function byParent<T>(
  items: T[],
  parent: (item: T) => string | null | undefined,
) {
  const groups = new Map<string | null, T[]>();
  for (const item of items) {
    const id = parent(item) ?? null;
    const list = groups.get(id);
    if (list) list.push(item);
    else groups.set(id, [item]);
  }
  return groups;
}

// El destino se identifica por ID, incluso si dos ramas tienen nombres iguales.
export function folderPaths(folders: LibraryFolder[], exclude?: string) {
  const children = byParent(folders, (f) => f.parentId);
  const paths = new Map<string, string>();
  const stack = (children.get(null) ?? []).slice().reverse();
  while (stack.length) {
    const folder = stack.pop()!;
    const { folderId, parentId, title } = folder;
    if (folderId === exclude || paths.has(folderId)) continue;
    paths.set(folderId, parentId ? paths.get(parentId) + " / " + title : title);
    const list = children.get(folderId) ?? [];
    for (let i = list.length - 1; i >= 0; i--) stack.push(list[i]);
  }
  return paths;
}

// Una carpeta eliminada incluye únicamente los descendientes todavía visibles.
export function affectedItems(
  entry: LibraryEntry,
  folders: LibraryFolder[],
  books: BookEntry[],
) {
  if (entry.kind === "notebook")
    return { folderCount: 0, notebooks: new Set([entry.itemId]) };
  const children = byParent(folders, (f) => f.parentId);
  const branch = new Set([entry.itemId]);
  for (const id of branch)
    for (const child of children.get(id) ?? []) branch.add(child.folderId);
  const notebooks = new Set(
    books
      .filter((b) => b.folderId && branch.has(b.folderId))
      .map((b) => b.notebookId),
  );
  return { folderCount: branch.size - 1, notebooks };
}

export function destinationError(
  entry: LibraryEntry,
  parentId: string | null,
  folders: LibraryFolder[],
) {
  if (entry.parentId === parentId) return "Ya está aquí";
  if (parentId !== null && !folders.some((f) => f.folderId === parentId))
    return "Destino no disponible";
  if (entry.kind === "folder") {
    if (parentId !== null && !folderPaths(folders, entry.itemId).has(parentId))
      return "Elige una carpeta fuera de esta rama";
    if (
      folders.some(
        (f) =>
          f.parentId === parentId &&
          f.title.toLowerCase() === entry.title.toLowerCase(),
      )
    )
      return "Ya existe una carpeta con este nombre";
  }
  return "";
}

export function moveItem(
  entry: LibraryEntry,
  parentId: string | null,
): LibraryChange {
  const { itemId, title, parentId: expectedParentId } = entry;
  return entry.kind === "folder"
    ? {
        action: "editFolder",
        folderId: itemId,
        expectedTitle: title,
        title,
        expectedParentId,
        parentId,
      }
    : {
        action: "moveNotebook",
        notebookId: itemId,
        expectedParentId,
        parentId,
      };
}

export function removal(
  entry: LibraryEntry,
  folders: LibraryFolder[],
  books: BookEntry[],
): LibraryChange {
  const { itemId, title: expectedTitle, parentId: expectedParentId } = entry;
  if (entry.kind === "notebook")
    return {
      action: "trashNotebook",
      notebookId: itemId,
      expectedTitle,
      expectedParentId,
    };
  const { folderCount, notebooks } = affectedItems(entry, folders, books);
  return {
    action: "trashFolder",
    folderId: itemId,
    expectedTitle,
    expectedParentId,
    folderCount,
    notebookCount: notebooks.size,
  };
}
