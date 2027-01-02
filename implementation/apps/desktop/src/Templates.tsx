import { useState } from "react";
import { Modal } from "./Assistance";
import { add, configure, type Draft } from "./editor";
import type { FrontMatter, PageLayout } from "./contracts.generated";

export const presets = {
  report: {
    label: "Informe de curso",
    sections: [
      "Introducción",
      "Objetivos",
      "Fundamentos",
      "Desarrollo",
      "Discusión",
      "Conclusiones",
      "Referencias",
    ],
  },
  lab: {
    label: "Práctica de laboratorio",
    sections: [
      "Objetivos",
      "Materiales y equipo",
      "Procedimiento",
      "Mediciones",
      "Análisis de resultados",
      "Conclusiones",
    ],
  },
  article: {
    label: "Artículo científico",
    sections: [
      "Introducción",
      "Métodos",
      "Resultados",
      "Discusión",
      "Referencias",
    ],
  },
  study: {
    label: "Guía de estudio",
    sections: [
      "Conceptos clave",
      "Ejemplos resueltos",
      "Preguntas abiertas",
      "Autoevaluación",
    ],
  },
  review: {
    label: "Revisión bibliográfica",
    sections: [
      "Pregunta de investigación",
      "Estrategia de búsqueda",
      "Estudios seleccionados",
      "Comparación",
      "Limitaciones",
      "Referencias",
    ],
  },
};
const options = {
  cover: ["Carátula", "Institución y autoría"],
  summary: ["Resumen", "Página de síntesis"],
  contents: ["Índices", "Temas, figuras y tablas"],
  structure: ["Estructura", "Cinco esquemas de texto"],
};
export type Kind = keyof typeof options;
export function TemplateForm({
  kind,
  draft,
  layout,
  apply,
  close,
  view,
}: {
  kind: Kind;
  draft: Draft;
  layout: PageLayout;
  apply: (d: Draft) => void;
  close: () => void;
  view: () => void;
}) {
  const [front, set] = useState<FrontMatter>({
    ...layout.front,
    folios: layout.front ? layout.front.folios : true,
    ...(kind === "cover" ? { cover: true } : {}),
    ...(kind === "contents" && !layout.front?.figures && !layout.front?.tables
      ? { contents: true }
      : {}),
  });
  const [title, write] = useState(layout.printTitle ?? "");
  const [preset, choose] = useState<keyof typeof presets>("report");
  const images = layout.entries?.filter((e) => e.kind === "image") ?? [];
  const update = (values: Partial<FrontMatter>) =>
    set((old) => ({ ...old, ...values }));
  function edit(key: keyof FrontMatter, label: string, hint = "") {
    return (
      <label>
        {label}
        <input
          data-field={key}
          maxLength={240}
          value={String(front[key] ?? "")}
          placeholder={hint}
          onChange={(e) => update({ [key]: e.target.value })}
        />
      </label>
    );
  }
  function check(key: keyof FrontMatter, label: string) {
    return (
      <label className="inline-check">
        <input
          data-field={key}
          type="checkbox"
          checked={!!front[key]}
          onChange={(e) => update({ [key]: e.target.checked })}
        />
        {label}
      </label>
    );
  }
  function submit() {
    if (kind === "structure") {
      let d = draft;
      for (const name of presets[preset].sections) d = add(d, name);
      apply(d);
    } else {
      apply(configure(draft, { ...layout, printTitle: title, front }));
    }
  }
  return (
    <Modal title={options[kind][0]} onClose={close}>
      <form
        className="template-form"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        {kind === "cover" && (
          <>
            <p>
              Portada académica centrada. Deja en blanco los datos que quieras
              omitir.
            </p>
            <div className="cover-grid">
              {edit("institution", "Institución", "Universidad")}
              {edit("program", "Facultad o programa")}
              {edit("course", "Curso y código")}
              {edit("label", "Tipo de trabajo", "Informe académico")}
              <label className="wide">
                Título del trabajo
                <input
                  maxLength={240}
                  data-field="title"
                  value={title}
                  onChange={(e) => write(e.target.value)}
                />
              </label>
              <label className="wide">
                Integrantes
                <textarea
                  rows={2}
                  maxLength={800}
                  data-field="author"
                  placeholder="Un nombre por línea"
                  value={front.author ?? ""}
                  onChange={(e) => update({ author: e.target.value })}
                />
              </label>
              {edit("team", "Grupo")}
              {edit("date", "Fecha de entrega")}
              <label className="wide">
                Emblema
                <select
                  value={front.emblem ?? ""}
                  data-field="emblem"
                  onChange={(e) => update({ emblem: e.target.value })}
                >
                  <option value="">Sin emblema</option>
                  {images.map((e) => (
                    <option key={e.path}>{e.path}</option>
                  ))}
                </select>
              </label>
              {!images.length && (
                <small className="wide">
                  Puedes subir el emblema desde Archivos en Código fuente.
                </small>
              )}
            </div>
          </>
        )}
        {kind === "summary" && (
          <>
            <p>
              Se presenta en una página independiente antes de los índices. Deja
              el campo vacío para quitarla.
            </p>
            <label>
              Resumen
              <textarea
                rows={8}
                maxLength={8000}
                data-field="summary"
                value={front.summary ?? ""}
                onChange={(e) => update({ summary: e.target.value })}
              />
            </label>
          </>
        )}
        {kind === "contents" && (
          <>
            <p>
              {layout.format === "latex"
                ? "Al compilar main.tex, LaTeX calcula los números de página. Puede hacer falta una segunda compilación para actualizar los índices."
                : "Typst calcula los números y las páginas de esta división. Las listas sin elementos se omiten."}
            </p>
            {check("contents", "Índice general de secciones")}
            {check("figures", "Lista de figuras")}
            {check("tables", "Lista de tablas")}
          </>
        )}
        {kind === "structure" ? (
          <>
            <p>
              Se añadirán estas secciones numeradas al final. Conservas lo
              escrito y puedes deshacer la inserción completa.
            </p>
            <label>
              Plantilla
              <select
                id="structure-preset"
                value={preset}
                onChange={(e) => choose(e.target.value as keyof typeof presets)}
              >
                {Object.entries(presets).map(([id, v]) => (
                  <option key={id} value={id}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
            <ol>
              {presets[preset].sections.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </>
        ) : (
          check(
            "folios",
            layout.format === "latex"
              ? "Numerar páginas"
              : "Numerar páginas con el total",
          )
        )}
        <div className="template-actions">
          {kind === "cover" && layout.front?.cover && (
            <button
              type="button"
              onClick={() =>
                apply(
                  configure(draft, {
                    ...layout,
                    printTitle: "",
                    front: { ...layout.front, cover: false },
                  }),
                )
              }
            >
              Quitar carátula
            </button>
          )}
          {kind !== "structure" && layout.format === "typst" && (
            <button
              type="button"
              onClick={() => {
                submit();
                view();
              }}
            >
              Aplicar y ver páginas
            </button>
          )}
          <button className="primary" id="apply-template">
            {kind === "structure" ? "Añadir secciones" : "Aplicar"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
