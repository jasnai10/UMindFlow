import { bodySize, headingDefaults, localDefaults } from "./headingSizes.ts";
import type { PageLayout, TitleStyle } from "./contracts.generated";

// En Typst las columnas libres consumen toda la altura disponible antes de pasar
// a la siguiente. Una región corta usa una altura calculada con la tipografía real.
export const columnRule = `#let umf-columns(n, body) = if n == 1 { body } else { layout(size => {
  let gap = 0.95em
  let width = (size.width - (n - 1) * gap) / n
  let height = measure(body, width: width).height
  let line = measure([M #linebreak() M]).height - measure([M]).height
  let target = calc.ceil(height / line / n) * line + 0.25em
  let region = columns(n, gutter: gap, body)
  if height / n > 470pt { region }
  else { block(width: 100%, height: target, breakable: false, region) }
}) }`;

const q = JSON.stringify;

function textOptions(style: TitleStyle) {
  return [
    style.font && `font: ${q(style.font)}`,
    style.size && `size: ${style.size}pt`,
    style.bold !== undefined && `weight: "${style.bold ? "bold" : "regular"}"`,
    style.italic !== undefined &&
      `style: "${style.italic ? "italic" : "normal"}"`,
    style.color && `fill: rgb(${q(style.color)})`,
  ]
    .filter(Boolean)
    .join(", ");
}

// El ámbito local incluye el número, sin cambiar la presentación del índice
// ni la de otros títulos del mismo nivel.
export function typstHeading(source: string, style?: TitleStyle) {
  if (!style) return source;
  const options = textOptions(style);
  const rules = [
    options && `#show heading: set text(${options})`,
    style.align &&
      (style.align === "justify"
        ? "#show heading: set par(justify: true)"
        : `#show heading: set align(${style.align})`),
    style.spacing &&
      `#show heading: set par(leading: ${(style.spacing - 0.55).toFixed(2)}em)`,
    style.indent &&
      `#show heading: set block(inset: (left: ${style.indent * 1.5}em))`,
    style.underline && "#show heading: underline",
  ].filter(Boolean);
  return rules.length ? ["#[", ...rules, source, "]"].join("\n") : source;
}

// La expresión ya contiene el texto entre comillas o el contador de páginas.
export function typstField(expression: string, style: TitleStyle) {
  const options = textOptions(style);
  let value = `text(${options ? options + ", " : ""}${expression})`;
  if (style.underline) value = `underline(${value})`;
  if (style.spacing)
    value = `par(leading: ${(style.spacing - 0.55).toFixed(2)}em, ${value})`;
  if (style.indent)
    value = `block(inset: (left: ${style.indent * 1.5}em), ${value})`;
  if (style.align === "justify") return `par(justify: true, ${value})`;
  return style.align ? `align(${style.align}, ${value})` : value;
}

export function preliminaries(layout: PageLayout) {
  const f = layout.front;
  if (!f) return "";
  const lines: string[] = [];
  if (f.cover || f.contents || f.figures || f.tables || f.summary || f.folios) {
    lines.push('#set text(lang: "es")', '#set page(paper: "a4")');
  }
  if (f.contents) lines.push('#set heading(numbering: "1.1")');
  if (f.cover) {
    const title = layout.printTitle || "";
    const field = (key: string, value?: string) =>
      value ? "[" + key + "], text(" + q(value) + ")," : "";
    lines.push(
      "#align(center)[",
      "#v(1fr)",
      f.institution
        ? '#text(size: 13pt, weight: "bold", ' + q(f.institution) + ")"
        : "",
      f.emblem
        ? "#v(8mm)\n#image(" +
            q(f.emblem) +
            ', width: 31mm, height: 31mm, fit: "contain")'
        : "",
      "#v(8mm)",
      f.program
        ? '#text(size: 13pt, weight: "bold", ' + q(f.program) + ")\n#parbreak()"
        : "",
      f.course ? "#text(size: 11pt, " + q(f.course) + ")" : "",
      "#v(1fr)",
      '#text(size: 22pt, weight: "bold", ' +
        q(f.label || "Informe académico") +
        ")",
      title
        ? "#v(9mm)\n#block(width: 90%, " +
            typstField(q(title), { size: 17, ...layout.printTitleStyle }) +
            ")"
        : "",
      "#v(1fr)",
      f.author || f.team || f.date
        ? "#grid(columns: (auto, auto), gutter: 9pt, column-gutter: 20pt, align: left,\n" +
            [
              field("*Integrantes*", f.author),
              field("*Grupo*", f.team),
              field("*Fecha de entrega*", f.date),
            ].join("\n") +
            "\n)"
        : "",
      "#v(1fr)",
      "]",
      "#pagebreak(weak: true)",
    );
  }
  if (f.summary?.trim())
    lines.push(
      '#block(width: 100%, inset: 13pt, radius: 3pt, fill: rgb("#f3f6f9"))[\n#set par(justify: true)\n*Resumen*\n#parbreak()\n#text(' +
        q(f.summary) +
        ")\n]",
      "#pagebreak(weak: true)",
    );
  if (f.contents) lines.push("#outline(title: [Índice general], indent: auto)");
  if (f.figures)
    lines.push(
      "#context if query(figure.where(kind: image)).len() > 0 { outline(title: [Lista de figuras], target: figure.where(kind: image)) }",
    );
  if (f.tables)
    lines.push(
      "#context if query(figure.where(kind: table)).len() > 0 { outline(title: [Lista de tablas], target: figure.where(kind: table)) }",
    );
  if (f.contents || f.figures || f.tables) lines.push("#pagebreak(weak: true)");
  return lines.filter(Boolean).join("\n");
}

// La composición se emite una sola vez en el preámbulo generado. El cuerpo
// conserva encabezados semánticos y las reglas locales tienen la última palabra.
export const notebookTheme = `#set page(paper:"a4", margin:25mm)
#set text(font: ("Noto Serif","Libertinus Serif"), size:${bodySize}pt, lang:"es", fill:rgb("#1c2035"))
#set par(leading: 0.72em)
#set heading(numbering:"1.1")
#show heading: set text(tracking:-0.028em)
#show heading: set par(spacing:0pt,leading:0.3em)
#show heading.where(outlined:false): set block(above: 35pt, below: 18pt)
#show heading: set text(size:${headingDefaults[2]}pt)
#show heading.where(level:1): set text(size:${headingDefaults[0]}pt)
#show heading.where(level:2): set text(size:${headingDefaults[1]}pt)
#show heading.where(outlined:false): set text(font: ("Lato","Libertinus Serif"))
${localDefaults.map((size, i) => `#show heading.where(level:${i + 1}, outlined:false): set text(size:${size}pt)`).join("\n")}
#show heading.where(outlined:true): it => context {
  block(width:100%,above:42pt,below:18pt,sticky:true, breakable:true,{
  if it.numbering != none {
    let parents = query(selector(heading.where(level: it.level - 1, outlined:true)).before(it.location()))
    align(left, text(font:("Lato","Libertinus Serif"), size:9pt, weight:"bold", style:"normal", fill:rgb("#584eda"), tracking:1pt)[
      #counter(heading).display(it.numbering) #h(6pt) #box(width:15pt,move(dy:-3pt,line(length:15pt,stroke:0.6pt+rgb("#8077f5")))) #h(6pt)
      #if parents.len() > 0 { upper(parents.last().body) }
    ])
    v(13pt, weak:false)
  }
  it.body
  })
}`;
