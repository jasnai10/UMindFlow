import { useLayoutEffect, useRef } from "react";
import { Compartment, EditorState, Annotation } from "@codemirror/state";
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  placeholder,
} from "@codemirror/view";
import { defaultKeymap } from "@codemirror/commands";
import {
  StreamLanguage,
  HighlightStyle,
  syntaxHighlighting,
  defaultHighlightStyle,
  bracketMatching,
} from "@codemirror/language";
import { markdown } from "@codemirror/lang-markdown";
import { stex } from "@codemirror/legacy-modes/mode/stex";
import type { SourceFormat } from "./contracts.generated";

// El color es una ayuda de lectura. La validez del archivo se decide al compilar.
const typst = StreamLanguage.define({
  token(stream) {
    if (stream.sol() && stream.match(/^=+\s.*$/)) return "heading";
    if (stream.eatSpace()) return null;
    if (stream.match(/^\/\/.*/)) return "comment";
    if (stream.match(/^"(?:\\.|[^"\\])*"/)) return "string";
    if (stream.match(/^#[\w-]+/)) return "keyword";
    if (stream.match(/^\d+(\.\d+)?(pt|cm|mm|em|%)?/)) return "number";
    if (stream.match(/^\$[^$]*\$/)) return "string.special";
    if (stream.match(/^[\w-]+(?=:)/)) return "propertyName";
    stream.next();
    return null;
  },
});
const languages = {
  typst,
  latex: StreamLanguage.define(stex),
  markdown: markdown(),
};
// Usar los mismos colores en los tres lenguajes. Mantener el resto de
// estilos de CodeMirror y la selección cuando cambia el tema.
const colors: Record<string, string> = {
  heading: "var(--purple)",
  keyword: "var(--purple)",
  macroName: "var(--purple)",
  atom: "var(--purple)",
  string: "var(--green)",
  "special(string)": "var(--red)",
  comment: "var(--muted)",
  literal: "var(--text)",
  invalid: "var(--red)",
};
const highlighting = HighlightStyle.define(
  defaultHighlightStyle.specs.flatMap((spec) =>
    [spec.tag].flat().map((tag) => {
      const name = tag.toString();
      const color =
        colors[name] ??
        (spec.color
          ? "color-mix(in srgb, var(--code-tint), " + spec.color + ")"
          : undefined);
      return {
        ...spec,
        tag,
        ...(color && { color }),
        ...(name === "heading" && { textDecoration: "none" }),
      };
    }),
  ),
);
const external = Annotation.define<boolean>();
const access = new Compartment();
const mode = (locked: boolean) => [
  EditorState.readOnly.of(locked),
  EditorView.editable.of(!locked),
];
type Props = {
  format?: SourceFormat;
  value: string;
  name: string;
  readOnly: boolean;
  update: (s: string) => void;
};
export default function CodeEditor(props: Props) {
  const container = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | undefined>(undefined);
  const ref = useRef(props);
  ref.current = props;
  const { name, format } = props;
  useLayoutEffect(() => {
    const v = new EditorView({
      parent: container.current!,
      doc: ref.current.value,
      extensions: [
        EditorView.cspNonce.of(
          document.querySelector<HTMLStyleElement>("#editor-styles")?.nonce ??
            "",
        ),
        EditorView.contentAttributes.of({
          "aria-label": "Código fuente " + name,
          "aria-multiline": "true",
          role: "textbox",
          spellcheck: "false",
        }),
        lineNumbers({ formatNumber: (n) => n + "." }),
        highlightActiveLine(),
        bracketMatching(),
        EditorView.lineWrapping,
        syntaxHighlighting(highlighting),
        format ? languages[format] : [],
        access.of(mode(ref.current.readOnly)),
        keymap.of(defaultKeymap),
        placeholder("Escribe aquí…"),
        EditorView.updateListener.of((u) => {
          if (
            u.docChanged &&
            !u.transactions.some((t) => t.annotation(external))
          )
            ref.current.update(u.state.doc.toString());
        }),
      ],
    });
    view.current = v;
    if (!ref.current.readOnly) v.focus();
    return () => {
      v.destroy();
      view.current = undefined;
    };
  }, [name, format]);
  useLayoutEffect(() => {
    const v = view.current!;
    if (v.state.readOnly !== props.readOnly)
      v.dispatch({ effects: access.reconfigure(mode(props.readOnly)) });
  }, [props.readOnly]);
  // Un aviso de sintaxis incompleta no debe borrar la primera cifra de 35pt.
  // Solo una versión distinta del documento sustituye la edición en curso.
  useLayoutEffect(() => {
    const v = view.current!;
    if (v.state.doc.toString() !== props.value)
      v.dispatch({
        changes: { from: 0, to: v.state.doc.length, insert: props.value },
        annotations: external.of(true),
      });
  }, [props.value]);
  return <div className="source-code" id="source-text" ref={container} />;
}
