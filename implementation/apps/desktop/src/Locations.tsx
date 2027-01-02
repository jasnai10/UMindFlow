import type {
  CollectionKind,
  KnowledgeGraph,
  LocationChoice,
  Collection,
} from "./contracts.generated";
import { outline } from "./editor";
import { useState } from "react";
import { call, key, type Data } from "./api";

export const kinds: Record<CollectionKind, string> = {
  course: "Curso",
  project: "Proyecto",
  discipline: "Disciplina",
  research: "Investigación",
};
export function located(graph: KnowledgeGraph, notebookId: string) {
  return graph.collections.filter((c) =>
    graph.locations.some(
      (l) => l.collectionId === c.collectionId && l.notebookId === notebookId,
    ),
  );
}
export function choice(
  value: string,
  title: string,
): LocationChoice | undefined {
  if (!value || value === "independent") return;
  if (value.startsWith("id-")) return { collectionId: value.slice(3) };
  return { kind: value as CollectionKind, title: title.trim() };
}
export function Picker({
  value,
  choose,
  collections,
  disabled = false,
}: {
  value: string;
  choose: (v: string) => void;
  collections: Collection[];
  disabled?: boolean;
}) {
  const available = collections.filter((c) => !c.retired);
  return (
    <select
      id="map-location"
      aria-label="Añadir el cuaderno a una colección"
      required
      disabled={disabled}
      value={value}
      onChange={(e) => choose(e.currentTarget.value)}
    >
      <option disabled value="">
        Elige una colección
      </option>
      <optgroup label="Nueva colección">
        {Object.entries(kinds).map(([k, name]) => (
          <option key={k} value={k}>
            {name}
          </option>
        ))}
      </optgroup>
      {!!available.length && (
        <optgroup label="En una colección existente">
          {available.map((c) => (
            <option key={c.collectionId} value={"id-" + c.collectionId}>
              {kinds[c.kind]} · {c.title}
            </option>
          ))}
        </optgroup>
      )}
    </select>
  );
}

export function Locations({
  books,
  initial,
  graph,
  update,
  open,
  locked,
  activate,
}: {
  books: Data<"list_notebooks">["notebooks"];
  initial?: string;
  graph: KnowledgeGraph;
  update: (work: () => Promise<void>) => void;
  open: (id: string, s: string) => void;
  locked: boolean;
  activate: (id: string) => void;
}) {
  const [id, select] = useState(initial ?? books[0]?.notebookId);
  const [value, choose] = useState("");
  const [title, write] = useState("");
  const book = books.find((b) => b.notebookId === id);
  if (!book) return <p>Crea tu primer cuaderno para organizarlo aquí.</p>;
  const links = located(graph, id);
  const location = choice(value, title.trim() || book.title);
  return (
    <section className="map-notebooks">
      <div className="row">
        <h3>Organizar cuadernos</h3>
        <button disabled={locked} onClick={() => open(id, "")}>
          Abrir cuaderno
        </button>
      </div>
      <select
        aria-label="Cuaderno que quieres organizar"
        id="organize-notebook"
        value={id}
        onChange={(e) => {
          select(e.target.value);
          choose("");
          write("");
        }}
      >
        {books.map((b) => (
          <option value={b.notebookId} key={b.notebookId}>
            {b.title} · {b.sections?.filter((s) => !s.isBody).length ?? 0}{" "}
            secciones
          </option>
        ))}
      </select>
      <div className="location-tags">
        {links.map((c) => (
          <span key={c.collectionId}>
            <button onClick={() => activate(c.collectionId)}>
              {kinds[c.kind]} · {c.title}
              {c.retired ? " (archivada)" : ""}
            </button>
            <button
              aria-label={"Desvincular de " + c.title}
              title="Desvincular solo el cuaderno"
              onClick={() =>
                update(async () => {
                  await call("unlink_notebook", {
                    requestId: key(),
                    notebookId: id,
                    collectionId: c.collectionId,
                  });
                })
              }
            >
              ×
            </button>
          </span>
        ))}
        {!links.length && (
          <p>
            Cuaderno independiente. Puedes incluirlo en varias colecciones sin
            duplicarlo.
          </p>
        )}
      </div>
      {book.sections && (
        <details className="map-outline">
          <summary>Ver secciones guardadas de {book.title}</summary>
          {outline(book.sections.filter((s) => !s.isBody)).map(
            ({ section, number }) => (
              <button
                key={section.sectionId}
                className="link"
                disabled={locked}
                onClick={() => open(id, section.sectionId)}
              >
                {number}　{section.title}
              </button>
            ),
          )}
        </details>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (location)
            update(async () => {
              const result = await call("locate_notebook", {
                notebookId: id,
                location,
                requestId: key(),
              });
              choose("");
              write("");
              activate(result.collectionId);
            });
        }}
      >
        <Picker
          value={value}
          choose={choose}
          collections={graph.collections.filter((c) => !links.includes(c))}
        />
        {location && "kind" in location && (
          <input
            maxLength={240}
            aria-label="Nombre de la nueva colección"
            value={title}
            placeholder={book.title}
            onChange={(e) => write(e.target.value)}
          />
        )}
        <button id="link-notebook" className="primary" disabled={!location}>
          {location && "kind" in location ? "Crear y vincular" : "Vincular"}
        </button>
      </form>
    </section>
  );
}
