import { useEffect, useRef, useState } from "react";
import type { LineStyle } from "./contracts.generated";
import { logicalLines } from "./inline";
import { runs, lineCSS, marker, bullet } from "./formatting";
import katex from "katex";
import { typst2tex } from "tex2typst";
import { inline as spans, mathSource } from "./inline";
export function renderMath(
  node: HTMLElement,
  source: string,
  inline: boolean,
  format = "latex",
) {
  node.replaceChildren();
  try {
    if (source.length > 8192) throw Error();
    const tex = format === "typst" ? typst2tex(source) : mathSource(source);
    katex.render(tex, node, {
      displayMode: !inline,
      output: "mathml",
      throwOnError: true,
      trust: false,
      maxExpand: 500,
      maxSize: 20,
      strict: "error",
    });
    return true;
  } catch {
    node.replaceChildren();
    return false;
  }
}

export function Formula({
  source,
  inline = false,
  format = "latex",
}: {
  source: string;
  inline?: boolean;
  format?: string;
}) {
  const target = useRef<HTMLSpanElement>(null);
  const [invalid, setInvalid] = useState(false);
  useEffect(() => {
    setInvalid(!renderMath(target.current!, source, inline, format));
  }, [source, inline, format]);
  return (
    <span className={inline ? "inline-math" : "equation"}>
      <span ref={target} />
      {invalid && (
        <span className="invalid-math">
          {inline ? (
            <span title="Revisa la sintaxis LaTeX. La fuente se ha conservado.">
              {"\\(" + source + "\\)"}
            </span>
          ) : (
            <>
              Revisa los delimitadores y las llaves de la fórmula.
              <code>{source}</code>
            </>
          )}
        </span>
      )}
    </span>
  );
}

function InlineMath({ text }: { text: string }) {
  return text
    .split(/(\\\([^\n]*?\\\))/g)
    .map((part, i) =>
      i % 2 ? <Formula key={i} inline source={part.slice(2, -2)} /> : part,
    );
}

export function MathText({ text }: { text: string }) {
  return spans(text).map(
    ({ style, text, display, size, color, underline }, i) => {
      const body =
        style === "math" ? (
          <Formula key={i} inline={!display} source={text} />
        ) : style === "strong" ? (
          <strong key={i}>
            <InlineMath text={text} />
          </strong>
        ) : style === "em" ? (
          <em key={i}>
            <InlineMath text={text} />
          </em>
        ) : (
          text
        );
      return size || color || underline ? (
        <span
          key={i}
          style={{
            color,
            fontSize: size ? size + "pt" : undefined,
            textDecoration: underline ? "underline" : undefined,
          }}
        >
          {body}
        </span>
      ) : (
        body
      );
    },
  );
}

export function Paragraph({
  text,
  styles,
}: {
  text: string;
  styles?: LineStyle[];
}) {
  if (styles?.length || /^(?:[◦▪–✓]|\d+\.)\s/m.test(text))
    return logicalLines(text).map((line, i) => {
      const token = line.match(bullet)?.[0] ?? "";
      const style = styles?.[i] ? lineCSS(styles[i]) : undefined;
      return token ? (
        <ul className="marked-line" style={style} key={i}>
          <li data-marker={marker(token)}>
            <MathText text={line.slice(token.length)} />
          </li>
        </ul>
      ) : (
        <p className="text" key={i} style={style}>
          <MathText text={line || "\u00a0"} />
        </p>
      );
    });
  return runs(text).map((group, i) =>
    group.list ? (
      <ul key={i}>
        {group.lines.map((line, j) => (
          <li key={j}>
            <MathText text={line} />
          </li>
        ))}
      </ul>
    ) : (
      <p key={i} className="text">
        <MathText text={group.lines.join("\n")} />
      </p>
    ),
  );
}
