import { composeSheets, type Leaf, type SheetPart } from "./paper";

type Part = SheetPart & { selector: string; margin: number };

// Usar coordenadas relativas al papel evita que el desplazamiento o el zoom
// cambien los puntos de corte. La numeración de los selectores es solo del DOM.
function measure(flow: HTMLElement) {
  const origin = flow.getBoundingClientRect();
  const scale = origin.width / flow.offsetWidth;
  const parts: Part[] = [];
  function push(node: HTMLElement, selector: string, heading = false) {
    const rect = node.getBoundingClientRect();
    if (!rect.height) return;
    parts.push({
      selector,
      top: (rect.top - origin.top) / scale,
      bottom: (rect.bottom - origin.top) / scale,
      margin: parseFloat(getComputedStyle(node).marginTop) || 0,
      heading,
    });
  }
  for (const section of flow.querySelectorAll<HTMLElement>(
    ".sheet[data-order]",
  )) {
    const root =
      "#" + flow.id + ' .sheet[data-order="' + section.dataset.order + '"]';
    const title = section.querySelector<HTMLElement>(".sheet-title");
    if (title) push(title, root, true);
    for (const block of section.querySelectorAll<HTMLElement>(
      ":scope > [data-block-index]",
    )) {
      const path =
        root + ' > [data-block-index="' + block.dataset.blockIndex + '"]';
      const editor = block.querySelector<HTMLElement>(".ProseMirror");
      const lines = editor?.querySelectorAll<HTMLElement>(":scope > p");
      if (lines && lines.length > 1) {
        lines.forEach((line, i) => {
          if (i === 0) {
            push(line, path);
            // Desplazar el bloque completo al mover su primera línea.
            const part = parts.at(-1);
            if (part?.selector === path) part.margin = 0;
          } else
            push(line, path + " .ProseMirror > p:nth-child(" + (i + 1) + ")");
        });
      } else if (block.querySelector(":scope > .text, :scope > .marked-line")) {
        Array.from(block.children).forEach((line, i) =>
          push(line as HTMLElement, path + " > :nth-child(" + (i + 1) + ")"),
        );
      } else {
        push(
          block,
          path,
          !!block.querySelector('.edit-block[data-format^="h"],h3,h4,h5'),
        );
      }
    }
  }
  return parts;
}

// Los saltos son reglas temporales de presentación. No se insertan nodos ni
// atributos en ProseMirror y no se serializan marcas adicionales en el texto.
export function observeSheets(
  flow: HTMLElement,
  width: number,
  inset: number,
  publish: (leaves: Leaf[]) => void,
) {
  const sheet = new CSSStyleSheet();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  const height = Math.round(width * Math.SQRT2);
  let frame = 0;
  function arrange() {
    frame = 0;
    sheet.replaceSync("");
    if (!flow.offsetWidth) return;
    const parts = measure(flow);
    const { sheets, skips } = composeSheets(parts, height, inset, 24);
    const rules = Array.from(skips, ([i, skip]) => {
      const part = parts[i];
      return (
        part.selector + "{margin-top:" + (part.margin + skip) + "px !important}"
      );
    });
    sheet.replaceSync(rules.join("\n"));
    // Incluir formularios abiertos y elementos accesorios del último bloque.
    const last = sheets.at(-1)!;
    last.height = Math.max(last.height, flow.offsetHeight - last.top);
    publish(sheets);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(arrange);
  }
  const resize = new ResizeObserver(schedule);
  const mutations = new MutationObserver(schedule);
  resize.observe(flow);
  mutations.observe(flow, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["style", "open", "data-format", "data-columns"],
  });
  flow.addEventListener("load", schedule, true);
  arrange();
  return () => {
    resize.disconnect();
    mutations.disconnect();
    flow.removeEventListener("load", schedule, true);
    cancelAnimationFrame(frame);
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter(
      (s) => s !== sheet,
    );
  };
}
