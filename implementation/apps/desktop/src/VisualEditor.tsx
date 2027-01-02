import type { LineStyle } from "./contracts.generated";
import { useLayoutEffect, useRef } from "react";
import { EditorState } from "prosemirror-state";
import { Decoration, DecorationSet, EditorView } from "prosemirror-view";
import { keymap } from "prosemirror-keymap";
import { baseKeymap, toggleMark } from "prosemirror-commands";
import {
  schema,
  serialize,
  quoteRange,
  documentOf,
  lineStyles,
  writingSelection,
  type WritingSelection,
  paragraph,
  listStyle,
  bullets,
  exitList,
  enter,
  underline,
} from "./visual";
import "prosemirror-view/style/prosemirror.css";
import { renderMath } from "./MathText";

type Props = {
  activate: (view: EditorView) => void;
  pasteImage: (file: File) => void;
  value: string;
  label: string;
  busy: boolean;
  styles?: LineStyle[];
  quote?: { start: number; fragment: string };
  selection: (line: WritingSelection) => void;
  change: (text: string, styles?: LineStyle[]) => void;
  capture: (a: number, b: number) => void;
  cursor: { current: number };
};
const bold = toggleMark(schema.marks.strong),
  italic = toggleMark(schema.marks.em);
const plugins = [
  keymap({
    "Mod-b": bold,
    "Mod-Shift-7": listStyle("1."),
    "Mod-Shift-j": paragraph({ align: "justify" }),
    "Mod-u": underline,
    "Mod-i": italic,
    "Mod-Shift-8": bullets,
    Enter: enter,
    Backspace: exitList,
  }),
  keymap(baseKeymap),
];
const state = (p: Props) =>
  EditorState.create({ doc: documentOf(p.value, p.styles), plugins });
export function VisualEditor(props: Props) {
  const host = useRef<HTMLDivElement>(null),
    view = useRef<EditorView | undefined>(undefined);
  const resume = useRef(false);
  const latest = useRef(props);
  latest.current = props;
  useLayoutEffect(() => {
    function remember(s: EditorState, changed = false) {
      const { text, start, end } = serialize(
        s.doc,
        s.selection.from,
        s.selection.to,
      );
      latest.current.cursor.current = start;
      latest.current.selection(writingSelection(s));
      if (changed) latest.current.change(text, lineStyles(s.doc));
      else if (text === latest.current.value)
        latest.current.capture(start, end);
    }
    const v: EditorView = new EditorView(host.current!, {
      state: state(latest.current),
      attributes: {
        "aria-label": latest.current.label,
        role: "textbox",
        "aria-multiline": "true",
      },
      editable: () => !latest.current.busy,
      clipboardTextSerializer: (slice) =>
        slice.content.textBetween(0, slice.content.size, "\n", (n) =>
          n.type === schema.nodes.math
            ? (n.attrs.raw ?? "\\(" + n.attrs.source + "\\)")
            : "",
        ),
      nodeViews: {
        math(node) {
          const dom = document.createElement("span");
          dom.className = node.attrs.display ? "equation" : "inline-math";
          dom.title = node.attrs.source;
          dom.contentEditable = "false";
          if (!renderMath(dom, node.attrs.source, !node.attrs.display)) {
            dom.textContent =
              node.attrs.raw ?? "\\(" + node.attrs.source + "\\)";
            dom.classList.add("invalid-math");
          }
          return { dom, ignoreMutation: () => true };
        },
      },
      handlePaste: (_v, event) => {
        const image = Array.from(event.clipboardData?.files ?? []).find((f) =>
          f.type.startsWith("image/"),
        );
        if (!image || latest.current.busy) return false;
        latest.current.pasteImage(image);
        return true;
      },
      handleDOMEvents: {
        focus: (v) => {
          latest.current.activate(v);
          remember(v.state);
          return false;
        },
      },
      dispatchTransaction(tr) {
        const next = v.state.apply(tr);
        v.updateState(next);
        if (tr.selectionSet || tr.docChanged) remember(next, tr.docChanged);
        else if (tr.storedMarksSet)
          latest.current.selection(writingSelection(next));
      },
    });
    view.current = v;
    return () => {
      v.destroy();
      view.current = undefined;
    };
  }, []);
  useLayoutEffect(() => {
    const v = view.current!;
    if (
      serialize(v.state.doc).text !== props.value ||
      JSON.stringify(lineStyles(v.state.doc)) !==
        JSON.stringify(props.styles?.length ? props.styles : undefined)
    ) {
      if (!v.state.doc.eq(documentOf(props.value, props.styles))) {
        v.updateState(state(props));
        if (v.hasFocus()) latest.current.selection(writingSelection(v.state));
      }
    }
    const range =
      props.quote && quoteRange(v.state.doc, props.value, props.quote);
    const decorations =
      range &&
      DecorationSet.create(v.state.doc, [
        Decoration.inline(range.from, range.to, { class: "mentor-highlight" }),
      ]);
    const original = v.state.doc;
    if (props.busy && v.hasFocus()) resume.current = true;
    v.setProps({
      decorations: (state) =>
        state.doc === original ? decorations : undefined,
      editable: () => !props.busy,
      attributes: {
        "aria-label": props.label,
        role: "textbox",
        "aria-multiline": "true",
      },
    });
    if (!props.busy && resume.current) {
      resume.current = false;
      if (
        document.activeElement === document.body &&
        !document.querySelector("dialog[open]")
      )
        v.focus();
    }
  }, [props.value, props.styles, props.busy, props.label, props.quote]);
  return (
    <div className="visual">
      <div ref={host} className={props.value ? "writing" : "writing blank"} />
    </div>
  );
}
