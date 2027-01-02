import type {
  PageLayout,
  ProjectEntry,
  SourceFormat,
} from "./contracts.generated";
import {
  append,
  configure,
  outline,
  replace,
  writable,
  type Draft,
} from "./editor.ts";
import { extensions } from "./project.ts";
export const parentOf = (p: string) => p.substring(0, p.lastIndexOf("/"));
export const nameOf = (p: string) => p.slice(p.lastIndexOf("/") + 1);
const under = (path: string, folder: string) =>
  path === folder || path.startsWith(folder + "/");
const bytes = (s: string) => new TextEncoder().encode(s).length;
const supported = /\.(?:typ|tex|md|txt|csv|json|bib|ya?ml)$/;
export function validate(entries: ProjectEntry[]) {
  const names = new Map(entries.map((e) => [e.path, e.kind]));
  if (names.size !== entries.length)
    throw Error("Ya existe ese nombre en esta carpeta.");
  let total = 0;
  if (entries.length > 512)
    throw Error("Se admiten hasta 512 archivos y carpetas.");
  for (const { path, kind, text, assetId } of entries) {
    const parts = path.split("/");
    if (
      bytes(path) > 240 ||
      parts.length > 16 ||
      parts.some(
        (p) =>
          !/^[-\p{L}\p{N}_(). ]+$/u.test(p) ||
          p.startsWith(".") ||
          p.endsWith(".") ||
          p.trim() !== p,
      )
    )
      throw Error(
        "Usa nombres sencillos separados por / y una ruta relativa de hasta 240 bytes.",
      );
    if (
      /^(?:main\.(?:typ|tex|md)|diagnostics|output|page\.png|book\.pdf)$/i.test(
        parts[0],
      ) ||
      (parts.length === 1 && /^(figure|media)-/.test(path))
    )
      throw Error("El nombre está reservado para el documento o sus recursos.");
    if (kind === "image" && (!assetId || !path.endsWith(".png")))
      throw Error("Las imágenes del proyecto se guardan en PNG.");
    if (kind === "file" && !supported.test(path))
      throw Error(
        "Elige .typ, .tex, .md, .txt, .bib, .csv, .json, .yaml o .yml.",
      );
    if (parts.length > 1 && names.get(parentOf(path)) !== "folder")
      throw Error("Crea primero la carpeta de destino.");
    const size = bytes(text);
    total += size;
    if (size > 1048576 || total > 8 * 1048576)
      throw Error("Límite de 1 MiB por archivo y 8 MiB en total.");
  }
}
function store(d: Draft, layout: PageLayout, entries: ProjectEntry[]) {
  validate(entries);
  return configure(d, { ...layout, entries });
}
export function createEntry(
  d: Draft,
  layout: PageLayout,
  kind: ProjectEntry["kind"],
  path: string,
  text = "",
  assetId?: string,
) {
  return store(d, layout, [
    ...(layout.entries ?? []),
    { kind, path, text, assetId },
  ]);
}
export function editEntry(
  d: Draft,
  layout: PageLayout,
  path: string,
  text: string,
) {
  return store(
    d,
    layout,
    (layout.entries ?? []).map((e) => (e.path === path ? { ...e, text } : e)),
  );
}
export function directive(format: SourceFormat, path: string) {
  if (path.endsWith(".png"))
    return format === "typst"
      ? '#image("' + path + '", width: 85%)'
      : format === "latex"
        ? "\\includegraphics[width=.85\\linewidth]{" + path + "}"
        : "![" + nameOf(path) + "](" + path + ")";
  if (!path.endsWith("." + extensions[format])) return "";
  return format === "typst"
    ? '#include "' + path + '"'
    : format === "latex"
      ? "\\input{" + path + "}"
      : "[" + nameOf(path) + "](" + path + ")";
}
export function include(d: Draft, layout: PageLayout, path: string) {
  const statement = directive(layout.format, path);
  if (!statement) throw Error("El archivo no coincide con el formato.");
  const next = writable(d);
  const section = outline(next.sections).at(-1)!.section;
  return append(next, section, {
    type: "resource",
    kind: layout.format,
    text: statement,
    detail: "",
  });
}
function relative(from: string, to: string) {
  const a = parentOf(from).split("/").filter(Boolean),
    b = to.split("/");
  while (a.length && a[0] === b[0]) {
    a.shift();
    b.shift();
  }
  return "../".repeat(a.length) + b.join("/");
}
export function relocate(
  d: Draft,
  layout: PageLayout,
  old: string,
  destination?: string,
) {
  if (destination === old) return d;
  if (destination && under(destination, old))
    throw Error("Una carpeta no puede contenerse a sí misma.");
  const entries = layout.entries ?? [];
  const moved = (path: string) =>
    destination && under(path, old)
      ? destination + path.slice(old.length)
      : path;
  // Solo se modifican referencias literales en instrucciones completas.
  function rewrite(text: string, file = "") {
    return text.replace(
      /^([ \t]*(?:#(?:include|import)\s+"|#image\(\s*"|\\includegraphics(?:\[[^\]]*\])?\{|\\(?:input|include)\{|!?\[[^\]\n]*\]\())([^"\n})]+)(["})])/gm,
      (all, start: string, ref: string, end) => {
        // LaTeX resuelve las rutas desde el directorio de main.tex, también
        // cuando el comando aparece en un capítulo de otra carpeta.
        const tex = start.trimStart().startsWith("\\");
        const path =
          ref.startsWith("/") || tex
            ? []
            : parentOf(file).split("/").filter(Boolean);
        for (const name of ref.split("/")) {
          if (name === "..") {
            if (!path.length) return all;
            path.pop();
          } else if (name && name !== ".") path.push(name);
        }
        const extension = tex
          ? start.includes("includegraphics")
            ? ".png"
            : ".tex"
          : "";
        const relativeName = path.join("/");
        const implicit =
          extension &&
          !relativeName.endsWith(extension) &&
          !entries.some((e) => e.path === relativeName && e.kind !== "folder");
        const target = relativeName + (implicit ? extension : "");
        if (!entries.some((e) => e.path === target && e.kind !== "folder"))
          return all;
        if (!destination && under(target, old))
          throw Error(
            "Quita primero la referencia a " +
              target +
              " en " +
              (file || "main") +
              ".",
          );
        if (target === moved(target) && (tex || moved(file) === file))
          return all;
        if (tex) {
          const newName = moved(target);
          return (
            start +
            (implicit && newName.endsWith(extension)
              ? newName.slice(0, -extension.length)
              : newName) +
            end
          );
        }
        return (
          start +
          (ref.startsWith("/")
            ? "/" + moved(target)
            : relative(moved(file), moved(target))) +
          end
        );
      },
    );
  }
  const next = entries
    .filter((e) => destination || !under(e.path, old))
    .map((e) => ({ ...e, path: moved(e.path), text: rewrite(e.text, e.path) }));
  let result = d;
  for (const s of d.sections)
    s.blocks.forEach((b, i) => {
      if (
        b.type !== "resource" ||
        !["typst", "markdown", "latex"].includes(b.content.kind)
      )
        return;
      const text = rewrite(b.content.text);
      if (text !== b.content.text)
        result = replace(
          result,
          result.sections.find((v) => v.sectionId === s.sectionId)!,
          i,
          { type: b.type, ...b.content, text },
        );
    });
  const emblem = layout.front?.emblem;
  if (emblem && !destination && under(emblem, old))
    throw Error("Quita primero el emblema de la carátula.");
  const front = emblem
    ? { ...layout.front, emblem: moved(emblem) }
    : layout.front;
  return store(
    result,
    { ...layout, front, preamble: rewrite(layout.preamble) },
    next,
  );
}
