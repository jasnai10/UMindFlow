import { families, latexFamily } from "./fontFamilies.ts";
import { typst2tex } from "tex2typst";
import {
  columnRule,
  notebookTheme,
  preliminaries,
  typstHeading,
  typstField,
} from "./publication.ts";
import { defaultLine } from "./formatting.ts";
import { math } from "./book.ts";
import { inline, decoration, logicalLines } from "./inline.ts";
import { bullet, marker, isDefault } from "./formatting.ts";
import type {
  Block,
  Section,
  NewContent,
  PageLayout,
  ProjectEntry,
  LineStyle,
  TitleStyle,
  SourceFormat,
} from "./contracts.generated";
import {
  outline,
  replace,
  rename,
  styleSection,
  add,
  append,
  insertAt,
  remove,
  roles,
  type Draft,
} from "./editor.ts";

export const formats = { typst: "Typst", markdown: "Markdown", latex: "LaTeX" };
export const extensions = { typst: "typ", markdown: "md", latex: "tex" };
export type Files = {
  format: SourceFormat;
  main: string;
  entries: ProjectEntry[];
  images: string[];
  media: string[];
};
type Renderer = Files & {
  tableList?: boolean;
  pageColumns?: PageLayout["columns"];
};
type Value = Block | NewContent;
const str = JSON.stringify;
function escape(text: string, f: SourceFormat) {
  if (f === "typst")
    return text
      .replace(/[\\#$@*_`<>\[\]~]/g, "\\$&")
      .replaceAll("//", "\\/\\/");
  if (f === "latex")
    return text.replace(
      /[\\&%$#_{}~^]/g,
      (s) =>
        ({
          "\\": "\\textbackslash{}",
          "~": "\\textasciitilde{}",
          "^": "\\textasciicircum{}",
        })[s] ?? "\\" + s,
    );
  return text;
}
function unescapeLatex(text: string) {
  return text.replace(
    /\\(textbackslash\{\}|textasciitilde\{\}|textasciicircum\{\}|[&%$#_{}])/g,
    (_, token: string) =>
      ({
        "textbackslash{}": "\\",
        "textasciitilde{}": "~",
        "textasciicircum{}": "^",
      })[token] ?? token,
  );
}
function latexText(text: string) {
  // Deshacer únicamente los envoltorios producidos por styled, de dentro a fuera.
  const decorated = text
    .replace(/\\textbf\{([^{}]*)\}/g, "**$1**")
    .replace(/\\(?:emph|textit)\{([^{}]*)\}/g, "*$1*")
    .replace(/\\underline\{([^{}]*)\}/g, "#underline[$1]")
    .replace(
      /\{\\fontsize\{(\d+)\}\{\d+\}\\selectfont (?:\\textcolor\[HTML\]\{([\da-fA-F]{6})\}\{([^{}]*)\}|([^{}]*))\}/g,
      (_, size, color, colored, plain) =>
        decoration({ size: Number(size), color: color && "#" + color }) +
        (colored ?? plain) +
        "]",
    )
    .replace(
      /\\textcolor\[HTML\]\{([\da-fA-F]{6})\}\{([^{}]*)\}/g,
      (_, color, body) => decoration({ color: "#" + color }) + body + "]",
    );
  return unescapeLatex(decorated);
}
const latexParagraph = (text: string) =>
  latexText(text).replaceAll("\n\\par\n", "\n");

function latexTitle(text: string, style?: TitleStyle) {
  if (!style) return text;
  const { size, bold, italic, underline, color, align } = style;
  const commands = [
    style.font && latexFamily(style.font),
    style.indent && "\\leftskip=" + style.indent * 1.5 + "em\\relax",
    style.spacing && "\\linespread{" + style.spacing + "}\\selectfont",
    align &&
      {
        left: "\\raggedright",
        center: "\\centering",
        right: "\\raggedleft",
        justify: "",
      }[align],
    bold !== undefined && (bold ? "\\bfseries" : "\\mdseries"),
    italic !== undefined && (italic ? "\\itshape" : "\\upshape"),
    color && "\\color[HTML]{" + color.slice(1) + "}",
    size &&
      "\\fontsize{" + size + "}{" + Math.ceil(size * 1.2) + "}\\selectfont",
  ].filter(Boolean);
  return [...commands, underline ? "\\underline{" + text + "}" : text].join(
    " ",
  );
}

// El lector parcial muestra la leyenda, sin ejecutar las órdenes del título.
function latexCaption(value: string) {
  return value.replace(
    /^(?:\\(?:raggedright|centering|raggedleft|ttfamily|rmfamily|sffamily|leftskip=[\d.]+em\\relax|linespread\{[\d.]+\}\\selectfont|bfseries|mdseries|itshape|upshape|color\[HTML\]\{[\da-fA-F]{6}\}|fontsize\{\d+\}\{\d+\}\\selectfont) )+/,
    "",
  );
}

type LatexRow =
  | { kind: "heading"; level: number; text: string }
  | { kind: "text" | "item" | "literal"; text: string }
  | { kind: "file"; entry: ProjectEntry };

// Lectura parcial, separada de la edición. Nunca expande macros ni lee rutas
// del equipo. Un archivo incluido se abre por referencia, sin recursión.
export function latexStructure(source: string, entries: ProjectEntry[]) {
  const rows: LatexRow[] = [];
  const equations = source
    .replace(/\\begin\{equation\*?\}/g, "\\[")
    .replace(/\\end\{equation\*?\}/g, "\\]")
    .replace(/\\begin\{align\*?\}/g, "\\[\\begin{aligned}")
    .replace(/\\end\{align\*?\}/g, "\\end{aligned}\\]");
  for (const line of logicalLines(equations)) {
    const raw = line.trim();
    if (
      !raw ||
      raw.startsWith("%") ||
      /^\\(?:begin|end)\{(?:document|itemize|enumerate)\}$/.test(raw)
    )
      continue;
    const file = raw.match(
      /^\\(input|include|includegraphics)(?:\[[^\]]*\])?\{([^{}]+)\}$/,
    );
    if (file) {
      const name = file[2].replace(/^\.\//, "");
      const ext = file[1] === "includegraphics" ? ".png" : ".tex";
      const entry = entries.find(
        (e) =>
          e.kind !== "folder" && (e.path === name || e.path === name + ext),
      );
      if (entry) {
        rows.push({ kind: "file", entry });
        continue;
      }
    }
    const title = raw.match(
      /^\\((?:sub){0,2}section|(?:sub)?paragraph)\*?\{(.+)\}$/,
    );
    const item = raw.match(/^\\item\s+(.+)$/);
    if (!title && !item && /^\\(?!textbf\{|emph\{|textit\{|\[|\()/.test(raw)) {
      rows.push({ kind: "literal", text: raw });
      continue;
    }
    // Conservar el código matemático para que KaTeX interprete sus escapes.
    const content = (
      title ? latexCaption(title[2]) : (item?.[1] ?? raw)
    ).replace(/(?<![\\$])\$([^$\n]+)\$(?!\$)/g, "\\($1\\)");
    const text = inline(content)
      .map((span) => span.raw ?? latexText(span.text))
      .join("");
    rows.push(
      title
        ? {
            kind: "heading",
            level:
              title[1] === "section" ? 1 : title[1] === "subsection" ? 2 : 3,
            text,
          }
        : { kind: item ? "item" : "text", text },
    );
  }
  return rows;
}
function formula(
  source: string,
  typ: boolean,
  display: boolean,
  f: SourceFormat,
) {
  if (f === "typst") {
    const value = typ ? source : math(source).math;
    if (!value && source) return "#raw(" + str(source) + ")";
    return display ? "$ " + (value ?? "") + " $" : "$" + (value ?? "") + "$";
  }
  try {
    const value = typ ? typst2tex(source) : source;
    return display ? "\\[" + value + "\\]" : "\\(" + value + "\\)";
  } catch {
    return f === "latex"
      ? "\\texttt{" + escape(source, f) + "}"
      : "`" + source + "`";
  }
}
function styled(text: string, f: SourceFormat) {
  if (f === "markdown")
    return inline(text)
      .map(
        (s) =>
          s.raw ??
          (s.style === "strong"
            ? "**" + s.text + "**"
            : s.style === "em"
              ? "*" + s.text + "*"
              : s.text),
      )
      .join("");
  return inline(text)
    .map((s) => {
      if (s.style === "math") return formula(s.text, false, !!s.display, f);
      let rendered = escape(s.text, f);
      if (f === "typst") {
        if (s.style === "strong") rendered = "*" + rendered + "*";
        if (s.style === "em") rendered = "_" + rendered + "_";
        const open = decoration(s);
        return open + rendered + "]".repeat(open.split("[").length - 1);
      }
      if (s.style === "strong") rendered = "\\textbf{" + rendered + "}";
      if (s.style === "em") rendered = "\\emph{" + rendered + "}";
      if (s.underline) rendered = "\\underline{" + rendered + "}";
      if (s.color)
        rendered =
          "\\textcolor[HTML]{" + s.color.slice(1) + "}{" + rendered + "}";
      if (s.size)
        rendered =
          "{\\fontsize{" +
          s.size +
          "}{" +
          Math.ceil(s.size * 1.2) +
          "}\\selectfont " +
          rendered +
          "}";
      return rendered;
    })
    .join("");
}
function list(items: string[], f: SourceFormat) {
  return f === "latex"
    ? "\\begin{itemize}\n" +
        items.map((x) => "\\item " + styled(x, f)).join("\n") +
        "\n\\end{itemize}"
    : items.map((x) => "- " + styled(x, f)).join("\n");
}
function formattedLine(
  line: string,
  f: SourceFormat,
  style?: LineStyle,
  pageColumns?: PageLayout["columns"],
): string {
  const n = style?.columns ?? pageColumns;
  if (n) {
    const { columns: _previous, ...single } = style ?? defaultLine;
    const content = formattedLine(line, f, single);
    if (f === "typst") {
      // Distinguir la herencia de una columna explícita permite seguir
      // cambiando el diseño de página después de una edición en Fuente.
      const region = style?.columns ? "#umf-columns(" + n + ")" : "#umf-page";
      return region + "[\n" + content + "\n]";
    }
    return n === 1
      ? content
      : "\\begin{multicols}{" + n + "}\n" + content + "\n\\end{multicols}";
  }
  const prefix = line.match(bullet)?.[0] ?? "";
  const label = marker(prefix),
    body = styled(line.slice(prefix.length), f);
  const plain = !style || isDefault(style);
  let text = body;
  if (label) {
    if (f === "typst")
      text =
        label === "•"
          ? "- " + body
          : /^\d/.test(label)
            ? label + " " + body
            : "#list(marker: [" + label + "], [" + body + "])";
    if (f === "latex")
      text =
        "\\begin{itemize}\n\\item[" +
        (label === "•"
          ? "\\textbullet"
          : label === "✓"
            ? "$\\checkmark$"
            : label === "▪"
              ? "$\\blacksquare$"
              : label === "◦"
                ? "$\\circ$"
                : label) +
        "] " +
        body +
        "\n\\end{itemize}";
  }
  if (!style || plain) return text;
  const { align, spacing, indent } = style;
  if (f === "typst")
    return (
      "#block(width: 100%, inset: (left: " +
      indent * 1.5 +
      "em))[\n#set align(" +
      (align === "justify" ? "left" : align) +
      ")\n#set par(justify: " +
      (align === "justify") +
      ", leading: " +
      (spacing - 0.55).toFixed(2) +
      "em)\n" +
      (style.font ? `#set text(font: "${style.font}")\n` : "") +
      text +
      "\n]"
    );
  return (
    "{" +
    (style.font ? latexFamily(style.font) + " " : "") +
    "\\leftskip=" +
    indent * 1.5 +
    "em\\relax\\linespread{" +
    spacing +
    "}\\selectfont" +
    {
      left: "\\raggedright",
      right: "\\raggedleft",
      center: "\\centering",
      justify: "",
    }[align] +
    "\n" +
    text +
    "\\par}"
  );
}
function table(value: string, f: SourceFormat) {
  const rows = value.split("\n").map((x) => x.split("\t")),
    n = rows[0].length;
  if (f === "typst")
    return (
      "#table(columns: " +
      n +
      ",\n" +
      rows
        .map(
          (row) =>
            "  " + row.map((s) => "[" + escape(s, f) + "]").join(", ") + ",",
        )
        .join("\n") +
      "\n)"
    );
  if (f === "latex")
    return (
      "\\begin{tabular}{" +
      "l".repeat(n) +
      "}\n" +
      rows
        .map((row) => row.map((s) => escape(s, f)).join(" & ") + " \\\\")
        .join("\n") +
      "\n\\end{tabular}"
    );
  const lines = rows.map(
    (r) => "| " + r.map((x) => x.replaceAll("|", "\\|")).join(" | ") + " |",
  );
  lines.splice(1, 0, "|" + " --- |".repeat(n));
  return lines.join("\n");
}
function code(value: string, lang: string, f: SourceFormat) {
  const name = lang.replace(/[^\w+#.-]/g, "");
  if (f === "typst")
    return "#raw(" + str(value) + ", lang: " + str(name) + ", block: true)";
  if (f === "latex")
    return value.includes("\\end{verbatim}")
      ? "\\texttt{" + escape(value, f) + "}"
      : "\\begin{verbatim}\n" + value + "\n\\end{verbatim}";
  const fence = "`".repeat(
    Math.max(3, ...Array.from(value.matchAll(/`+/g), (m) => m[0].length + 1)),
  );
  return fence + name + "\n" + value + "\n" + fence;
}
export function renderSource(
  value: Value,
  files: Renderer,
  legacy = false,
): string {
  const f = files.format;
  const b =
    "content" in value
      ? ({ type: value.type, ...value.content } as NewContent)
      : value;
  switch (b.type) {
    case "paragraph": {
      if (f === "markdown") return styled(b.text, f);
      const lines = logicalLines(b.text);
      const separator = legacy
        ? "\n"
        : f === "typst"
          ? "\n#parbreak()\n"
          : "\n\\par\n";
      if (
        files.pageColumns ||
        b.styles?.some((s) => !isDefault(s)) ||
        lines.some((l) => /^(?:[◦▪–✓]|\d+\.)\s/.test(l))
      ) {
        return lines
          .map((line, i) =>
            formattedLine(line, f, b.styles?.[i], files.pageColumns),
          )
          .join(separator);
      }
      const out: string[] = [];
      for (let i = 0; i < lines.length; i++) {
        if (!bullet.test(lines[i])) {
          out.push(styled(lines[i], f));
          continue;
        }
        const group = [lines[i].replace(bullet, "")];
        while (i + 1 < lines.length && bullet.test(lines[i + 1]))
          group.push(lines[++i].replace(bullet, ""));
        out.push(list(group, f));
      }
      return out.join(separator);
    }
    case "heading": {
      const text = styled(b.text, f);
      return f === "typst"
        ? typstHeading(
            "#heading(level: " +
              b.level +
              ", numbering: none, outlined: false)[" +
              text +
              "]",
            b.style,
          )
        : f === "latex"
          ? "\\" +
            "sub".repeat(b.level - 1) +
            "section*{" +
            latexTitle(text, b.style) +
            "}"
          : "#".repeat(b.level + 1) + " " + text;
    }
    case "note": {
      const label = roles[b.role],
        text = styled(b.text, f);
      return f === "typst"
        ? '#block(fill: rgb("#eff7f7"), inset: 10pt, width: 100%)[*' +
            label +
            "* \\ " +
            text +
            "]"
        : f === "latex"
          ? "\\begin{quote}\\textbf{" + label + "} " + text + "\\end{quote}"
          : "> **" + label + "** " + text;
    }
    case "equation":
      return formula(b.source, b.format === "typst", true, f);
    case "list":
      return list(b.items, f);
    case "image": {
      const file = "figure-" + (files.images.indexOf(b.assetId) + 1) + ".png";
      if (f === "typst")
        return (
          '#figure(image("/' +
          file +
          '", width: 85%), caption: [' +
          escape(b.caption, f) +
          "])"
        );
      if (f === "latex")
        return (
          "\\begin{figure}[ht]\n\\centering\\includegraphics[width=.85\\linewidth]{" +
          file +
          "}\n\\caption{" +
          escape(b.caption, f) +
          "}\n\\end{figure}"
        );
      return "![" + b.caption.replaceAll("]", "\\]") + "](" + file + ")";
    }
    case "resource": {
      if (b.kind === "table") {
        const grid = table(b.text, f);
        if (f === "latex")
          return b.detail || files.tableList
            ? "\\begin{table}[ht]\n\\centering\n" +
                grid +
                "\n\\caption{" +
                escape(b.detail || "Datos", f) +
                "}\n\\end{table}"
            : "\\begin{center}\n" + grid + "\n\\end{center}";
        if (f === "typst" && (b.detail || files.tableList))
          return (
            "#figure(" +
            grid.slice(1) +
            ", caption: text(" +
            str(b.detail || "Datos") +
            "))"
          );
        return grid;
      }
      if (b.kind === "link") {
        const label = escape(b.text || b.detail, f);
        if (!/^https?:\/\/[^\s{}\\]+$/i.test(b.detail)) return label;
        return f === "typst"
          ? "#link(" + str(b.detail) + ")[" + label + "]"
          : f === "latex"
            ? "\\href{" + b.detail.replace(/[%#]/g, "\\$&") + "}{" + label + "}"
            : "[" + label + "](" + b.detail + ")";
      }
      if (b.kind === "audio" || b.kind === "video")
        return escape(
          (b.kind === "audio" ? "Audio" : "Video") +
            " · " +
            b.text +
            " (media-" +
            (files.media.indexOf(b.detail) + 1) +
            (b.start !== undefined || b.end !== undefined
              ? " · " + (b.start ?? 0) + "–" + (b.end ?? "fin") + " s"
              : "") +
            ")",
          f,
        );
      if (b.kind === f) return b.text;
      return code(b.text, b.detail || b.kind, f);
    }
  }
}
function latexFront(layout: PageLayout, source: string) {
  const front = layout.front;
  if (!front) return [];
  const field = (value?: string, style = "") =>
    value ? "{" + style + " " + escape(value, "latex") + "\\par}" : "";
  const result: string[] = [];
  if (front.cover) {
    result.push(
      "\\begin{titlepage}\\centering\\vspace*{\\fill}",
      field(front.institution, "\\Large\\bfseries"),
      front.emblem
        ? "\\vspace{8mm}\\includegraphics[width=31mm,height=31mm,keepaspectratio]{" +
            front.emblem +
            "}\\par"
        : "",
      "\\vspace{8mm}",
      field(front.program, "\\large\\bfseries"),
      field(front.course),
      "\\vfill",
      field(front.label || "Informe académico", "\\huge\\bfseries"),
      layout.printTitle
        ? "{\\LARGE " +
            latexTitle(
              escape(layout.printTitle, "latex"),
              layout.printTitleStyle,
            ) +
            "\\par}"
        : "",
      "\\vfill",
      ...(front.author ?? "").split(/\r?\n/).map((author) => field(author)),
      field(front.team),
      field(front.date),
      "\\vfill\\end{titlepage}",
    );
  }
  if (front.summary?.trim())
    result.push("\\section*{Resumen}", field(front.summary), "\\clearpage");
  const indices: string[] = [];
  if (front.contents)
    indices.push(
      "\\renewcommand{\\contentsname}{Índice general}\\tableofcontents",
    );
  const included = /\\(?:input|include)\{/.test(source);
  if (front.figures && (included || source.includes("\\begin{figure")))
    indices.push(
      "\\renewcommand{\\listfigurename}{Lista de figuras}\\listoffigures",
    );
  if (front.tables && (included || source.includes("\\begin{table")))
    indices.push(
      "\\renewcommand{\\listtablename}{Lista de tablas}\\listoftables",
    );
  if (indices.length) result.push(...indices, "\\clearpage");
  return result;
}

function latexRunning(
  field: "head" | "foot",
  text: string,
  style?: TitleStyle,
) {
  const { align, ...font } = style ?? {};
  const side = align === "right" ? "r" : align === "center" ? "c" : "l";
  return "\\" + side + field + "{" + latexTitle(text, font) + "}";
}
// La biblioteca identifica el cuaderno. Solo los ajustes editoriales se imprimen.
function settings(
  layout: PageLayout,
  source: string,
  notebook: boolean,
  mixed: boolean,
) {
  const {
    format: f,
    header,
    footer,
    columns,
    preamble,
    printTitle: title,
  } = layout;
  if (f === "typst") {
    const template = layout.front;
    const managed =
      notebook &&
      (columns === 1 || mixed) &&
      !(
        template?.cover ||
        template?.contents ||
        template?.summary ||
        template?.figures ||
        template?.tables
      ) &&
      !preamble
        .split("\n")
        .some(
          (line) =>
            /^\s*#(?:show|set)\s+heading\b/.test(line) &&
            !line.endsWith("// UMF"),
        );
    const page = [
      header
        ? "header: " +
          typstField(str(header), { size: 9, ...layout.headerStyle })
        : "",
      layout.front?.folios
        ? "footer: context " +
          typstField(
            str(footer ? footer + "    " : "") +
              ' + counter(page).display("1 de 1", both: true)',
            { size: 9, align: "center", ...layout.footerStyle },
          )
        : footer
          ? "footer: " +
            typstField(str(footer), { size: 9, ...layout.footerStyle })
          : "",
    ].filter(Boolean);
    return [
      managed ? notebookTheme : "",
      page.length ? "#set page(" + page.join(", ") + ")" : "",
      source.includes("#umf-columns(") || source.includes("#umf-page[")
        ? columnRule
        : "",
      source.includes("#umf-page[")
        ? "#let umf-page(body) = umf-columns(" + columns + ", body)"
        : "",
      preamble,
      preliminaries(layout),
      columns > 1 && !mixed ? "#set page(columns: " + columns + ")" : "",
      title && !layout.front?.cover
        ? "#" +
          typstField(str(title), {
            size: 22,
            bold: true,
            align: "center",
            ...layout.printTitleStyle,
          })
        : "",
    ]
      .filter(Boolean)
      .join("\n");
  }
  if (f === "latex") {
    const simpleTitle = title && !layout.front?.cover;
    const inlineNumber =
      layout.front?.folios && layout.footerStyle?.align === "center";
    const foot =
      escape(footer, f) +
      (inlineNumber ? (footer ? "\\quad " : "") + "\\thepage" : "");
    return [
      "\\documentclass[11pt,a4paper]{article}",
      "\\usepackage{amsmath,amssymb,graphicx,xcolor,fancyhdr,multicol,hyperref}",
      "\\pagestyle{fancy}\\fancyhf{}",
      "\\renewcommand{\\figurename}{Figura}\\renewcommand{\\tablename}{Tabla}",
      latexRunning("head", escape(header, f), layout.headerStyle) +
        latexRunning("foot", foot, layout.footerStyle),
      header ? "" : "\\renewcommand{\\headrulewidth}{0pt}",
      layout.front?.folios && !inlineNumber
        ? latexRunning("foot", "\\thepage", {
            ...layout.footerStyle,
            align: "center",
          })
        : "",
      simpleTitle
        ? "\\title{" +
          latexTitle(escape(title, f), layout.printTitleStyle) +
          "}\\author{}\\date{}"
        : "",
      preamble,
      "\\begin{document}",
      ...latexFront(layout, source),
      columns === 2 && !mixed ? "\\twocolumn" : "",
      simpleTitle ? "\\maketitle\\thispagestyle{fancy}" : "",
    ]
      .filter(Boolean)
      .join("\n");
  }
  return title ? "# " + title : "";
}
export function project(
  _name: string,
  sections: Section[],
  layout: PageLayout,
) {
  const f = layout.format;
  const files: Files = {
    format: f,
    main: "",
    entries: layout.entries ?? [],
    images: [],
    media: [],
  };
  const tree = outline(sections);
  for (const { section: s } of tree)
    for (const b of s.blocks) {
      if (b.type === "image") files.images.push(b.content.assetId);
      if (b.type === "resource" && ["audio", "video"].includes(b.content.kind))
        files.media.push(b.content.detail);
    }
  let source = "";
  // Una página uniforme puede fluir por columnas nativas. Al alternar anchos
  // componer cada región sobre el ancho completo, sin anidar columnas.
  const mixed =
    (f === "latex" && layout.columns > 2) ||
    tree.some(({ section }) =>
      section.blocks.some(
        (b) =>
          (b.type === "paragraph" &&
            b.content.styles?.some((s) => s.columns !== undefined)) ||
          (b.type === "resource" &&
            b.content.kind === f &&
            /#umf-columns\(|#umf-page\[|\\begin\{multicols\}/.test(
              b.content.text,
            )),
      ),
    );
  const pageColumns = mixed && layout.columns > 1 ? layout.columns : undefined;
  const renderer = { ...files, tableList: layout.front?.tables, pageColumns };
  const chapters = tree.map(({ section: s, depth, number }, i) => {
    const heading = s.isBody
      ? ""
      : f === "typst"
        ? typstHeading(
            "=".repeat(depth) + " " + escape(s.title, f),
            s.titleStyle,
          )
        : f === "latex"
          ? "\\" +
            ([
              "section",
              "subsection",
              "subsubsection",
              "paragraph",
              "subparagraph",
            ][depth - 1] ?? "subparagraph") +
            "{" +
            latexTitle(escape(s.title, f), s.titleStyle) +
            "}"
          : "#".repeat(Math.min(6, depth)) + " " + s.title;
    const parts = s.blocks.map((b) => renderSource(b, renderer)),
      body = parts.join("\n\n");
    if (i > 0 && source) source += "\n\n";
    const start = source.length;
    if (heading) source += heading + "\n\n";
    const offset = source.length;
    source += body;
    return {
      section: s,
      parts,
      body,
      heading,
      number,
      start,
      offset,
      pageColumns,
    };
  });
  const notebook =
    f === "typst" &&
    tree.some(
      ({ section: s }) =>
        !s.isBody || s.blocks.some((b) => visualBlock(b).type === "heading"),
    );
  const prefix = settings(layout, source, notebook, mixed);
  files.main =
    (prefix ? prefix + "\n\n" : "") +
    source +
    (f === "latex" ? "\n\\end{document}\n" : "");
  return { chapters, files, mainName: "main." + extensions[f], source, prefix };
}

// Solo se leen las reglas de ámbito local emitidas por typstHeading. La
// regeneración exacta descarta órdenes extra, valores repetidos y otros usos.
function typstTitleParts(source: string, previous?: TitleStyle) {
  // El valor explícito false no produce una regla en Typst.
  const inherited =
    previous?.underline === false ? { underline: false } : undefined;
  if (!source.startsWith("#[\n")) return { body: source, style: inherited };
  if (!source.endsWith("\n]")) return;
  const lines = source.slice(3, -2).split("\n");
  const style: TitleStyle = { ...inherited };
  let i = 0;
  const text = lines[i]?.match(/^#show heading: set text\((.+)\)$/);
  if (text) {
    i++;
    for (const part of text[1].split(", ")) {
      const size = part.match(/^size: ([89]|[1-6]\d|7[0-2])pt$/);
      const color = part.match(/^fill: rgb\("(#[\da-fA-F]{6})"\)$/);
      const font = families.find((f) => part === `font: "${f}"`);
      if (font) style.font = font;
      else if (size) style.size = Number(size[1]);
      else if (color) style.color = color[1];
      else if (part === 'weight: "bold"' || part === 'weight: "regular"')
        style.bold = part === 'weight: "bold"';
      else if (part === 'style: "italic"' || part === 'style: "normal"')
        style.italic = part === 'style: "italic"';
      else return;
    }
  }
  const align = lines[i]?.match(
    /^#show heading: set align\((left|center|right)\)$/,
  );
  if (align) {
    style.align = align[1] as TitleStyle["align"];
    i++;
  } else if (lines[i] === "#show heading: set par(justify: true)") {
    style.align = "justify";
    i++;
  }
  for (const spacing of [1, 1.15, 1.5, 2] as const) {
    if (
      lines[i] ===
      `#show heading: set par(leading: ${(spacing - 0.55).toFixed(2)}em)`
    ) {
      style.spacing = spacing;
      i++;
      break;
    }
  }
  for (const indent of [1, 2, 3, 4, 5, 6] as const) {
    if (
      lines[i] === `#show heading: set block(inset: (left: ${indent * 1.5}em))`
    ) {
      style.indent = indent;
      i++;
      break;
    }
  }
  if (lines[i] === "#show heading: underline") {
    style.underline = true;
    i++;
  }
  const body = lines.slice(i).join("\n");
  if (i > 0 && typstHeading(body, style) === source) return { body, style };
}

// Una edición en main conserva las identidades de los bloques y de los temas vecinos.
export function editMain(
  d: Draft,
  model: ReturnType<typeof project>,
  text: string,
) {
  const { source, chapters, files } = model;
  if (text === source) return d;
  let from = 0,
    tail = 0;
  while (from < source.length && source[from] === text[from]) from++;
  while (
    tail < Math.min(source.length, text.length) - from &&
    source[source.length - tail - 1] === text[text.length - tail - 1]
  )
    tail++;
  const end = source.length - tail;
  const delta = text.length - source.length;
  if (!chapters[0]?.section.isBody && delta > 0 && text.endsWith(source)) {
    const initial = add(d, "Texto libre", null, true);
    const intro = text.slice(0, delta).replace(/\n\n$/, "");
    return append(initial, initial.sections[0], parse(intro, files));
  }
  for (const c of chapters) {
    if (from >= c.offset && end <= c.offset + c.body.length)
      return editBody(
        d,
        c,
        text.slice(c.offset, c.offset + c.body.length + delta),
        files,
      );
    if (c.heading && from >= c.start && end <= c.start + c.heading.length) {
      const proposed = text.slice(c.start, c.start + c.heading.length + delta);
      if (files.format === "typst") {
        const parts = typstTitleParts(proposed, c.section.titleStyle);
        const prefix = "=".repeat(c.number.split(".").length) + " ";
        const title = parts?.body
          .slice(prefix.length)
          .replace(/\\([\\#$@*_<>\[\]~`/])/g, "$1");
        if (
          !parts ||
          !title?.trim() ||
          title.includes("\n") ||
          prefix + escape(title, "typst") !== parts.body
        )
          throw Error(
            "Cambio pendiente en Fuente. Completa el título o su formato antes de salir para guardar el cambio. Usa un tamaño de 8 a 72 pt.",
          );
        const next =
          title === c.section.title ? d : rename(d, c.section.sectionId, title);
        return typstHeading(parts.body, c.section.titleStyle) === proposed
          ? next
          : styleSection(next, c.section, parts.style ?? {});
      }
      const f = files.format,
        name = escape(c.section.title, f);
      const index = c.heading.lastIndexOf(name);
      const front = c.heading.slice(0, index),
        back = c.heading.slice(index + name.length);
      const value = proposed.slice(index, proposed.length - back.length);
      const title = f === "latex" ? unescapeLatex(value) : value;
      if (
        title.trim() &&
        !title.includes("\n") &&
        front + escape(title, f) + back === proposed
      )
        return rename(d, c.section.sectionId, title);
    }
  }
  throw Error(
    "La edición atraviesa un título del índice. Modifica el título o el contenido por separado para conservar sus referencias.",
  );
}

// Reconoce los envoltorios que emite Visual. Nunca interpreta instrucciones
// ajenas ni reemplaza la fuente sin comprobar una regeneración exacta.
type ParagraphValue = Extract<NewContent, { type: "paragraph" }>;
function typstParagraph(text: string): ParagraphValue | undefined {
  const lines = text.split("\n"),
    values: string[] = [],
    styles: LineStyle[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (lines[i] === "#parbreak()") continue;
    const region = lines[i].match(/^#umf-(?:columns\(([1-6])\)|page)\[$/);
    if (region) i++;
    const shell = lines[i]?.match(
      /^#block\(width: 100%, inset: \(left: ([\d.]+)em\)\)\[$/,
    );
    let style: LineStyle = defaultLine;
    if (shell) {
      const alignment = lines[++i]?.match(
        /^#set align\((left|center|right)\)$/,
      );
      const par = lines[++i]?.match(
        /^#set par\(justify: (true|false), leading: ([\d.]+)em\)$/,
      );
      const indent = Number(shell[1]) / 1.5;
      const spacing = par ? Math.round(Number(par[2]) * 100 + 55) / 100 : 0;
      if (
        !alignment ||
        !par ||
        !Number.isInteger(indent) ||
        indent > 6 ||
        ![1, 1.15, 1.5, 2].includes(spacing)
      )
        return;
      style = {
        align: par[1] === "true" ? "justify" : alignment[1],
        indent,
        spacing,
      } as LineStyle;
      i++;
      const font = families.find((f) => lines[i] === `#set text(font: "${f}")`);
      if (font) {
        style.font = font;
        i++;
      }
    }
    let raw = lines[i];
    if (raw === undefined) return;
    if (shell && lines[++i] !== "]") return;
    if (region) {
      if (lines[++i] !== "]") return;
      if (region[1])
        style = {
          ...style,
          columns: Number(region[1]) as LineStyle["columns"],
        };
    }
    raw = raw.replace(/^#list\(marker: \[([◦▪–✓])\], \[(.*)\]\)$/, "$1 $2");
    values.push(
      raw
        .replace(/(?<!\\)([*_])([^*_\n]+?)(?<!\\)\1/g, (_, sign, s) =>
          sign === "*" ? "**" + s + "**" : "*" + s + "*",
        )
        .replace(/\\([\\#$@*_<>\[\]~`/])/g, "$1"),
    );
    styles.push(style);
  }
  return {
    type: "paragraph",
    text: values.join("\n"),
    ...(styles.every(isDefault) ? {} : { styles }),
  };
}

const sampleFiles: Files = {
  format: "typst",
  main: "",
  entries: [],
  images: [],
  media: [],
};
// Las revisiones anteriores pueden contener el bloque ya serializado como recurso.
// Esta proyección de lectura no crea operaciones hasta que la persona lo edita.
export function visualBlock(b: Block): Block {
  if (b.type !== "resource") return b;
  const format = b.content.kind;
  if (format !== "typst" && format !== "latex") return b;
  if (format === "typst") {
    const parsed = parseTypstHeading(b.content.text);
    if (parsed) {
      const { type, ...content } = parsed;
      return { ...b, type, content };
    }
  }
  const files = { ...sampleFiles, format };
  const paragraph: ParagraphValue | undefined =
    format === "typst"
      ? typstParagraph(b.content.text)
      : { type: "paragraph", text: latexParagraph(b.content.text) };
  if (
    !paragraph ||
    !(
      renderSource(paragraph, files) === b.content.text ||
      (format === "typst" &&
        renderSource(paragraph, files, true) === b.content.text)
    )
  )
    return b;
  const { type, ...content } = paragraph;
  return { ...b, type, content };
}

type HeadingValue = Extract<NewContent, { type: "heading" }>;
export function parseTypstHeading(
  source: string,
  old?: Block,
): HeadingValue | undefined {
  if (!source.startsWith("#heading(") && !source.startsWith("#[\n")) return;
  const parts = typstTitleParts(
    source,
    old?.type === "heading" ? old.content.style : undefined,
  );
  const match = parts?.body.match(
    /^#heading\(level: ([123]), numbering: none, outlined: false\)\[([\s\S]*)\]$/,
  );
  if (!parts || !match) return;
  // Preservar fórmulas y marcas originales si solo cambió el estilo.
  const text =
    old?.type === "heading" && styled(old.content.text, "typst") === match[2]
      ? old.content.text
      : typstParagraph(match[2])?.text;
  if (text === undefined) return;
  const value: HeadingValue = {
    type: "heading",
    level: Number(match[1]) as HeadingValue["level"],
    text,
    ...(parts.style ? { style: parts.style } : {}),
  };
  if (renderSource(value, sampleFiles) === source) return value;
}

// Solo reconstruimos un bloque visual si volver a generar su fuente da exactamente el mismo texto.
function parse(text: string, files: Renderer, old?: Block): NewContent {
  const f = files.format;
  const candidates: NewContent[] = [];
  if (f === "typst") {
    const heading = parseTypstHeading(text, old);
    if (heading) return heading;
    const parsed = typstParagraph(text);
    if (parsed) candidates.push(parsed);
  }
  if (f === "latex" && old?.type === "paragraph") {
    const lines = text.split("\n\\par\n");
    const values = lines.map((line) =>
      latexText(
        line.replace(
          /^\\begin\{multicols\}\{[2-6]\}\n([\s\S]*)\n\\end\{multicols\}$/,
          "$1",
        ),
      ),
    );
    candidates.push({
      ...old.content,
      type: "paragraph",
      text: values.join("\n"),
    });
  }
  if (old && "text" in old.content && old.type !== "resource") {
    const value = old.content.text;
    let p = 0,
      q = 0;
    const before = renderSource(old, files);
    while (p < before.length && before[p] === text[p]) p++;
    while (
      q < Math.min(before.length, text.length) - p &&
      before[before.length - 1 - q] === text[text.length - 1 - q]
    )
      q++;
    const cut = before.slice(p, before.length - q);
    const anchor = before.slice(Math.max(0, p - 16), p) + cut;
    const at = value.indexOf(anchor);
    if (at >= 0)
      candidates.push({
        ...old.content,
        type: old.type,
        text:
          value.slice(0, at) +
          before.slice(Math.max(0, p - 16), p) +
          text.slice(p, text.length - q) +
          value.slice(at + anchor.length),
      } as NewContent);
  }
  const eq = text.match(
    f === "typst" ? /^\$ ([\s\S]*) \$$/ : /^\\\[([\s\S]*)\\\]$/,
  );
  if (eq)
    candidates.push({
      type: "equation",
      format: f === "typst" ? "typst" : "latex",
      source: eq[1],
    });
  if (f === "markdown") {
    const heading = text.match(/^(#{2,4}) (.+)$/);
    if (heading)
      candidates.push({
        type: "heading",
        level: (heading[1].length - 1) as 1 | 2 | 3,
        text: heading[2],
      });
    const link = text.match(/^\[([^\]]*)\]\((https?:\/\/[^ ]+)\)$/);
    if (link)
      candidates.push({
        type: "resource",
        kind: "link",
        text: link[1],
        detail: link[2],
      });
    const fence = text.match(/^```([^\n]*)\n([\s\S]*)\n```$/);
    if (fence)
      candidates.push({
        type: "resource",
        kind: "code",
        text: fence[2],
        detail: fence[1],
      });
    const rows = text.split("\n");
    if (/^\|(?: --- \|)+$/.test(rows[1] ?? ""))
      candidates.push({
        type: "resource",
        kind: "table",
        detail: "",
        text: rows
          .filter((_, i) => i !== 1)
          .map((x) => x.slice(2, -2).split(" | ").join("\t"))
          .join("\n"),
      });
  }
  const plain =
    f === "typst"
      ? text
          .replace(/([*_])([^*_\n]+?)\1/g, (_, sign, s) =>
            sign === "*" ? "**" + s + "**" : "*" + s + "*",
          )
          .replace(/\\([\\#$@*_<>\[\]~`/])/g, "$1")
      : f === "latex"
        ? latexParagraph(text)
        : text;
  if (old?.type === "heading" || old?.type === "note") {
    // Separar el texto antes de decodificar. Los escapes del color y el
    // subrayado pueden cambiar la longitud de los delimitadores en la fuente.
    const shell = renderSource(
      { ...old.content, type: old.type, text: "UMFMARK" } as NewContent,
      files,
    ).split("UMFMARK");
    if (
      shell.length === 2 &&
      text.startsWith(shell[0]) &&
      text.endsWith(shell[1])
    ) {
      const value = text.slice(shell[0].length, text.length - shell[1].length);
      candidates.unshift({
        ...old.content,
        type: old.type,
        text:
          f === "typst"
            ? (typstParagraph(value)?.text ?? value)
            : f === "latex"
              ? latexText(value)
              : value,
      } as NewContent);
    }
  }
  candidates.push({ type: "paragraph", text: plain });
  return (
    candidates.find((v) => renderSource(v, files) === text) ?? {
      type: "resource",
      kind: f,
      text,
      detail: "",
    }
  );
}

export function editBody(
  d: Draft,
  chapter: ReturnType<typeof project>["chapters"][number],
  text: string,
  files: Files,
) {
  const { section, parts, body } = chapter;
  const renderer = { ...files, pageColumns: chapter.pageColumns };
  if (text === body) return d;
  let start = 0,
    end = parts.length,
    from = 0,
    to = text.length;
  while (start < end && text.startsWith(parts[start] + "\n\n", from)) {
    from += parts[start++].length + 2;
  }
  while (
    end > start &&
    to - from >= parts[end - 1].length + 2 &&
    text.endsWith("\n\n" + parts[end - 1], to)
  ) {
    to -= parts[--end].length + 2;
  }
  // Al eliminar un bloque entero desaparece uno de sus separadores. El texto
  // contiguo conserva su identidad aunque ya no tenga el salto de línea exterior.
  let deletion = false;
  if (text.length < body.length && start < end) {
    const middle = text.slice(from, to);
    if (middle === parts[start]) {
      start++;
      deletion = true;
    } else if (middle === parts[end - 1]) {
      end--;
      deletion = true;
    }
  }
  if (
    section.blocks
      .slice(start, end)
      .some(
        (b) =>
          b.type === "image" ||
          (b.type === "resource" &&
            ["audio", "video"].includes(b.content.kind)),
      )
  )
    throw Error(
      "Modifica los archivos incrustados y sus pies desde Visual para conservar el original.",
    );
  const remaining = text.slice(from, to);
  const chunks = deletion ? [] : remaining.split(/\n\n(?!\n)/);
  if (
    !deletion &&
    (remaining.includes("```") ||
      (end - start === 1 && parts[start].includes("\n\n")))
  )
    chunks.splice(0, chunks.length, remaining);
  let next = d;
  const current = () =>
    next.sections.find((s) => s.sectionId === section.sectionId)!;
  const overlap = Math.min(chunks.length, end - start);
  for (let n = 0; n < overlap; n++) {
    const i = start + n;
    if (parts[i] !== chunks[n])
      next = replace(
        next,
        current(),
        i,
        parse(chunks[n], renderer, section.blocks[i]),
      );
  }
  for (let n = end - start; n > chunks.length; n--)
    next = remove(next, current(), start + n - 1);
  for (let n = overlap; n < chunks.length; n++)
    next = insertAt(next, current(), start + n, parse(chunks[n], renderer));
  return next;
}
