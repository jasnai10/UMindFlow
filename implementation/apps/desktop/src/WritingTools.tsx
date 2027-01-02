import { FamilyPicker, SpacingPicker, IndentIcon } from "./TextControls";
import { useRef, useState, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./WorkspaceIcon";
import { FontPicker } from "./MeasureControl";
import { ColorPalette } from "./ColorPalette";
import { ToolIcon, ToolGroup, WritingDialog } from "./WritingDialog";
import { bodySize, amendTitle, type TitleTarget } from "./titleStyle";
import type { TitleStyle } from "./contracts.generated";
import { toggleMark } from "prosemirror-commands";
import type { Command } from "prosemirror-state";
import {
  schema,
  paint,
  bullets,
  underline,
  paragraph,
  indent,
  listStyle,
  type WritingSelection,
} from "./visual";
import type { LineStyle, PageLayout, NewContent } from "./contracts.generated";
import { content } from "./editor";
import { levelSizes, setHeadingSize } from "./headingSizes";

type Props = {
  enabled: boolean;
  canFormat: boolean;
  title?: TitleTarget;
  mount: (node: HTMLDivElement | null) => void;
  line: WritingSelection;
  layout: PageLayout;
  configure: (layout: PageLayout) => void;
  apply: (command: Command, refocus?: boolean) => void;
  insert: (value: NewContent) => void;
  image: (file: File) => void;
  media: (file: File) => void;
  busy: boolean;
  rich: boolean;
};

function FontSize({
  line,
  layout,
  apply,
  rich,
  title: target,
}: Pick<Props, "line" | "layout" | "apply" | "rich" | "title">) {
  const size = target ? (target.style.size ?? null) : line.size;
  const base = target?.baseSize ?? bodySize;
  const reason =
    !target && layout.format === "markdown"
      ? "Markdown conserva el tamaño del tema. Para elegir puntos usa Typst o LaTeX."
      : !rich && !target
        ? "Coloca el cursor en un párrafo para ajustar el tamaño de letra."
        : size === "math"
          ? "Selecciona texto para ajustar el tamaño de letra."
          : "";
  const title =
    reason ||
    (target
      ? "Tamaño del título completo en puntos"
      : "Tamaño de letra en puntos para la selección o el texto que escribas");
  return (
    <FontPicker
      id="font-size"
      label="Tamaño de letra"
      title={title}
      size={size === "math" ? undefined : (size ?? undefined)}
      base={base}
      disabled={!!reason}
      onChange={(n, refocus) => {
        if (target) target.set(amendTitle(target.style, { size: n }));
        else apply(paint({ size: n ?? null }), refocus);
      }}
    />
  );
}

export function WritingTools({
  enabled,
  canFormat,
  title,
  mount,
  line,
  layout,
  configure,
  apply,
  insert,
  image,
  media,
  busy,
  rich,
}: Props) {
  const [host, setHost] = useState<HTMLElement | null>(null);
  useLayoutEffect(() => setHost(document.getElementById("writing-host")), []);
  useLayoutEffect(() => {
    const tools = host?.closest<HTMLElement>(".editor-tools");
    const workspace = tools?.closest<HTMLElement>(".workspace");
    if (!tools || !workspace) return;
    const resize = new ResizeObserver(() =>
      workspace.style.setProperty(
        "--visual-tools-height",
        tools.offsetHeight + "px",
      ),
    );
    resize.observe(tools);
    return () => {
      resize.disconnect();
      workspace.style.removeProperty("--visual-tools-height");
    };
  }, [host]);
  const disabled = busy || !enabled;
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, open] = useState<"insert" | "format">();
  const unavailable = disabled || (mode === "format" && !canFormat);
  useLayoutEffect(() => {
    if (unavailable) open(undefined);
  }, [unavailable]);
  function close() {
    // Devolver el foco antes de insertar o aplicar la marca a la selección conservada.
    dialog.current?.close();
    open(undefined);
  }
  function commit(command: Command) {
    close();
    apply(command);
  }

  const update = (values: Partial<PageLayout>) =>
    configure({ ...layout, ...values });
  function upload(
    label: string,
    accept: string,
    handle: (file: File) => void,
    cls: string,
  ) {
    return (
      <label
        className={cls}
        title={
          cls === "add-media" ? "Audio o vídeo de hasta 32 MiB" : undefined
        }
      >
        <ToolIcon name={cls === "add-media" ? "sound" : "picture"} />
        {label}
        <input
          type="file"
          aria-label={label}
          accept={accept}
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) {
              close();
              handle(file);
            }
          }}
        />
      </label>
    );
  }
  function button(
    label: string,
    cmd: Command,
    child: React.ReactNode,
    cls?: string,
    pressed?: boolean,
    titleAction?: () => void,
  ) {
    return (
      <button
        title={label}
        aria-label={label.split(" · ")[0]}
        className={cls}
        aria-pressed={enabled && (title || rich) ? pressed : undefined}
        disabled={title ? !titleAction : !rich}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => {
          if (mode) close();
          if (title) titleAction?.();
          else apply(cmd);
        }}
      >
        {child}
      </button>
    );
  }
  function patch(values: TitleStyle) {
    if (title) {
      if (mode) close();
      title.set(amendTitle(title.style, values));
    }
  }
  const bold = title ? (title.style.bold ?? true) : line.bold;
  const italic = title ? !!title.style.italic : line.italic;
  const underlined = title ? !!title.style.underline : line.underline;
  const decorated = layout.format !== "markdown" || !!title;
  if (!host) return null;
  function add(value: NewContent) {
    if (mode) close();
    insert(value);
  }
  const equation = () =>
    add(content(layout.format === "typst" ? "typst" : "equation", ""));
  const link = () =>
    add({ type: "resource", kind: "link", text: "", detail: "" });

  const alignments = (
    <div className="paragraph-tools" role="group" aria-label="Alineación">
      {(["left", "center", "right", "justify"] as const).map((align, i) => (
        <span key={align}>
          {button(
            [
              "Alinear a la izquierda",
              "Centrar",
              "Alinear a la derecha",
              "Justificar",
            ][i],
            paragraph({ align }),
            <svg
              aria-hidden
              width="17"
              height="17"
              viewBox="0 0 18 18"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              {[3, 7, 11, 15].map((y, n) => {
                const wide = n % 2 === 0 || align === "justify";
                const x =
                  wide || align === "left" ? 2 : align === "right" ? 7 : 4.5;
                return (
                  <path key={y} d={"M" + x + " " + y + "h" + (wide ? 14 : 9)} />
                );
              })}
            </svg>,
            "align-tool",
            (title ? (title.style.align ?? "left") : line.style.align) ===
              align,
            () => patch({ align }),
          )}
        </span>
      ))}
    </div>
  );
  const spacing = (
    <SpacingPicker
      label="Interlineado"
      disabled={!title && !rich}
      value={title ? title.style.spacing : line.style.spacing}
      change={(spacing) =>
        title
          ? patch({ spacing })
          : mode
            ? commit(paragraph({ spacing: spacing ?? 1.15 }))
            : apply(paragraph({ spacing: spacing ?? 1.15 }))
      }
    />
  );
  const indentation = (
    <div className="indent-tools" role="group" aria-label="Sangría">
      {([-1, 1] as const).map((by) => (
        <span key={by}>
          {button(
            by === 1 ? "Aumentar sangría" : "Reducir sangría",
            indent(by),
            <IndentIcon by={by} />,
            "indent-tool",
            undefined,
            () =>
              patch({
                indent: (Math.min(
                  6,
                  Math.max(0, (title?.style.indent ?? 0) + by),
                ) || undefined) as TitleStyle["indent"],
              }),
          )}
        </span>
      ))}
    </div>
  );
  const text = !!title || rich;
  const selectFirst = "Haz clic en el cuaderno para elegir dónde escribir.";
  return createPortal(
    <div className="writing-bar">
      <fieldset
        className="document-tools"
        aria-label="Documento"
        disabled={disabled}
      >
        <button
          className="insert-menu"
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={mode === "insert"}
          title={enabled ? "Insertar en el cuaderno" : selectFirst}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => open("insert")}
        >
          <Icon name="plus" size={17} /> Insertar <Icon name="down" size={15} />
        </button>
      </fieldset>
      <fieldset
        disabled={disabled}
        className="writing-tools"
        aria-label="Escritura visual"
      >
        <button
          className="paragraph-menu"
          disabled={disabled || !canFormat}
          aria-haspopup="dialog"
          aria-expanded={mode === "format"}
          title={enabled && canFormat ? "Formato de la selección" : selectFirst}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => open("format")}
        >
          Formato <Icon name="down" size={15} />
        </button>
        <FontSize
          line={line}
          layout={layout}
          apply={apply}
          rich={rich}
          title={title}
        />
        {button(
          "Negrita · Ctrl+B",
          toggleMark(schema.marks.strong),
          <strong>N</strong>,
          "bold-tool",
          bold,
          () => patch({ bold: !bold }),
        )}
        {button(
          "Cursiva · Ctrl+I",
          toggleMark(schema.marks.em),
          <em>C</em>,
          undefined,
          italic,
          () => patch({ italic: !italic }),
        )}
        {decorated && (
          <>
            {button(
              "Subrayado · Ctrl+U",
              underline,
              <u>S</u>,
              undefined,
              underlined,
              () => patch({ underline: !underlined }),
            )}
            <ColorPalette
              disabled={disabled || (!title && (!rich || line.size === "math"))}
              value={title ? title.style.color : line.color}
              onChange={(color) =>
                title
                  ? patch({ color: color ?? undefined })
                  : apply(paint({ color }))
              }
            />
          </>
        )}
        <div
          className="layout-tools"
          role="group"
          aria-label="Distribución del texto"
        >
          {decorated && (
            <>
              {alignments}
              {spacing}
              {indentation}
            </>
          )}
          {button(
            "Viñetas · Ctrl+Mayús+8",
            bullets,
            <svg
              width="17"
              height="17"
              viewBox="0 0 18 18"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden
            >
              {[4, 9, 14].map((y) => (
                <path key={y} d={"M2 " + y + "h1M6 " + y + "h10"} />
              ))}
            </svg>,
            "bullet-tool",
            !!line.prefix && !/^\d/.test(line.prefix),
          )}
        </div>
        <button
          className="fast-insert"
          aria-label="Insertar enlace"
          title="Insertar enlace"
          onClick={link}
        >
          <Icon name="link" />
        </button>
        <button
          className="fast-insert"
          aria-label="Insertar ecuación"
          title="Insertar ecuación"
          onClick={equation}
        >
          ∑
        </button>
      </fieldset>
      {mode && !unavailable && (
        <WritingDialog
          mode={mode}
          host={host}
          dialog={dialog}
          close={close}
          title={
            mode === "insert"
              ? "Insertar en el cuaderno"
              : title
                ? title.kind === "section"
                  ? "Formato de sección"
                  : "Formato de encabezado"
                : rich
                  ? "Formato de párrafo"
                  : "Formato del bloque"
          }
        >
          {mode === "insert" ? (
            <>
              {upload(
                "Figura",
                "image/png,image/jpeg,image/webp",
                image,
                "add-image",
              )}
              <button
                className="add-table"
                onClick={() =>
                  add({
                    type: "resource",
                    kind: "table",
                    text: "Magnitud\tValor\n\t",
                    detail: "",
                  })
                }
              >
                <ToolIcon name="table" /> Tabla
              </button>
              <button
                className="add-code"
                onClick={() =>
                  add({ type: "resource", kind: "code", text: "", detail: "" })
                }
              >
                <Icon name="code" /> Código
              </button>
              <button className="add-equation" onClick={equation}>
                <ToolIcon name="equation" /> Ecuación
              </button>
              <button className="add-link" onClick={link}>
                <Icon name="link" /> Enlace
              </button>
              {upload(
                "Audio o vídeo",
                "audio/mpeg,audio/ogg,audio/wav,audio/x-wav,audio/webm,audio/mp4,video/mp4,video/webm,video/ogg",
                media,
                "add-media",
              )}
            </>
          ) : (
            <>
              <ToolGroup
                cls="style-group"
                icon={<ToolIcon name="text" />}
                label={text ? "Estilo de texto" : "Opciones del bloque"}
              >
                {decorated && text && (
                  <>
                    <label>
                      Tipo de letra
                      <FamilyPicker
                        label="Tipo de letra"
                        value={title ? title.style.font : line.style.font}
                        disabled={!title && !rich}
                        change={(font) =>
                          title ? patch({ font }) : commit(paragraph({ font }))
                        }
                      />
                    </label>
                    {button(
                      title
                        ? "Restaurar estilo del título"
                        : "Quitar color, tamaño y subrayado",
                      paint({ size: null, color: null, underline: false }),
                      title
                        ? "Restaurar estilo del título"
                        : "Quitar color, tamaño y subrayado",
                      "reset-style",
                      undefined,
                      () => title?.set({}),
                    )}
                  </>
                )}
                <div
                  className="current-block-tools"
                  ref={mount}
                  onClickCapture={(event) => {
                    if ((event.target as Element).closest("button:enabled"))
                      close();
                  }}
                  onChangeCapture={close}
                />
                {layout.format === "typst" && text && (
                  <details className="heading-sizes">
                    <summary>
                      Tamaños de títulos <Icon name="down" size={13} />
                    </summary>
                    <small>
                      Se aplican a todas las secciones y encabezados del mismo
                      nivel.
                    </small>
                    {levelSizes(layout).map((size, i) => (
                      <div key={i} className="level-size">
                        Nivel {i + 1}
                        <FontPicker
                          id={"level-size-" + (i + 1)}
                          label={"Tamaño de títulos de nivel " + (i + 1)}
                          size={size}
                          onChange={(value) =>
                            update({
                              preamble: setHeadingSize(
                                layout.preamble,
                                i + 1,
                                value ?? 0,
                              ),
                            })
                          }
                        />
                      </div>
                    ))}
                  </details>
                )}
              </ToolGroup>
              {decorated && text && (
                <ToolGroup
                  cls="alignment-group"
                  icon={<Icon name="align" />}
                  label="Alineación y sangría"
                >
                  <div className="format-alignment">
                    {alignments}
                    {indentation}
                  </div>
                </ToolGroup>
              )}
              {rich && (
                <ToolGroup
                  cls="list-group"
                  icon={<Icon name="list" />}
                  label="Viñetas y numeración"
                >
                  <select
                    disabled={!rich}
                    aria-label="Estilo de lista"
                    title="Viñetas y numeración"
                    value=""
                    className="marker-choice"
                    onChange={(e) =>
                      commit(
                        listStyle(
                          e.target.value === "none" ? "" : e.target.value,
                        ),
                      )
                    }
                  >
                    <option disabled value="">
                      Listas
                    </option>
                    <option value="-">• Punto</option>
                    <option value="1.">1. Numerada</option>
                    {layout.format !== "markdown" && (
                      <>
                        <option value="◦">◦ Círculo</option>
                        <option value="▪">▪ Cuadrado</option>
                        <option value="–">– Guion</option>
                        <option value="✓">✓ Marca</option>
                      </>
                    )}
                    <option value="none">Sin lista</option>
                  </select>
                </ToolGroup>
              )}
              {decorated && text && (
                <ToolGroup
                  cls="line-group"
                  icon={<ToolIcon name="spacing" />}
                  label="Interlineado"
                >
                  {spacing}
                </ToolGroup>
              )}
              {decorated && rich && (
                <ToolGroup
                  cls="columns-group"
                  icon={<ToolIcon name="columns" />}
                  label="Columnas de la selección"
                >
                  <select
                    aria-label="Columnas de la selección"
                    title="Distribuir únicamente los párrafos seleccionados"
                    className="column-choice"
                    value={
                      line.mixedColumns ? "mixed" : (line.style.columns ?? "")
                    }
                    onChange={(e) =>
                      commit(
                        paragraph({
                          columns: (Number(e.target.value) ||
                            undefined) as LineStyle["columns"],
                        }),
                      )
                    }
                  >
                    {line.mixedColumns && (
                      <option value="mixed" disabled>
                        Varias distribuciones
                      </option>
                    )}
                    <option value="">Heredar de la página</option>
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n === 1 ? "1 columna" : n + " columnas"}
                      </option>
                    ))}
                  </select>
                  <small>
                    Solo cambia los párrafos seleccionados o el párrafo del
                    cursor.
                  </small>
                </ToolGroup>
              )}
            </>
          )}
        </WritingDialog>
      )}
    </div>,
    host,
  );
}
