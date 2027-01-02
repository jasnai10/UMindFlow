export type SheetPart = { top: number; bottom: number; heading?: boolean };
export type Leaf = { top: number; height: number };
// Las dos superficies usan el mismo tamaño físico a escala 100 % (96 px/pulgada).
export const a4Width = Math.round((210 * 96) / 25.4);
const a4Margin = Math.round((25 * 96) / 25.4);
export const levels = [
  20, 25, 33, 40, 50, 67, 75, 90, 100, 110, 125, 150, 175, 200, 225, 250, 300,
  350, 400,
];
export type PaperView = "continuous" | "paged";
export type PaperPreferences = {
  view: PaperView;
  zoom: number | "fit" | "page";
};

export function preferences(saved: string | null): PaperPreferences {
  try {
    const data = JSON.parse(saved ?? "null");
    return {
      view: data?.view === "paged" ? "paged" : "continuous",
      zoom:
        Number.isInteger(data?.zoom) &&
        data.zoom >= levels[0] &&
        data.zoom <= levels.at(-1)!
          ? data.zoom
          : data?.view === "paged" && data?.zoom === "page"
            ? "page"
            : "fit",
    };
  } catch {
    return { view: "continuous", zoom: "fit" };
  }
}

function pageGap(available: number) {
  return Math.min(28, Math.max(12, Math.round(available * 0.022)));
}

export function paperSize(
  available: number,
  { view, zoom }: PaperPreferences,
  availableHeight = 0,
  paired = false,
  ratio = 210 / 297,
  canvas = available,
) {
  const paged = view === "paged";
  const gap = pageGap(available);
  const inner = Math.max(0, available - 2 * gap);
  // La barra vertical reduce el espacio para el zoom automático. La medida
  // de composición del texto sigue siendo la del lienzo con la barra cerrada.
  const width =
    paged || paired
      ? a4Width
      : Math.max(260, Math.min(canvas - 2 * pageGap(canvas), 950));
  const padding = paged || paired ? a4Margin : 78;
  const fit = Math.max(20, Math.min(125, Math.floor((inner * 100) / width)));
  const percent =
    typeof zoom === "number"
      ? zoom
      : zoom === "page" && paged && availableHeight
        ? Math.max(
            20,
            Math.min(
              fit,
              Math.floor(
                ((availableHeight - 2 * gap) * 100) / Math.round(width / ratio),
              ),
            ),
          )
        : fit;
  return { width, gap, padding, percent };
}

export function stepZoom(percent: number, direction: 1 | -1) {
  return direction === 1
    ? (levels.find((z) => z > percent) ?? levels.at(-1)!)
    : ([...levels].reverse().find((z) => z < percent) ?? levels[0]);
}

// Coordenadas naturales de la escritura, antes de añadir los saltos visuales.
// Un párrafo o recurso indivisible puede prolongar su hoja. No se modifica la fuente.
export function composeSheets(
  parts: SheetPart[],
  height: number,
  inset: number,
  gap: number,
) {
  const sheets: Leaf[] = [{ top: 0, height }];
  const skips = new Map<number, number>();
  let page = sheets[0];
  let offset = 0;
  let empty = true;
  for (const [i, part] of parts.entries()) {
    const next = parts[i + 1];
    const pair =
      part.heading && next && next.bottom - part.top <= height - 2 * inset;
    const end = pair ? next.bottom : part.bottom;
    if (!empty && end + offset > page.top + page.height - inset) {
      const top = page.top + page.height + gap;
      const skip = Math.max(0, top + inset - part.top - offset);
      skips.set(i, skip);
      offset += skip;
      page = { top, height };
      sheets.push(page);
    }
    page.height = Math.max(
      page.height,
      Math.ceil(part.bottom + offset + inset - page.top),
    );
    empty = false;
  }
  return { sheets, skips };
}
