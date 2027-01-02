import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  affectedItems,
  byParent,
  destinationError,
  folderPaths,
  moveItem,
  removal,
} from "../src/folders.ts";

const folders = [
  { folderId: "fields", parentId: "science", title: "Electromagnetismo" },
  { folderId: "science", parentId: null, title: "Física" },
  { folderId: "term", parentId: null, title: "Sexto ciclo" },
  { folderId: "fields-2", parentId: "term", title: "Electromagnetismo" },
  { folderId: "practice", parentId: "fields", title: "Problemas" },
];

test("Los selectores distinguen nombres repetidos y excluyen toda la rama al mover", () => {
  const paths = folderPaths(folders);
  assert.equal(paths.get("fields-2"), "Sexto ciclo / Electromagnetismo");
  assert.equal(paths.get("practice"), "Física / Electromagnetismo / Problemas");
  assert.deepEqual(
    [...folderPaths(folders, "science").keys()],
    ["term", "fields-2"],
  );
  assert.deepEqual(
    [...folderPaths(folders, "fields").keys()],
    ["science", "term", "fields-2"],
  );
});
test("Sin carpeta y sin clasificación son decisiones independientes", () => {
  const books = [
    { title: "A", course: "C" },
    { title: "B", folderId: "fields" },
    { title: "C", folderId: "term", course: "C" },
  ];
  const grouped = byParent(books, (b) => b.folderId);
  assert.deepEqual(grouped.get(null), [books[0]]);
  assert.deepEqual(grouped.get("fields"), [books[1]]);
  assert.deepEqual(grouped.get("term"), [books[2]]);
});

const branch = {
  kind: "folder",
  itemId: "fields",
  title: "Electromagnetismo",
  parentId: "science",
};
const note = {
  kind: "notebook",
  itemId: "n1",
  title: "Notas",
  parentId: "fields",
};
test("El arrastre impide ciclos, colisiones y destinos que ya no existen", () => {
  for (const id of ["fields", "science", "practice", "term", "missing"])
    assert.ok(destinationError(branch, id, folders));
  assert.equal(destinationError(branch, null, folders), "");
  assert.equal(destinationError(note, "practice", folders), "");
  assert.ok(destinationError(note, "fields", folders));
  assert.equal(destinationError(note, null, folders), "");
});
test("Arrastrar y mover por menú usan el mismo nombre e identidad esperados", () => {
  assert.deepEqual(moveItem(branch, null), {
    action: "editFolder",
    folderId: "fields",
    title: branch.title,
    expectedTitle: branch.title,
    expectedParentId: "science",
    parentId: null,
  });
  assert.deepEqual(moveItem(note, "practice"), {
    action: "moveNotebook",
    notebookId: "n1",
    expectedParentId: "fields",
    parentId: "practice",
  });
});
test("La confirmación contabiliza la rama y solo esa rama, incluso con títulos repetidos", () => {
  const books = [
    { notebookId: "n1", folderId: "fields" },
    { notebookId: "n2", folderId: "fields-2" },
    { notebookId: "n3", folderId: "practice" },
    { notebookId: "n4" },
  ];
  const target = affectedItems(branch, folders, books);
  assert.deepEqual([...target.notebooks], ["n1", "n3"]);
  assert.deepEqual(removal(branch, folders, books), {
    action: "trashFolder",
    folderId: "fields",
    expectedTitle: branch.title,
    expectedParentId: "science",
    folderCount: 1,
    notebookCount: 2,
  });
  assert.deepEqual(removal(note, folders, books), {
    action: "trashNotebook",
    notebookId: "n1",
    expectedTitle: "Notas",
    expectedParentId: "fields",
  });
});
