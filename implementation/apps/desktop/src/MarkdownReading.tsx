import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { Formula } from "./MathText";
import type { ProjectEntry } from "./contracts.generated";
import { Figure } from "./Figure";
import { safeURL } from "./Resource";

// Normalizar los delimitadores científicos solo para leer. Los literales se mantienen.
function mathDelimiters(value: string) {
  return value.replace(
    /`{3,}[\s\S]*?`{3,}|`[^`\n]*`|\\\((.+?)\\\)|\\\[([\s\S]*?)\\\]/g,
    (match, a, b) =>
      a ? "$" + a + "$" : b ? "\n\n$$\n" + b + "\n$$\n\n" : match,
  );
}
export default function MarkdownReading({
  source,
  images,
  entries,
}: {
  source: string;
  images: string[];
  entries: ProjectEntry[];
}) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm, remarkMath]}
      skipHtml
      components={{
        p: ({ children }) => <div className="md-par">{children}</div>,
        a: ({ href, children }) => {
          const url = safeURL(href ?? "");
          return url ? (
            <a rel="noopener noreferrer" target="_blank" href={url}>
              {children}
            </a>
          ) : (
            <span title={href}>{children}</span>
          );
        },
        img: ({ src, alt }) => {
          const match =
            typeof src === "string" &&
            src.match(/^(?:\.\.\/)?figure-([0-9]+)\.png$/);
          const id = match
            ? images[Number(match[1]) - 1]
            : entries.find(
                (e) => e.kind === "image" && encodeURI(e.path) === src,
              )?.assetId;
          return id ? (
            <Figure assetId={id} caption={alt ?? ""} />
          ) : (
            <span>{alt || "Imagen externa sin descargar"}</span>
          );
        },
        pre: ({ children }) => <div className="md-pre">{children}</div>,
        code: ({ className, children }) =>
          className?.includes("language-math") ? (
            <Formula
              source={String(children).trim()}
              inline={className.includes("math-inline")}
            />
          ) : (
            <code>{children}</code>
          ),
      }}
    >
      {mathDelimiters(source)}
    </Markdown>
  );
}
