import { useState } from "react";
import { draft, type Draft } from "./editor";
import type { Section, PageLayout } from "./contracts.generated";

const initial = (sections: Section[]) => ({
  current: draft(sections),
  past: [] as Draft[],
  future: [] as Draft[],
});
export function useDraft() {
  const [history, set] = useState(() => initial([]));
  const { current, past, future } = history;
  function change(next: Draft) {
    if (next !== current)
      set({ past: [...past.slice(-99), current], current: next, future: [] });
  }
  function undo() {
    if (past.length)
      set({
        past: past.slice(0, -1),
        current: past.at(-1)!,
        future: [current, ...future],
      });
  }
  function redo() {
    if (future.length)
      set({
        past: [...past, current],
        current: future[0],
        future: future.slice(1),
      });
  }
  return {
    current,
    change,
    undo,
    redo,
    canUndo: !!past.length,
    canRedo: !!future.length,
    reset: (sections: Section[], recovered?: Draft, layout?: PageLayout) =>
      set({
        ...initial(sections),
        current: recovered ?? { ...draft(sections), layout },
      }),
  };
}
