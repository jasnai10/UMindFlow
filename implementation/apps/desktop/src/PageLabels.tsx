import { FamilyPicker, SpacingPicker } from "./TextControls";
import { useId, useLayoutEffect, useRef, useState } from "react";
import type { PageLayout, TitleStyle } from "./contracts.generated";
import { amendTitle } from "./titleStyle";
import { ColorPalette } from "./ColorPalette";
import { FontPicker } from "./MeasureControl";
import { Icon } from "./WorkspaceIcon";
import "./pageLabels.css";

const fields = [
  ["printTitle", "Título impreso", "Sin título", 240],
  ["header", "Encabezado de página", "Sin encabezado", 200],
  ["footer", "Pie de página", "Sin pie", 200],
] as const;
const printSizes = Array.from({ length: 65 }, (_, i) => i + 8);
const emphasis = [
  ["bold", "Negrita", <strong>N</strong>],
  ["italic", "Cursiva", <em>C</em>],
  ["underline", "Subrayado", <u>S</u>],
] as const;

export function PageLabels({
  layout,
  update,
}: {
  layout: PageLayout;
  update: (values: Partial<PageLayout>) => void;
}) {
  const id = useId();
  const [active, setActive] = useState<(typeof fields)[number][0]>();
  const expanded = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    // Desplazar solo el menú para conservar la posición de lectura del cuaderno.
    const field = expanded.current;
    const menu = field?.closest<HTMLElement>(".construction-panel");
    if (!field || !menu) return;
    const bounds = menu.getBoundingClientRect();
    const row = field.getBoundingClientRect();
    if (row.bottom > bounds.bottom)
      menu.scrollTop += row.bottom - bounds.bottom + 6;
    else if (row.top < bounds.top) menu.scrollTop -= bounds.top - row.top + 6;
  }, [active]);

  return (
    <div
      className="page-labels"
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        if (event.key === "Escape" && active) {
          event.stopPropagation();
          expanded.current?.querySelector("button")?.focus();
          setActive(undefined);
        }
      }}
    >
      {fields.map(([field, label, placeholder, maxLength]) => {
        const open = field === active;
        const input = id + field;
        const key = `${field}Style` as const;
        const style = layout[key];
        const typst = layout.format === "typst";
        const bold = typst && field === "printTitle" && !layout.front?.cover;
        const size = !typst
          ? undefined
          : field === "printTitle"
            ? layout.front?.cover
              ? 17
              : 22
            : 9;
        const alignment =
          field === "printTitle" ||
          (typst && field === "footer" && layout.front?.folios)
            ? "center"
            : "left";
        function change(patch: TitleStyle) {
          const next = amendTitle(style, patch);
          update({ [key]: Object.keys(next).length ? next : undefined });
        }
        return (
          <div
            key={field}
            ref={open ? expanded : undefined}
            className="page-label"
            data-label={field}
          >
            <label htmlFor={input}>{label}</label>
            <button
              type="button"
              className="label-format"
              title={"Formato de " + label}
              aria-label={"Formato de " + label}
              aria-expanded={open}
              aria-controls={open ? input + "-format" : undefined}
              onClick={() => setActive(open ? undefined : field)}
            >
              Aa <Icon name="down" size={13} />
            </button>
            <input
              id={input}
              aria-label={label}
              maxLength={maxLength}
              placeholder={placeholder}
              value={layout[field] ?? ""}
              onChange={(event) => update({ [field]: event.target.value })}
            />
            {open && (
              <div
                className="page-label-tools"
                role="group"
                aria-label={"Estilo de " + label}
                id={input + "-format"}
              >
                <FamilyPicker
                  label={"Tipo de letra de " + label}
                  value={style?.font}
                  change={(font) => change({ font })}
                />
                <FontPicker
                  id={input + "-size"}
                  label={"Tamaño de " + label}
                  choices={printSizes}
                  size={style?.size}
                  base={size}
                  onChange={(value) =>
                    change({ size: value === size ? undefined : value })
                  }
                />
                {emphasis.map(([property, name, icon]) => {
                  const base = property === "bold" && bold;
                  const pressed = style?.[property] ?? base;
                  return (
                    <button
                      key={property}
                      type="button"
                      title={name}
                      aria-label={name + " de " + label}
                      aria-pressed={pressed}
                      onClick={() =>
                        change({
                          [property]: pressed === base ? !pressed : undefined,
                        })
                      }
                    >
                      {icon}
                    </button>
                  );
                })}
                <ColorPalette
                  label={"Color de " + label}
                  value={style?.color}
                  onChange={(color) => change({ color: color ?? undefined })}
                />
                <select
                  className="label-alignment"
                  aria-label={"Alineación de " + label}
                  value={style?.align ?? alignment}
                  onChange={(event) => {
                    const align = event.target.value as TitleStyle["align"];
                    change({ align: align === alignment ? undefined : align });
                  }}
                >
                  <option value="left">Izquierda</option>
                  <option value="center">Centro</option>
                  <option value="right">Derecha</option>
                  {(typst || style?.align === "justify") && (
                    <option value="justify">Justificar</option>
                  )}
                </select>
                <select
                  className="label-indent"
                  title="Sangría"
                  aria-label={"Sangría de " + label}
                  value={style?.indent ?? 0}
                  onChange={(e) =>
                    change({
                      indent: (Number(e.target.value) ||
                        undefined) as TitleStyle["indent"],
                    })
                  }
                >
                  {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      Sangría {n}
                    </option>
                  ))}
                </select>
                {field === "printTitle" && (
                  <SpacingPicker
                    label={"Interlineado de " + label}
                    value={style?.spacing}
                    change={(spacing) => change({ spacing })}
                  />
                )}
                <button
                  type="button"
                  className="label-reset"
                  aria-label={"Restablecer formato de " + label}
                  disabled={!style}
                  onClick={() => update({ [key]: undefined })}
                >
                  Restablecer
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
