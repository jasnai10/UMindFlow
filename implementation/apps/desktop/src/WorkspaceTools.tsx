import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Data } from "./api";
import { hasTabs, tabs, type Tab } from "./divisions";
import { Icon } from "./WorkspaceIcon";
import { Modal } from "./Assistance";

const preference = "umf.appearance";
export function Appearance() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem(preference);
      if (saved) return saved === "dark";
    } catch {
      /* El escritorio puede restringir el almacenamiento. */
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  const label = dark ? "Usar modo claro" : "Usar modo oscuro";
  return (
    <button
      id="theme"
      title={label}
      aria-label={label}
      onClick={() => {
        setDark(!dark);
        try {
          localStorage.setItem(preference, dark ? "light" : "dark");
        } catch {
          /* Mantener la elección durante esta sesión. */
        }
      }}
    >
      <Icon name={dark ? "sun" : "moon"} />
    </button>
  );
}

function fold(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function BookFinder({
  books,
  paths,
  current,
  items,
  open,
  disabled,
}: {
  books: Data<"list_notebooks">["notebooks"];
  paths: Map<string, string>;
  current?: string;
  items: Tab[];
  open: (book: string, division?: string) => void;
  disabled: boolean;
}) {
  const [query, search] = useState<string>();
  const field = useRef<HTMLInputElement>(null);
  const showing = query !== undefined;
  useEffect(() => {
    if (showing) field.current?.focus();
  }, [showing]);
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        !disabled &&
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")
      ) {
        event.preventDefault();
        search("");
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [disabled]);
  const needle = fold(query?.trim() ?? "");
  const results =
    query === undefined
      ? []
      : books.flatMap((b) => {
          const folder = b.folderId ? paths.get(b.folderId) : undefined;
          const divisions =
            b.notebookId === current ? items : hasTabs(b) ? tabs(b) : [];
          const matches = [
            {
              title: b.title,
              division: undefined as string | undefined,
              path: folder,
            },
            ...divisions.map((d) => ({
              title: d.title,
              division: d.id,
              path: [folder, b.title].filter(Boolean).join(" / "),
            })),
          ];
          return matches
            .filter((m) =>
              fold((m.path ?? "") + " " + m.title).includes(needle),
            )
            .map((m) => ({ ...m, id: b.notebookId }));
        });
  function choose(index: number) {
    const match = results[index];
    if (!match || disabled) return;
    search(undefined);
    open(match.id, match.division);
  }
  return (
    <>
      <button
        id="find-book"
        aria-keyshortcuts="Control+k Meta+k"
        disabled={disabled}
        onClick={() => search("")}
      >
        <Icon name="search" size={16} /> Buscar <kbd>Ctrl K</kbd>
      </button>
      {query !== undefined &&
        createPortal(
          <Modal
            title="Buscar en la biblioteca"
            onClose={() => search(undefined)}
          >
            <div className="finder">
              <input
                type="search"
                aria-label="Buscar cuadernos y divisiones"
                ref={field}
                value={query}
                placeholder="Carpeta, cuaderno o división"
                onChange={(e) => search(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing)
                    choose(0);
                }}
              />
              {!results.length && <p>Sin coincidencias en la biblioteca.</p>}
              {results.map((match, i) => (
                <button
                  key={match.id + "." + (match.division ?? "book")}
                  disabled={disabled}
                  onClick={() => choose(i)}
                >
                  <Icon
                    name={match.division === undefined ? "book" : "sheet"}
                  />
                  <span>
                    {match.title}
                    <small>{match.path}</small>
                  </span>
                </button>
              ))}
            </div>
          </Modal>,
          document.querySelector(".desk")!,
        )}
    </>
  );
}
