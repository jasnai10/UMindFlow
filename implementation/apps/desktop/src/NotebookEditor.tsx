import { defaultLine } from "./formatting";
import {
  useRef,
  useState,
  useLayoutEffect,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Icon } from "./WorkspaceIcon";
import { SectionTitle } from "./SectionTitle";
import {
  levelSizes,
  localDefaults,
  headingDefaults,
  titleCSS,
  type TitleTarget,
} from "./titleStyle";
import { visualBlock } from "./project";
import { Construction } from "./Construction";
import { Grip } from "./usePlacement";
import { pageColumns } from "./pageColumns";
import { WritingTools } from "./WritingTools";
import type { EditorView } from "prosemirror-view";
import { Resource } from "./Resource";
import type { PageLayout, NewContent } from "./contracts.generated";
import { configure, insertAt } from "./editor";
import { VisualEditor } from "./VisualEditor";
import type { WritingSelection } from "./visual";
import { Figure } from "./Figure";
import type { Block, Section, NoteRole } from "./contracts.generated";
import { Modal, type Selection } from "./Assistance";
import {
  append,
  beforeSection,
  branch,
  removeSection,
  stepBlock,
  roles,
  withText,
  content,
  format,
  merge,
  move,
  outline,
  remove,
  rename,
  replace,
  shift,
  source,
  split,
  styleSection,
  type Draft,
  type Format,
} from "./editor";
import { Formula, MathText, Paragraph } from "./MathText";
import { continueList, toggleBold, toggleBullets, bullet } from "./formatting";

const formats: Record<Format, string> = {
  resource: "Recurso",
  paragraph: "Párrafo",
  h1: "Encabezado",
  h2: "Título 2",
  h3: "Título 3",
  list: "Lista",
  equation: "Ecuación · LaTeX",
  typst: "Ecuación · Typst",
  image: "Figura",
  note: "Nota científica",
};

export function ReadBlock({ block }: { block: Block }) {
  const b = visualBlock(block);
  switch (b.type) {
    case "resource":
      return <Resource value={b.content} />;
    case "paragraph":
      return <Paragraph text={b.content.text} styles={b.content.styles} />;
    case "heading": {
      const Heading = (["h3", "h4", "h5"] as const)[b.content.level - 1];
      return (
        <Heading style={titleCSS(b.content.style)}>
          <MathText text={b.content.text} />
        </Heading>
      );
    }
    case "equation":
      return <Formula source={b.content.source} format={b.content.format} />;
    case "image":
      return <Figure {...b.content} />;
    case "note":
      return (
        <div className="note">
          <strong>{roles[b.content.role]}</strong>
          <Paragraph text={b.content.text} />
        </div>
      );
    case "list":
      return (
        <ul>
          {b.content.items.map((item, i) => (
            <li key={i}>
              <MathText text={item} />
            </li>
          ))}
        </ul>
      );
  }
}

type Props = {
  constructionHost: HTMLElement | null;
  documentDraft: Draft;
  viewPages: () => void;
  mirror?: boolean;

  practice?: (sectionId: string) => void;
  visual: boolean;
  capture: (selection: Selection) => void;
  layout: PageLayout;
  addMedia: (s: Section, file: File, index: number) => void;
  addImage: (s: Section, file: File, index?: number) => void;
  assist?: (selection: Selection) => void;
  quote?: Selection;
  draft: Draft;
  change: (next: Draft) => void;
  readOnly: boolean;
  busy: boolean;
  showIds: boolean;
  parent: string | null;
  subsection: (id: string) => void;
  form: ReactNode;
};

type BlockProps = Pick<
  Props,
  "draft" | "change" | "busy" | "assist" | "visual" | "capture" | "quote"
> & {
  toolbar?: HTMLDivElement | null;
  lastSection: boolean;
  moved: (draft: Draft, blockId: string) => void;
  mirror?: boolean;
  selection: (line: WritingSelection) => void;
  activate: (view: EditorView) => void;
  pasteImage: (file: File) => void;
  section: Section;
  index: number;
};
function EditBlock({
  toolbar,
  lastSection,
  moved,
  mirror,

  selection,
  activate,
  pasteImage,
  assist,
  quote,
  visual,
  capture,
  draft: d,
  change,
  busy,
  section: s,
  index: i,
}: BlockProps) {
  const original = s.blocks[i];
  const b = original && visual ? visualBlock(original) : original;
  const field = useRef<HTMLTextAreaElement>(null);
  const [hint, setHint] = useState("");
  const type = b ? format(b) : "paragraph";
  const text = b ? source(b) : "";
  const heading = type.startsWith("h");
  const rich = visual && type === "paragraph";
  useLayoutEffect(() => {
    const el = field.current;
    if (!el || !heading || !visual) return;
    function resize() {
      if (!el) return;
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el.parentElement!);
    return () => observer.disconnect();
  }, [heading, visual, text, b?.content, d.layout?.preamble]);
  const equation = type === "equation" || type === "typst";
  const cursor = useRef(0);
  const range = useRef([0, 0]);
  function select(a: number, end: number, send = false) {
    if (!b || b.type !== "paragraph" || original?.type !== "paragraph") return;
    range.current = [a, end];
    const sel = {
      targetBlockId: b.blockId,
      start: a === end ? 0 : Array.from(text.slice(0, a)).length,
      fragment: a === end ? text : text.slice(a, end),
    };
    capture(sel);
    if (send) assist?.(sel);
  }
  function mark(action: typeof continueList) {
    const node = field.current!;
    const result = action(text, node.selectionStart, node.selectionEnd);
    if (!result || busy) return false;
    update(type, result.text);
    requestAnimationFrame(() => {
      node.focus();
      node.setSelectionRange(result.start, result.end);
    });
    return true;
  }
  const preview =
    type === "list" ||
    text.includes("**") ||
    text.includes("\\(") ||
    text.split("\n").some((line) => bullet.test(line));
  function update(next: Format, value: string) {
    setHint("");
    change(
      replace(
        d,
        s,
        i,
        b && type === next ? withText(b, value) : content(next, value),
      ),
    );
  }
  function divide() {
    const cut = rich ? cursor.current : field.current!.selectionStart;
    if (rich && text.slice(0, cut).split("**").length % 2 === 0) {
      setHint(
        "Coloca el cursor fuera de la negrita para dividir el párrafo sin cortar el formato.",
      );
      return;
    }
    const next = split(d, s, i, cut);
    if (next === d) {
      setHint("Coloca el cursor entre dos caracteres del párrafo.");
      field.current?.focus();
    } else {
      setHint("");
      change(next);
    }
  }
  const actions =
    !visual || toolbar ? (
      <div className="block-tools">
        {type !== "image" && type !== "resource" && (
          <select
            aria-label={"Tipo de bloque " + (i + 1) + " de " + s.title}
            value={type}
            disabled={busy}
            onChange={(e) => update(e.target.value as Format, text)}
          >
            {Object.entries(formats)
              .filter(([v]) => v !== "image" && v !== "resource")
              .map(([value, name]) => (
                <option
                  key={value}
                  value={value}
                  disabled={value.startsWith("h") && text.includes("\n")}
                >
                  {name}
                </option>
              ))}
          </select>
        )}
        {!visual &&
          !rich &&
          !equation &&
          type !== "image" &&
          type !== "resource" && (
            <button
              className="bold-tool"
              title="Negrita (Ctrl+B)"
              aria-label="Negrita"
              disabled={busy}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => mark(toggleBold)}
            >
              <strong>N</strong>
            </button>
          )}
        {!rich && type === "paragraph" && (
          <button
            className="bullet-tool"
            title="Viñetas (Ctrl+Mayús+8)"
            disabled={busy}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => mark(toggleBullets)}
          >
            <span aria-hidden="true">• </span>Viñetas
          </button>
        )}
        {type === "list" && <span>Un elemento por línea</span>}
        {b && (
          <>
            {type === "paragraph" && original?.type === "paragraph" && (
              <button
                className="divide"
                disabled={busy || text.length < 2}
                onClick={divide}
              >
                Dividir
              </button>
            )}
            {type === "paragraph" &&
              original?.type === "paragraph" &&
              s.blocks[i + 1]?.type === "paragraph" && (
                <button
                  className="join"
                  disabled={busy}
                  onClick={() => change(merge(d, s, i))}
                >
                  Unir al siguiente
                </button>
              )}
            {type === "paragraph" && original?.type === "paragraph" && (
              <button
                className="assist"
                disabled={!assist || busy || !text.trim()}
                title={
                  assist
                    ? "Usa la selección o el párrafo completo"
                    : "Guarda la revisión para pedir asistencia"
                }
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  if (rich) select(range.current[0], range.current[1], true);
                  else
                    select(
                      field.current!.selectionStart,
                      field.current!.selectionEnd,
                      true,
                    );
                }}
              >
                Asistencia
              </button>
            )}
            <div className="block-actions">
              {!visual &&
                s.blocks.length > 1 &&
                [-1, 1].map((step) => (
                  <button
                    key={step}
                    aria-label={
                      (step === -1 ? "Subir" : "Bajar") +
                      " bloque " +
                      (i + 1) +
                      " de " +
                      s.title
                    }
                    disabled={busy || !s.blocks[i + step]}
                    onClick={() => change(shift(d, s, i, i + step))}
                  >
                    {step === -1 ? "↑" : "↓"}
                  </button>
                ))}
              {!visual && (
                <button
                  className="remove"
                  disabled={busy}
                  onClick={() => change(remove(d, s, i))}
                >
                  Quitar
                </button>
              )}
            </div>
          </>
        )}
      </div>
    ) : null;
  return (
    <div
      className="edit-block"
      data-format={type}
      data-content={b ? "" : undefined}
    >
      {b?.type === "resource" ? (
        <Resource
          value={b.content}
          raw={!visual}

          change={
            busy
              ? undefined
              : (value) =>
                  change(replace(d, s, i, { type: "resource", ...value }))
          }
        />
      ) : (
        <>
          {b?.type === "image" && <Figure {...b.content} caption="" />}
          {b?.type === "note" && (
            <select
              aria-label="Clase de nota"
              disabled={busy}
              value={b.content.role}
              onChange={(e) =>
                change(
                  replace(d, s, i, {
                    type: "note",
                    role: e.target.value as NoteRole,
                    text,
                  }),
                )
              }
            >
              {Object.entries(roles).map(([role, name]) => (
                <option key={role} value={role}>
                  {name}
                </option>
              ))}
            </select>
          )}
          {rich ? (
            <VisualEditor
              activate={activate}
              quote={quote}
              pasteImage={pasteImage}
              busy={busy}
              label={"Contenido de " + s.title + " · " + (i + 1)}
              value={text}
              selection={selection}
              styles={b?.type === "paragraph" ? b.content.styles : undefined}
              change={(text, styles) =>
                change(replace(d, s, i, { type: "paragraph", text, styles }))
              }
              cursor={cursor}
              capture={select}
            />
          ) : (
            <textarea
              onSelect={(e) =>
                select(
                  e.currentTarget.selectionStart,
                  e.currentTarget.selectionEnd,
                )
              }
              onFocus={(e) =>
                select(
                  e.currentTarget.selectionStart,
                  e.currentTarget.selectionEnd,
                )
              }
              ref={field}
              style={
                visual && b?.type === "heading"
                  ? titleCSS(b.content.style)
                  : undefined
              }
              value={text}
              aria-label={
                "Contenido de " + s.title + (i ? " · " + (i + 1) : "")
              }
              readOnly={busy}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing || equation || type === "image")
                  return;
                if (visual && heading && e.key === "Enter" && !busy) {
                  e.preventDefault();
                  if (s.blocks[i + 1]?.type !== "paragraph")
                    change(insertAt(d, s, i + 1, content("paragraph", "")));
                  requestAnimationFrame(() =>
                    document
                      .getElementById("section-" + s.sectionId)
                      ?.querySelectorAll(".edit-block")
                      [i + 1]?.querySelector<HTMLElement>(".ProseMirror")
                      ?.focus(),
                  );
                  return;
                }
                const mod = e.ctrlKey || e.metaKey;
                if (
                  !(visual && heading) &&
                  mod &&
                  e.key.toLowerCase() === "b" &&
                  mark(toggleBold)
                )
                  e.preventDefault();
                if (type === "paragraph") {
                  if (
                    mod &&
                    e.shiftKey &&
                    e.code === "Digit8" &&
                    mark(toggleBullets)
                  )
                    e.preventDefault();
                  if (
                    e.key === "Enter" &&
                    !mod &&
                    !e.shiftKey &&
                    mark(continueList)
                  )
                    e.preventDefault();
                }
              }}
              rows={heading || type === "image" ? 1 : equation ? 2 : 3}
              placeholder={
                type === "image"
                  ? "Pie de figura o descripción"
                  : type === "typst"
                    ? "Matemática Typst, por ejemplo v = frac(d, t)"
                    : type === "equation"
                      ? "Escribe LaTeX sin los delimitadores $$"
                      : type === "list"
                        ? "Escribe un elemento por línea"
                        : heading
                          ? "Texto del encabezado"
                          : "Escribe una explicación…"
              }
              onChange={(e) => {
                const value = e.target.value;
                if (heading && value.includes("\n")) {
                  setHint(
                    "El encabezado ocupa una sola línea. Usa un párrafo para pegar varias líneas.",
                  );
                  return;
                }
                update(type, value);
              }}
            />
          )}
          {equation && (
            <div className="quick equation-tools">
              {[
                ["Fracción", "\\frac{a}{b}", "frac(a, b)"],
                ["Raíz", "\\sqrt{x}", "sqrt(x)"],
                ["Integral", "\\int_a^b f(x)\\,dx", "integral_a^b f(x) dif x"],
                ["Vector", "\\vec{E} = -\\nabla V", "arrow(E) = -nabla V"],
              ].map(([name, tex, typ]) => (
                <button
                  key={name}
                  disabled={busy}
                  onClick={() => {
                    const input = field.current!,
                      example = type === "typst" ? typ : tex;
                    const a = input.selectionStart,
                      end = input.selectionEnd;
                    update(type, text.slice(0, a) + example + text.slice(end));
                    requestAnimationFrame(() => {
                      input.focus();
                      input.setSelectionRange(a, a + example.length);
                    });
                  }}
                >
                  {name}
                </button>
              ))}
              <small>Se centra en la página</small>
            </div>
          )}
          {equation && text && (
            <div
              className="editable-formula"
              role="button"
              tabIndex={0}
              aria-label="Editar ecuación"
              onClick={() => field.current?.focus()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  field.current?.focus();
                }
              }}
            >
              <Formula
                source={text}
                format={type === "typst" ? "typst" : "latex"}
              />
            </div>
          )}
          {!rich && !equation && type !== "image" && b && preview && (
            <div className="inline-preview">
              <ReadBlock block={b} />
            </div>
          )}
        </>
      )}
      {!visual ? actions : toolbar ? createPortal(actions, toolbar) : null}
      {visual && !mirror && b && (
        <div className="item-actions block-movement">
          <Grip disabled={busy} />
          {([-1, 1] as const).map((step) => (
            <button
              type="button"
              key={step}
              className={step < 0 ? "block-up" : "block-down"}
              aria-label={
                (step < 0 ? "Subir" : "Bajar") +
                " bloque " +
                (i + 1) +
                " de " +
                s.title
              }
              title={
                step < 0
                  ? i === 0 && !s.isBody
                    ? "Mover antes de «" + s.title + "»"
                    : "Subir bloque"
                  : i === s.blocks.length - 1 && !lastSection
                    ? "Mover a la sección siguiente"
                    : "Bajar bloque"
              }
              disabled={
                busy ||
                (step < 0
                  ? !!s.isBody && i === 0
                  : lastSection && i === s.blocks.length - 1)
              }
              onClick={() => moved(stepBlock(d, s, i, step), b.blockId)}
            >
              {step < 0 ? "↑" : "↓"}
            </button>
          ))}
          <button
            type="button"
            className="trash-block"
            aria-label={"Eliminar bloque " + (i + 1) + " de " + s.title}
            title="Eliminar bloque · Ctrl+Z para deshacer"
            disabled={busy}
            onClick={(e) => {
              const sheet = e.currentTarget.closest<HTMLElement>(".sheet");
              change(remove(d, s, i));
              requestAnimationFrame(() =>
                sheet?.focus({ preventScroll: true }),
              );
            }}
          >
            <Icon name="delete" size={16} />
          </button>
        </div>
      )}
      {hint && <p role="status">{hint}</p>}
    </div>
  );
}

export function NotebookEditor(props: Props) {
  const {
    draft: d,
    change,
    readOnly,
    busy,
    showIds,
    form,
    parent,
    subsection,
  } = props;
  function insert(s: Section, format: Format, text = "") {
    change(append(d, s, content(format, text)));
    requestAnimationFrame(() => {
      const node = document.getElementById("section-" + s.sectionId);
      const controls = node?.querySelectorAll<HTMLElement>(
        ".edit-block textarea,.edit-block [contenteditable=true]",
      );
      controls?.item(controls.length - 1)?.focus();
    });
  }
  const [toolbar, setToolbar] = useState<HTMLDivElement | null>(null);
  const surface = useRef<HTMLDivElement>(null);
  const [deleting, setDeleting] = useState<string>();
  const [active, select] = useState<{ id: string; index: number }>();
  const [engaged, engage] = useState(false);
  useLayoutEffect(() => {
    engage(false);
    if (readOnly || props.mirror || !props.visual) return;
    function detect(event: Event) {
      const node = event.target;
      if (
        !(node instanceof Element) ||
        node.closest(".editor-tools,dialog,.color-palette")
      )
        return;
      const target =
        surface.current?.contains(node) &&
        node.closest(".sheet-title,.edit-block");
      if (!target || node.closest(".item-actions")) {
        engage(false);
        return;
      }
      const id = target.closest<HTMLElement>(".sheet")?.dataset.id;
      const index = Number(
        target.closest<HTMLElement>("[data-block-index]")?.dataset.blockIndex ??
          -1,
      );
      if (id) {
        select({ id, index });
        engage(true);
      }
    }
    document.addEventListener("pointerdown", detect, true);
    document.addEventListener("focusin", detect, true);
    return () => {
      document.removeEventListener("pointerdown", detect, true);
      document.removeEventListener("focusin", detect, true);
    };
  }, [props.visual, readOnly, props.mirror]);
  const [line, describe] = useState<WritingSelection>({
    style: defaultLine,
    prefix: "",
    size: null,
  });
  const pm = useRef<EditorView | null>(null);
  const current =
    d.sections.find((s) => s.sectionId === active?.id) ?? d.sections[0];
  const index = active?.id === current?.sectionId ? (active?.index ?? 0) : 0;
  const position = Math.min(index + 1, current?.blocks.length ?? 0);
  function editBlock(next: Draft, blockId: string) {
    const section = next.sections.find((s) =>
      s.blocks.some((b) => b.blockId === blockId),
    );
    if (!section) return;
    const id = section.sectionId;
    const index = section.blocks.findIndex((b) => b.blockId === blockId);
    change(next);
    select({ id, index });
    requestAnimationFrame(() => {
      const node = document
        .getElementById("section-" + id)
        ?.querySelector<HTMLElement>('[data-block-index="' + index + '"]');
      node?.scrollIntoView({ block: "nearest" });
      node
        ?.querySelector<HTMLElement>("textarea,[contenteditable=true],input")
        ?.focus({ preventScroll: true });
    });
  }
  function addHere(value: NewContent) {
    const empty = current.blocks[index];
    if (
      value.type !== "paragraph" &&
      empty?.type === "paragraph" &&
      !empty.content.text &&
      !empty.content.styles?.length
    ) {
      editBlock(replace(d, current, index, value), empty.blockId);
      return;
    }
    const next = insertAt(d, current, position, value);
    const id = next.sections.find((s) => s.sectionId === current.sectionId)!
      .blocks[position].blockId;
    editBlock(next, id);
  }
  function insertBefore(section: Section) {
    const destination = beforeSection(d, section);
    if (!destination) return;
    const { draft, section: prior } = destination;
    const next = append(draft, prior, content("paragraph", ""));
    editBlock(
      next,
      next.sections.find((s) => s.sectionId === prior.sectionId)!.blocks.at(-1)!
        .blockId,
    );
  }
  const doomed = deleting && d.sections.find((s) => s.sectionId === deleting);
  const removed = doomed ? branch(d, doomed) : [];
  const blockCount = removed.reduce((sum, s) => sum + s.blocks.length, 0);
  const rows = outline(d.sections);
  const sizes = levelSizes(props.layout);
  const titles = new Map(d.sections.map((s) => [s.sectionId, s.title]));
  const selected = current?.blocks[index];
  const activeBlock = selected && visualBlock(selected);
  const activeRow = rows.find((r) => r.section === current);
  const sectionTarget = index === -1 && activeRow && !current.isBody;
  const title: TitleTarget | undefined = sectionTarget
    ? {
        kind: "section",
        baseSize:
          sizes[Math.min(3, activeRow.depth) - 1] ??
          headingDefaults[Math.min(3, activeRow.depth) - 1],
        style: current.titleStyle ?? {},
        set: (style) => change(styleSection(d, current, style)),
      }
    : activeBlock?.type === "heading"
      ? {
          kind: "heading",
          baseSize:
            sizes[activeBlock.content.level - 1] ??
            localDefaults[activeBlock.content.level - 1],
          style: activeBlock.content.style ?? {},
          set: (style) =>
            change(
              replace(d, current, index, {
                type: "heading",
                ...activeBlock.content,
                style: Object.keys(style).length ? style : undefined,
              }),
            ),
        }
      : undefined;
  function activateTitle(id: string) {
    pm.current = null;
    select({ id, index: -1 });
  }
  return (
    <div
      className={
        props.visual && !readOnly ? "writing-surface" : "document-body"
      }
      ref={surface}
      tabIndex={-1}
      inert={props.mirror}
      onKeyDown={(e) => {
        if (
          !title ||
          readOnly ||
          busy ||
          props.mirror ||
          !props.visual ||
          (!e.ctrlKey && !e.metaKey) ||
          e.altKey ||
          e.nativeEvent.isComposing ||
          !(e.target as Element).closest(
            '.sheet-title h2,.edit-block[data-format^="h"] textarea',
          )
        )
          return;
        const mark = ({ b: "bold", i: "italic", u: "underline" } as const)[
          e.key.toLowerCase() as "b" | "i" | "u"
        ];
        if (!mark) return;
        e.preventDefault();
        title.set({
          ...title.style,
          [mark]: !(title.style[mark] ?? mark === "bold"),
        });
      }}
      data-numbered={
        props.layout.format === "latex" || !!props.layout.front?.contents
      }
      style={
        {
          "--local-1": (sizes[0] ?? localDefaults[0]) + "pt",
          "--local-2": (sizes[1] ?? localDefaults[1]) + "pt",
          "--local-3": (sizes[2] ?? localDefaults[2]) + "pt",
          "--level-1": (sizes[0] ?? headingDefaults[0]) + "pt",
          "--level-2": (sizes[1] ?? headingDefaults[1]) + "pt",
          "--level-3": (sizes[2] ?? headingDefaults[2]) + "pt",
        } as CSSProperties
      }
    >
      {props.constructionHost &&
        current &&
        !readOnly &&
        !props.mirror &&
        props.visual &&
        createPortal(
          <Construction
            surface={surface}
            draft={props.documentDraft}
            current={current}
            index={index}
            change={change}
            editBlock={editBlock}
            addSection={subsection}
            before={() => insertBefore(current)}
            view={props.viewPages}
            busy={busy}
            pageText={(count) => {
              const next = pageColumns(d, count, pm.current);
              if (next !== d) change(next);
            }}
          />,
          props.constructionHost,
        )}
      {current && !readOnly && !props.mirror && props.visual && (
        <WritingTools
          enabled={
            engaged &&
            active?.id === current.sectionId &&
            index <= current.blocks.length
          }
          canFormat={
            activeBlock?.type !== "image" && activeBlock?.type !== "resource"
          }
          title={title}
          mount={setToolbar}
          line={line}
          layout={props.layout}
          busy={busy}
          rich={
            !title &&
            (!activeBlock || visualBlock(activeBlock).type === "paragraph")
          }
          configure={(layout) => change(configure(d, layout))}
          insert={addHere}
          image={(file) => props.addImage(current, file, position)}
          media={(file) => props.addMedia(current, file, position)}
          apply={(cmd, refocus = true) => {
            if (
              !pm.current ||
              pm.current.isDestroyed ||
              pm.current.dom.closest(".sheet")?.id !==
                "section-" + current.sectionId ||
              pm.current.dom
                .closest("[data-block-index]")
                ?.getAttribute("data-block-index") !== String(index)
            )
              document
                .getElementById("section-" + current.sectionId)
                ?.querySelector<HTMLElement>(
                  '[data-block-index="' + index + '"] .ProseMirror',
                )
                ?.focus();
            const v = pm.current;
            if (v && !v.isDestroyed) {
              cmd(v.state, v.dispatch, v);
              if (refocus) v.focus();
            }
          }}
        />
      )}
      {doomed &&
        !readOnly &&
        !props.mirror &&
        createPortal(
          <Modal
            title="Eliminar sección"
            onClose={() => setDeleting(undefined)}
          >
            <p>
              ¿Eliminar «{doomed.title || "Sin título"}»
              {removed.length > 1
                ? " y " +
                  (removed.length - 1) +
                  (removed.length === 2 ? " subsección" : " subsecciones")
                : ""}
              ?
            </p>
            <p>
              {blockCount
                ? "Se retirarán los bloques de contenido (" + blockCount + "). "
                : ""}
              Puedes deshacer este cambio. Las revisiones anteriores se
              conservan.
            </p>
            <div className="row">
              <button type="button" onClick={() => setDeleting(undefined)}>
                Cancelar
              </button>
              <button
                type="button"
                id="confirm-delete-section"
                disabled={busy}
                onClick={() => {
                  change(removeSection(d, doomed));
                  setDeleting(undefined);
                  select(undefined);
                  requestAnimationFrame(() =>
                    surface.current?.focus({ preventScroll: true }),
                  );
                }}
              >
                Eliminar sección
              </button>
            </div>
          </Modal>,
          document.body,
        )}
      {rows.map(({ section: s, number, depth, index, count }, order) => {
        const id = s.sectionId;
        // El último recurso deja una posición de escritura sin persistir un párrafo vacío.
        const tail =
          !readOnly &&
          (!s.blocks.length ||
            (props.visual &&
              rows.at(-1)?.section === s &&
              visualBlock(s.blocks.at(-1)!).type !== "paragraph"));
        const blocks = tail ? [...s.blocks, undefined] : s.blocks;
        return (
          <section
            key={id}
            className={"sheet" + (depth > 1 ? " nested" : "")}
            data-id={id}
            data-order={order}
            id={props.mirror ? undefined : "section-" + id}
            tabIndex={-1}
            data-depth={depth}
            onFocus={(e) => {
              if (e.currentTarget === e.target) {
                pm.current = null;
                select({ id, index: s.isBody ? 0 : -1 });
              }
            }}
          >
            {!s.isBody && (
              <div
                className="row sheet-title"
                onClick={(e) => {
                  if (
                    !readOnly &&
                    props.visual &&
                    !(e.target as HTMLElement).closest("button,h2")
                  )
                    e.currentTarget.querySelector("h2")?.focus();
                }}
              >
                <small>
                  <span>{number}</span>
                  {s.parentSectionId && titles.get(s.parentSectionId)}
                </small>
                <SectionTitle
                  section={s}
                  editable={!readOnly && !props.mirror && !busy}
                  activate={() => activateTitle(id)}
                  before={props.visual ? () => insertBefore(s) : undefined}
                  change={(text) => change(rename(d, id, text))}
                />
                {readOnly && props.practice && (
                  <button
                    className="practice-section"
                    onClick={() => props.practice?.(id)}
                    aria-label={"Ponerme a prueba en " + s.title}
                  >
                    Ponerme a prueba
                  </button>
                )}
                {!readOnly && !props.mirror && (
                  <div className="item-actions section-movement">
                    {props.visual && <Grip disabled={busy} />}
                    {[-1, 1].map((step) => (
                      <button
                        key={step}
                        title={step < 0 ? "Subir sección" : "Bajar sección"}
                        aria-label={
                          (step === -1 ? "Subir " : "Bajar ") + s.title
                        }
                        disabled={
                          busy || index + step < 0 || index + step >= count
                        }
                        onClick={() => change(move(d, s, step))}
                      >
                        {step === -1 ? "↑" : "↓"}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="trash-section"
                      title="Eliminar sección"
                      aria-label={"Eliminar sección " + s.title}
                      disabled={busy}
                      onClick={() => setDeleting(id)}
                    >
                      <Icon name="delete" size={16} />
                    </button>
                  </div>
                )}
              </div>
            )}
            {showIds && <code>Sección {id}</code>}
            {blocks.map((block, i) => (
              <div
                key={i}
                data-block-index={i}
                data-block-id={block?.blockId}
                tabIndex={block?.type === "heading" ? -1 : undefined}
                className={!block && i > 0 ? "continue-writing" : undefined}
                onFocusCapture={() => select({ id, index: i })}
              >
                {readOnly ? (
                  block && <ReadBlock block={block} />
                ) : (
                  <EditBlock
                    mirror={props.mirror}
                    toolbar={
                      !props.mirror &&
                      current === s &&
                      (active?.id === id ? active.index : 0) === i
                        ? toolbar
                        : null
                    }
                    lastSection={order === rows.length - 1}
                    moved={editBlock}
                    selection={describe}
                    activate={(v) => {
                      pm.current = v;
                    }}
                    pasteImage={(file) => props.addImage(s, file, i + 1)}
                    assist={props.assist}
                    quote={
                      props.quote?.targetBlockId === block?.blockId
                        ? props.quote
                        : undefined
                    }
                    capture={props.capture}
                    visual={props.visual}
                    draft={d}
                    section={s}
                    change={change}
                    index={i}
                    busy={busy}
                  />
                )}
                {showIds && block && (
                  <code>
                    Bloque {block.blockId}
                    {block.predecessorIds && (
                      <>
                        <br />
                        Antecedentes {block.predecessorIds.join(" · ")}
                      </>
                    )}
                  </code>
                )}
              </div>
            ))}
            {!readOnly && !props.visual && (
              <div
                className="sheet-actions"
                aria-label="Insertar en la sección"
              >
                <button
                  className="link"
                  disabled={busy || !s.blocks.length}
                  onClick={() => insert(s, "paragraph")}
                >
                  + Párrafo
                </button>
                <button
                  className="link"
                  title="Crea una rama numerada en el índice"
                  disabled={busy}
                  aria-label={
                    s.isBody
                      ? "Añadir sección"
                      : "Añadir subsección de " + s.title
                  }
                  onClick={() => subsection(s.isBody ? "" : id)}
                >
                  {s.isBody ? "+ Sección" : "+ Subsección"}
                </button>
                <button
                  className="link add-heading"
                  disabled={busy}
                  title="Marca un cambio de tema dentro de esta sección, sin numerarlo"
                  onClick={() => insert(s, "h2")}
                >
                  Encabezado sin número
                </button>
                <button
                  className="link add-list"
                  disabled={busy}
                  onClick={() => insert(s, "paragraph", "- ")}
                >
                  Lista
                </button>
                <button
                  className="link add-equation"
                  disabled={busy}
                  onClick={() => insert(s, "equation")}
                >
                  ∑ Ecuación
                </button>
                <label
                  className="add-image"
                  title="Se incluye una copia local de hasta 2000 píxeles"
                >
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    aria-label="Insertar imagen"
                    disabled={busy}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (file) props.addImage(s, file);
                    }}
                  />
                  Imagen
                </label>
                <button
                  className="link add-note"
                  disabled={busy}
                  onClick={() => insert(s, "note")}
                >
                  Nota científica
                </button>
              </div>
            )}
            {!readOnly && parent === id && form}
          </section>
        );
      })}
      {!readOnly && parent === null && form}
    </div>
  );
}
