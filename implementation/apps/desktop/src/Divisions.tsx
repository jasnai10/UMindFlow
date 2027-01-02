import { useState } from "react";
import { Modal } from "./Assistance";
import { type Tab, palette } from "./divisions";
import type { Division } from "./contracts.generated";

type Color = Division["color"];
export function Divisions({
  book,
  items,
  active,
  busy,
  choose,
  edit,
}: {
  book: string;
  items: Tab[];
  active?: string;
  busy: boolean;
  choose: (id: string) => void;
  edit?: (id: string) => void;
}) {
  return (
    <ul className="divisions" aria-label={"Divisiones de " + book}>
      {items.map((tab) => (
        <li
          className="tab-row"
          key={tab.id}
          data-color={tab.color}
          data-current={tab.id === active}
        >
          <button
            type="button"
            disabled={busy}
            aria-current={tab.id === active ? "page" : undefined}
            onClick={() => choose(tab.id)}
            title={tab.title}
            aria-label={tab.title + " · " + book}
            data-division={tab.id}
          >
            <i aria-hidden />
            <span>{tab.title}</span>
          </button>
          {tab.id === active && edit && (
            <button
              disabled={busy}
              className="edit-tab"
              aria-label={"Editar división " + tab.title}
              title="Cambiar nombre y color"
              onClick={() => edit(tab.id)}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden
              >
                <path d="m3 12 9-9q1-1 2 0l1 1q1 1 0 2l-9 9-4 1zM10.5 4.5l3 3" />
              </svg>
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export function DivisionDialog({
  book,
  item,
  defaultColor,
  save,
  close,
}: {
  book: string;
  item?: Tab;
  defaultColor: Color;
  save: (title: string, color: Color) => void;
  close: () => void;
}) {
  const [title, write] = useState(item?.title ?? "");
  const [color, pick] = useState(item?.color ?? defaultColor);
  const [error, warn] = useState("");
  return (
    <Modal title={item ? "Editar división" : "Nueva división"} onClose={close}>
      <form
        className="tab-form"
        onSubmit={(e) => {
          e.preventDefault();
          try {
            save(title, color);
          } catch (e) {
            warn((e as Error).message);
          }
        }}
      >
        <p>
          Dentro de <strong>{book}</strong>. Cada división tiene su propio
          texto, índice, archivos y diseño. Todas se guardan en la misma
          revisión.
        </p>
        <label>
          Nombre
          <input
            id="division-name"
            autoFocus
            maxLength={100}
            placeholder="Ej. Electrostática"
            value={title}
            onChange={(e) => write(e.target.value)}
          />
        </label>
        <fieldset>
          <legend>Color del separador</legend>
          {(Object.keys(palette) as Color[]).map((c) => (
            <button
              key={c}
              title={palette[c]}
              aria-label={palette[c]}
              type="button"
              aria-pressed={color === c}
              data-color={c}
              onClick={() => pick(c)}
            >
              {c === color ? "✓" : ""}
            </button>
          ))}
        </fieldset>
        {error && <p role="alert">{error}</p>}
        <button
          disabled={!title.trim()}
          id="confirm-division"
          className="primary"
        >
          {item ? "Guardar cambios" : "Crear división"}
        </button>
      </form>
    </Modal>
  );
}
