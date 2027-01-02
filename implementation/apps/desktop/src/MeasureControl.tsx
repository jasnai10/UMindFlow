import { useRef, useState, type ReactNode } from "react";
import { levels, type PaperPreferences } from "./paper";
import { Icon } from "./WorkspaceIcon";
import "./fontSize.css";

const fontSizes = [
  8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 24, 26, 28, 32, 35, 36, 40,
  48, 56, 64, 72,
];

// Conservar la selección anterior al enfocar el campo numérico. ProseMirror
// restaura la suya al aplicar formato, aunque el comando reconstruya el texto.
function rememberEditor(origin: EventTarget | null) {
  if (
    !(origin instanceof HTMLElement) ||
    !origin.closest(".writing-surface,.cm-editor")
  )
    return;
  const selection = window.getSelection();
  const range =
    selection?.rangeCount && origin.contains(selection.anchorNode)
      ? selection.getRangeAt(0).cloneRange()
      : undefined;
  return () => {
    if (!origin.isConnected || document.activeElement === origin) return;
    origin.focus({ preventScroll: true });
    if (range && origin.contains(range.commonAncestorContainer)) {
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  };
}

type Props = {
  id: string;
  label: string;
  disabled?: boolean;
  title?: string;
};

function MeasureControl({
  id,
  label,
  disabled,
  title,
  unit,
  choices,
  value,
  display,
  children,
  onChange,
}: Props & {
  unit: "pt" | "%";
  choices: number[];
  value: string | number;
  display?: number;
  children: ReactNode;
  onChange: (value: string, refocus: boolean) => void;
}) {
  const [draft, edit] = useState<string>();
  const done = useRef<"enter" | "escape" | undefined>(undefined);
  const restore = useRef<ReturnType<typeof rememberEditor>>(undefined);
  const min = choices[0],
    max = choices.at(-1)!;
  const help =
    "Escribe un número entero entre " + min + " y " + max + " " + unit + ".";
  const options =
    typeof value === "number" && value >= min && !choices.includes(value)
      ? [...choices, value].sort((a, b) => a - b)
      : choices;
  const text = draft?.trim().replace(unit === "pt" ? /\s*pt$/i : /\s*%$/, "");
  const valid =
    text !== undefined &&
    /^\d+$/.test(text) &&
    Number(text) >= min &&
    Number(text) <= max;
  return (
    <span
      className={
        "measure-control " + (unit === "pt" ? "font-size" : "zoom-size")
      }
      title={title ? title + (disabled ? "" : ". " + help) : help}
      onMouseDownCapture={(e) => {
        // WebKit ya ha vaciado la selección del título cuando llega focusin.
        if (!e.currentTarget.contains(document.activeElement))
          restore.current = rememberEditor(document.activeElement);
      }}
      onFocusCapture={(e) => {
        restore.current ??= rememberEditor(e.relatedTarget);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          restore.current = undefined;
      }}
    >
      <input
        id={id + "-input"}
        type="text"
        inputMode="numeric"
        aria-label={label + " en " + (unit === "pt" ? "puntos" : "porcentaje")}
        aria-description={help}
        aria-invalid={draft !== undefined && !valid}
        disabled={disabled}
        placeholder="—"
        value={draft ?? display ?? ""}
        onFocus={(e) => e.currentTarget.select()}
        onMouseDown={(e) => {
          if (document.activeElement !== e.currentTarget) {
            e.preventDefault();
            e.currentTarget.focus();
          }
        }}
        onChange={(e) => {
          e.currentTarget.setCustomValidity("");
          edit(e.currentTarget.value);
        }}
        onKeyDown={(e) => {
          if (
            e.nativeEvent.isComposing ||
            (e.key !== "Enter" && e.key !== "Escape")
          )
            return;
          e.preventDefault();
          e.stopPropagation();
          if (e.key === "Enter" && draft !== undefined && !valid) {
            e.currentTarget.setCustomValidity(help);
            e.currentTarget.reportValidity();
            e.currentTarget.select();
            return;
          }
          done.current = e.key === "Enter" ? "enter" : "escape";
          e.currentTarget.blur();
        }}
        onBlur={(e) => {
          const action = done.current;
          done.current = undefined;
          edit(undefined);
          e.currentTarget.setCustomValidity("");
          if (action !== "escape" && valid) {
            onChange(String(Number(text)), !!action);
          }
          if (action) restore.current?.();
        }}
      />
      <span aria-hidden>{unit}</span>
      <span className="measure-list">
        <Icon name="down" size={13} />
        <select
          id={id}
          className={id === "source-zoom" ? "zoom-value" : undefined}
          aria-label={label}
          disabled={disabled}
          value={value}
          onChange={(e) => {
            onChange(e.currentTarget.value, true);
            restore.current?.();
          }}
        >
          {children}
          {options.map((n) => (
            <option key={n} value={n}>
              {n} {unit}
            </option>
          ))}
        </select>
      </span>
    </span>
  );
}

export function FontPicker({
  size,
  base,
  choices = fontSizes,
  onChange,
  ...props
}: Props & {
  size?: number | "mixed";
  base?: number;
  choices?: number[];
  onChange: (size: number | undefined, refocus: boolean) => void;
}) {
  const mixed = size === "mixed" || props.disabled;
  return (
    <MeasureControl
      {...props}
      unit="pt"
      choices={choices}
      value={mixed ? "" : (size ?? 0)}
      display={mixed ? undefined : (size ?? base)}
      onChange={(v, refocus) => onChange(Number(v) || undefined, refocus)}
    >
      {mixed && (
        <option value="" disabled>
          {props.disabled ? props.title : "Varios tamaños"}
        </option>
      )}
      <option value="0">
        {base ? "Normal (" + base + " pt)" : "Predeterminado"}
      </option>
    </MeasureControl>
  );
}

export function ZoomPicker({
  zoom,
  percent,
  paged,
  onChange,
  ...props
}: Props & {
  zoom: PaperPreferences["zoom"];
  percent: number;
  paged: boolean;
  onChange: (zoom: PaperPreferences["zoom"]) => void;
}) {
  return (
    <MeasureControl
      {...props}
      unit="%"
      choices={levels}
      value={zoom}
      display={percent}
      title={
        zoom === "fit"
          ? "Ajustar al ancho"
          : zoom === "page"
            ? "Página entera"
            : props.label
      }
      onChange={(v) => onChange(v === "fit" || v === "page" ? v : Number(v))}
    >
      <option value="fit">Ajustar al ancho</option>
      {paged && <option value="page">Página entera</option>}
    </MeasureControl>
  );
}
