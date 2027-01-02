import { logicalLines } from "./inline.ts";
type Edit = { text: string; start: number; end: number };

import type { LineStyle } from "./contracts.generated";
export const defaultLine: LineStyle = {
  align: "left",
  spacing: 1.15,
  indent: 0,
};
export const bullet = /^([ \t]*)(?:[-*•◦▪–✓]|\d{1,6}\.)[ \t]+/;
export function marker(prefix: string) {
  const sign = prefix.trim();
  return sign === "-" || sign === "*" ? "•" : sign;
}
export function nextMarker(prefix: string) {
  return prefix.replace(/^\d+(?=\.)/, (v) =>
    String(Math.min(999999, Number(v) + 1)),
  );
}
export function lineCSS(s: LineStyle) {
  return {
    ...(s.font ? { fontFamily: s.font } : {}),
    columnCount: s.columns,
    textAlign: s.align,
    lineHeight: Number((s.spacing * (1.72 / 1.15)).toFixed(3)),
    marginLeft: s.indent * 1.5 + "em",
  };
}
export function isDefault(s: LineStyle) {
  return (
    !s.font &&
    s.align === "left" &&
    s.indent === 0 &&
    s.spacing === 1.15 &&
    s.columns === undefined
  );
}

export function toggleBold(text: string, start: number, end: number): Edit {
  const selected = text.slice(start, end);
  if (
    start >= 2 &&
    text.slice(start - 2, start) === "**" &&
    text.slice(end, end + 2) === "**"
  ) {
    return {
      text: text.slice(0, start - 2) + selected + text.slice(end + 2),
      start: start - 2,
      end: end - 2,
    };
  }
  const lines = selected.split("\n").map((line) => {
    const prefix = line.match(bullet)?.[0] ?? "";
    const value = line.slice(prefix.length);
    return {
      prefix,
      value,
      bold: value.length >= 4 && value.startsWith("**") && value.endsWith("**"),
    };
  });
  const remove =
    start !== end && lines.every((line) => !line.value || line.bold);
  const next = lines
    .map(({ prefix, value, bold }) => {
      if (!value && start !== end) return prefix;
      if (remove) return prefix + value.slice(2, -2);
      return prefix + (bold ? value : "**" + value + "**");
    })
    .join("\n");
  const offset = !remove && lines.length === 1 && !lines[0].prefix ? 2 : 0;
  return {
    text: text.slice(0, start) + next + text.slice(end),
    start: start + offset,
    end: start + next.length - offset,
  };
}

export function toggleBullets(text: string, start: number, end: number): Edit {
  const from = text.slice(0, start).lastIndexOf("\n") + 1;
  const edge = end > start && text[end - 1] === "\n" ? end - 1 : end;
  const until = text.indexOf("\n", edge);
  const to = until === -1 ? text.length : until;
  const lines = text.slice(from, to).split("\n");
  const remove = lines.every((line) => bullet.test(line));
  const next = lines
    .map((line) =>
      remove
        ? line.replace(bullet, "$1")
        : bullet.test(line)
          ? line
          : "• " + line,
    )
    .join("\n");
  const caret = Math.max(from, start + next.length - (to - from));
  return {
    text: text.slice(0, from) + next + text.slice(to),
    start: start === end ? caret : from,
    end: start === end ? caret : from + next.length,
  };
}

export function continueList(
  text: string,
  start: number,
  end: number,
): Edit | undefined {
  const from = text.slice(0, start).lastIndexOf("\n") + 1;
  const prefix = text.slice(from, start).match(bullet)?.[0];
  if (!prefix || start !== end) return;
  const rest = text.slice(start).split("\n", 1)[0];
  if (!text.slice(from + prefix.length, start).trim() && !rest.trim()) {
    return {
      text: text.slice(0, from) + text.slice(start + rest.length),
      start: from,
      end: from,
    };
  }
  const following = nextMarker(prefix);
  const caret = start + 1 + following.length;
  return {
    text: text.slice(0, start) + "\n" + following + text.slice(end),
    start: caret,
    end: caret,
  };
}

// Agrupar únicamente las líneas con viñeta para conservar los párrafos del mismo bloque.
export function runs(text: string) {
  const groups: { list: boolean; lines: string[] }[] = [];
  for (const line of logicalLines(text)) {
    const list = bullet.test(line);
    if (groups.at(-1)?.list !== list) groups.push({ list, lines: [] });
    groups.at(-1)!.lines.push(list ? line.replace(bullet, "") : line);
  }
  return groups;
}
