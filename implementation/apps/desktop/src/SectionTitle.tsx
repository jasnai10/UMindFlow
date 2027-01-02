import { useLayoutEffect, useRef } from "react";
import type { Section } from "./contracts.generated";
import { titleCSS } from "./titleStyle";

// La selección del título permanece en el navegador. Reponer textContent
// solo al deshacer, rehacer o recibir otra revisión evita saltos del cursor.
export function SectionTitle({
  section,
  editable,
  change,
  activate,
  before,
}: {
  section: Section;
  editable: boolean;
  change: (text: string) => void;
  activate: () => void;
  before?: () => void;
}) {
  const field = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const heading = field.current!;
    if (heading.textContent !== section.title)
      heading.textContent = section.title;
  }, [section.title]);
  return (
    <h2
      ref={field}
      style={titleCSS(section.titleStyle)}
      contentEditable={editable ? "plaintext-only" : undefined}
      aria-label={editable ? "Título de la sección" : undefined}
      onFocus={activate}
      onKeyDown={(e) => {
        if (!editable || e.nativeEvent.isComposing || e.key !== "Enter") return;
        e.preventDefault();
        const selection = getSelection();
        if (before && selection?.isCollapsed && selection.anchorOffset === 0) {
          before();
          return;
        }
        const first = e.currentTarget
          .closest(".sheet")
          ?.querySelector<HTMLElement>(".ProseMirror, textarea");
        if (first) first.focus();
        else e.currentTarget.blur();
      }}
      onPaste={(e) => {
        if (!editable) return;
        e.preventDefault();
        document.execCommand(
          "insertText",
          false,
          e.clipboardData.getData("text/plain").replace(/[\r\n]+/g, " "),
        );
      }}
      onInput={(e) => {
        if (editable) change(e.currentTarget.textContent ?? "");
      }}
    />
  );
}
