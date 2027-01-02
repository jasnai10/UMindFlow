export type Pane = "library" | "side" | "pages" | "source";
export type Span = { min: number; max: number; value: number };

function bounded(value: number, min: number, max: number) {
  return Math.min(Math.max(Math.round(value), min), max);
}

export function savedWidth(value: string | null) {
  const size = Number(value);
  return Number.isFinite(size) && size > 0 ? size : undefined;
}

// Los laterales recuerdan sus píxeles preferidos. Abrir otro panel o reducir
// la ventana solo limita el tamaño visible, sin reescribir esa preferencia.
const editorMin = 448;
const proofMin = 300;

export function deskSizes(
  width: number,
  library: boolean,
  side: boolean,
  pages: boolean,
  libraryWidth?: number,
  sideWidth?: number,
) {
  const hasLibrary = library && (width > 1050 || !(side || pages));
  const room = Math.max(0, width - editorMin - (pages ? proofMin : 0));
  const leftMin = hasLibrary ? Math.min(room, 218) : 0;
  const rightMin = side ? Math.min(room - leftMin, 312) : 0;
  const defaultLibrary = width <= 940 ? 218 : bounded(width * 0.18, 240, 295);
  const left = hasLibrary
    ? bounded(libraryWidth ?? defaultLibrary, leftMin, room - rightMin)
    : 0;
  const right = side
    ? bounded(
        sideWidth ?? bounded(width * 0.26, 342, 435),
        rightMin,
        room - left,
      )
    : 0;
  return {
    library: { min: leftMin, max: room - right, value: left },
    side: { min: rightMin, max: room - left, value: right },
  };
}

// El visor comparte espacio con un editor cuyo ancho cambia al abrir la
// biblioteca. Conservar la proporción permite ampliar ambos a la vez.
export function proofSize(
  width: number,
  pane: "pages" | "source",
  ratio?: number,
) {
  const max = width - editorMin;
  if (max < proofMin || (pane === "source" && width < 761)) return;
  const preference = ratio && ratio < 1 ? ratio : 0.5;
  return {
    min: proofMin,
    max,
    value: bounded(width * preference, proofMin, max),
  };
}

export function dragWidth(span: Span, pane: Pane, delta: number) {
  return bounded(
    span.value + (pane === "library" ? delta : -delta),
    span.min,
    span.max,
  );
}
