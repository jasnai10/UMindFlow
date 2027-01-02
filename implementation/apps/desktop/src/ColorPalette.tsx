import { useId, useLayoutEffect, useRef, useState } from "react";
import "./colorPalette.css";

const columns = 8;
const swatches = [
  ["Negro", "#000000"],
  ["Grafito", "#343746"],
  ["Pizarra", "#535b71"],
  ["Gris", "#737989"],
  ["Plata", "#a1a7b5"],
  ["Niebla", "#cbd0dd"],
  ["Marfil", "#f4f1e9"],
  ["Blanco", "#ffffff"],
  ["Granate", "#941c36"],
  ["Teja", "#9d3b0a"],
  ["Ocre", "#886008"],
  ["Bosque", "#21653e"],
  ["Petróleo", "#095e69"],
  ["Azul marino", "#16437e"],
  ["Índigo", "#43369c"],
  ["Ciruela", "#7b297d"],
  ["Rojo", "#dc303d"],
  ["Naranja", "#eb741b"],
  ["Amarillo", "#f2c427"],
  ["Verde", "#269958"],
  ["Turquesa", "#0ca7a1"],
  ["Azul", "#2563eb"],
  ["Violeta", "#7454e8"],
  ["Magenta", "#d54399"],
  ["Coral", "#ff939d"],
  ["Melocotón", "#ffbc84"],
  ["Limón", "#ffe681"],
  ["Menta", "#8cdea6"],
  ["Aguamarina", "#7be3dd"],
  ["Celeste", "#91caff"],
  ["Lavanda", "#baadff"],
  ["Rosa", "#fcaee3"],
];

export function ColorPalette({
  value,
  onChange,
  disabled,
  label = "Color del texto",
}: {
  value?: string | null;
  onChange: (color: string | null) => void;
  disabled?: boolean;
  label?: string;
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const palette = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const color = value?.toLowerCase();
  const selected = swatches.findIndex(([, hex]) => color === hex);

  useLayoutEffect(() => {
    if (!open) return;
    const menu = palette.current!;
    const button = trigger.current!;
    if (button.matches(":disabled")) {
      setOpen(false);
      return;
    }
    // La capa superior evita el recorte dentro del panel de diseño de página.
    menu.showPopover?.();
    const box = button.getBoundingClientRect();
    const left = Math.min(box.left, innerWidth - menu.offsetWidth - 8);
    const top =
      box.bottom + 6 + menu.offsetHeight <= innerHeight - 8
        ? box.bottom + 6
        : box.top - menu.offsetHeight - 6;
    menu.style.left = Math.max(8, left) + "px";
    menu.style.top = Math.max(8, top) + "px";
    if (document.activeElement === button)
      menu
        .querySelector<HTMLElement>(".palette-auto")
        ?.focus({ preventScroll: true });

    const close = () => setOpen(false);
    const outside = (event: Event) => {
      const node = event.target as Node;
      if (!menu.contains(node) && !button.contains(node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      if (menu.contains(document.activeElement))
        button.focus({ preventScroll: true });
      close();
    };
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside, true);
    document.addEventListener("scroll", outside, true);
    document.addEventListener("keydown", escape, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside, true);
      document.removeEventListener("scroll", outside, true);
      document.removeEventListener("keydown", escape, true);
      window.removeEventListener("resize", close);
    };
  }, [open, disabled]);

  function choose(hex: string | null) {
    if (palette.current?.contains(document.activeElement))
      trigger.current?.focus({ preventScroll: true });
    setOpen(false);
    onChange(hex);
  }

  return (
    <div className="color-palette" onClick={(event) => event.stopPropagation()}>
      <button
        type="button"
        ref={trigger}
        className="palette-trigger"
        aria-label={label}
        title={label}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        disabled={disabled}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => setOpen(!open)}
      >
        <span aria-hidden>A</span>
        <i style={{ backgroundColor: color || "currentColor" }} />
      </button>
      {open && (
        <div
          id={id}
          popover="manual"
          ref={palette}
          role="group"
          aria-label={label}
          className="palette-popover"
          onMouseDown={(event) => event.preventDefault()}
        >
          <button
            className="palette-auto"
            type="button"
            aria-pressed={!color}
            onClick={() => choose(null)}
          >
            <i /> Automático
          </button>
          <div
            className="palette-swatches"
            onKeyDown={(event) => {
              const step = {
                ArrowRight: 1,
                ArrowLeft: -1,
                ArrowUp: -columns,
                ArrowDown: columns,
              }[event.key];
              if (!step) return;
              event.preventDefault();
              const buttons = [
                ...event.currentTarget.querySelectorAll("button"),
              ];
              const current = buttons.indexOf(
                event.target as HTMLButtonElement,
              );
              buttons[
                (current + step + buttons.length) % buttons.length
              ].focus();
            }}
          >
            {swatches.map(([name, hex], index) => (
              <button
                key={hex}
                type="button"
                aria-label={name}
                title={name + " · " + hex}
                data-color={hex}
                aria-pressed={color === hex}
                tabIndex={index === Math.max(0, selected) ? 0 : -1}
                onClick={() => choose(hex)}
              >
                <i style={{ backgroundColor: hex }} />
              </button>
            ))}
          </div>
          <label className="palette-custom">
            <input
              type="color"
              aria-label="Color personalizado"
              value={color || "#544bc9"}
              onChange={(event) => choose(event.target.value)}
            />
            Personalizar…
          </label>
        </div>
      )}
    </div>
  );
}
