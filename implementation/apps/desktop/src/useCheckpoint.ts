import { useEffect, useRef, useState } from "react";
import { call, type Data } from "./api";
import type { Draft } from "./editor";
import type { EditorDraft } from "./contracts.generated";

// Las escrituras de una ventana se serializan. La revisión base protege de guardados tardíos.
export function useCheckpoint(
  book: Data<"get_notebook"> | undefined,
  draft: Draft,
  busy: boolean,
) {
  const [state, set] = useState("");
  const queue = useRef(Promise.resolve());
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const saved = useRef<Draft | undefined>(undefined);
  const pending = useRef(false);
  const sequence = useRef(0);
  const generation = useRef<string | null>(null);
  function write(clear = false) {
    clearTimeout(timer.current);
    if (!book || (!clear && saved.current === draft)) return queue.current;
    const { notebookId, headRevisionId } = book;
    const value = clear || !draft.ops.length ? null : (draft as EditorDraft);
    pending.current = true;
    saved.current = undefined;
    const version = ++sequence.current;
    const task = queue.current.then(async () => {
      const written = await call("save_draft", {
        expectedDraftId: generation.current,
        notebookId,
        expectedRevisionId: headRevisionId,
        draft: value,
      });
      generation.current = written.generation;
      if (sequence.current !== version) return;
      saved.current = value ? draft : undefined;
      pending.current = !!value;
      set(value ? "Borrador protegido en este equipo" : "");
    });
    queue.current = task.catch(() => {
      if (sequence.current !== version) return;
      set(
        "No se pudo proteger el borrador. Guarda una revisión antes de salir.",
      );
    });
    return task;
  }
  useEffect(() => {
    if (!book || busy) return;
    if (!draft.ops.length && !pending.current) return;
    if (!draft.ops.length) {
      void write(true).catch(() => {});
      return;
    }
    if (draft === saved.current) return;
    set(draft.ops.length ? "Guardando borrador…" : "");
    timer.current = setTimeout(() => {
      void write().catch(() => {});
    }, 350);
    return () => clearTimeout(timer.current);
  }, [book, draft, busy]);
  return {
    state,
    write,
    settle: async () => {
      clearTimeout(timer.current);
      await queue.current;
      return generation.current;
    },
    reset: (id: string | null, value?: Draft) => {
      generation.current = id;
      clearTimeout(timer.current);
      sequence.current++;
      saved.current = value;
      pending.current = !!value;
      set(value ? "Borrador recuperado · Aún sin confirmar" : "");
    },
  };
}
