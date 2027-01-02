import { useContext, useEffect, useRef, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { Icon } from "./WorkspaceIcon";
import { FigureContext } from "./Figure";
import type { Block, NewContent } from "./contracts.generated";
export type Material = Extract<Block, { type: "resource" }>["content"];
export const materialNames: Record<Material["kind"], string> = {
  code: "Código",
  table: "Tabla",
  link: "Enlace",
  audio: "Audio",
  video: "Video",
  typst: "Fuente Typst",
  latex: "Fuente LaTeX",
  markdown: "Fuente Markdown",
};
export function safeURL(value: string) {
  try {
    const u = new URL(value);
    return ["https:", "http:"].includes(u.protocol) &&
      !u.username &&
      !u.password
      ? u.href
      : undefined;
  } catch {
    return undefined;
  }
}
export async function putMedia(
  notebookId: string,
  file: File,
): Promise<NewContent> {
  if (!file.size || file.size > 32 * 1024 * 1024)
    throw Error("Selecciona un audio o video de hasta 32 MiB.");
  const data = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1]);
    r.onerror = () => reject(Error("No se pudo leer el archivo."));
    r.readAsDataURL(file);
  });
  const detail = await invoke<string>("put_media", {
    notebookId,
    data,
    mime: file.type === "audio/x-wav" ? "audio/wav" : file.type,
  });
  return {
    type: "resource",
    kind: file.type.startsWith("audio/") ? "audio" : "video",
    text: file.name,
    detail,
  };
}
function Player({ value: v }: { value: Material }) {
  const notebookId = useContext(FigureContext);
  const [uri, set] = useState(""),
    [error, fail] = useState("");
  const Tag = v.kind === "video" ? "video" : "audio";
  const node = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    let active = true,
      url = "";
    set("");
    fail("");
    invoke<{ mime: string; data: string }>("read_media", {
      notebookId,
      assetId: v.detail,
    })
      .then(({ mime, data }) => {
        if (!active) return;
        const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
        url = URL.createObjectURL(new Blob([bytes], { type: mime }));
        set(url);
      })
      .catch((e) => fail(String(e)));
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [notebookId, v.detail]);
  useEffect(() => {
    if (node.current?.readyState) node.current.currentTime = v.start ?? 0;
  }, [v.start]);
  return (
    <>
      {uri && (
        <Tag
          ref={node}
          controls
          src={uri}
          preload="metadata"
          onLoadedMetadata={(e) => {
            e.currentTarget.currentTime = v.start ?? 0;
          }}
          onError={() =>
            fail("Este equipo no pudo reproducir el formato del archivo.")
          }
          onPlay={(e) => {
            const m = e.currentTarget;
            if (
              m.currentTime < (v.start ?? 0) ||
              (v.end && m.currentTime >= v.end)
            )
              m.currentTime = v.start ?? 0;
          }}
          onTimeUpdate={(e) => {
            const m = e.currentTarget;
            if (!m.paused && v.end && m.currentTime >= v.end) {
              m.pause();
              m.currentTime = v.start ?? 0;
            }
          }}
        />
      )}
      {error && <small role="alert">{error}</small>}
    </>
  );
}
export function grid(text: string) {
  return text.split("\n").map((s) => s.split("\t"));
}
export function Resource({
  value: v,
  raw = false,

  change,
}: {
  value: Material;
  raw?: boolean;

  change?: (value: Material) => void;
}) {
  const [copied, copy] = useState("");
  const update = (part: Partial<Material>) => change?.({ ...v, ...part });
  if (v.kind === "table") {
    const rows = grid(v.text);
    const edit = (next: string[][]) =>
      update({ text: next.map((row) => row.join("\t")).join("\n") });
    return (
      <div className="material-grid">
        {!change && v.detail && <strong>{v.detail}</strong>}
        <table>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((s, j) => {
                  const Cell = i ? "td" : "th";
                  return (
                    <Cell key={j}>
                      {change ? (
                        <input
                          aria-label={`Fila ${i + 1} columna ${j + 1}`}
                          value={s}
                          onChange={(e) => {
                            row[j] = e.target.value;
                            edit(rows);
                          }}
                        />
                      ) : (
                        s
                      )}
                    </Cell>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        {change && (
          <div className="grid-actions">
            <input
              aria-label="Título de tabla"
              placeholder="Título de tabla"
              value={v.detail}
              maxLength={160}
              onChange={(e) => update({ detail: e.target.value })}
            />
            <button onClick={() => edit([...rows, rows[0].map(() => "")])}>
              + Fila
            </button>
            <button onClick={() => edit(rows.map((row) => [...row, ""]))}>
              + Columna
            </button>
            <button
              disabled={rows.length < 2}
              onClick={() => edit(rows.slice(0, -1))}
            >
              − Fila
            </button>
            <button
              disabled={rows[0].length < 2}
              onClick={() => edit(rows.map((row) => row.slice(0, -1)))}
            >
              − Columna
            </button>
          </div>
        )}
      </div>
    );
  }
  if (v.kind === "link") {
    return (
      <div className="material-link">
        {change && (
          <>
            <input
              aria-label="Texto del enlace"
              value={v.text}
              placeholder="Nombre del enlace"
              onChange={(e) => update({ text: e.target.value })}
            />
            <input
              type="url"
              aria-label="Dirección del enlace"
              placeholder="https://…"
              value={v.detail}
              onChange={(e) => update({ detail: e.target.value })}
            />
          </>
        )}
        {safeURL(v.detail) ? (
          <a rel="noopener noreferrer" target="_blank" href={safeURL(v.detail)}>
            ↗ {v.text || v.detail}
          </a>
        ) : (
          <small>Usa una dirección http o https.</small>
        )}
      </div>
    );
  }
  if (v.kind === "audio" || v.kind === "video") {
    return (
      <figure className="material-player">
        <Player value={v} />
        {change ? (
          <div>
            <input
              aria-label="Título del medio"
              value={v.text}
              onChange={(e) => update({ text: e.target.value })}
            />
            {(["start", "end"] as const).map((key) => (
              <label key={key}>
                {key === "start" ? "Inicio" : "Fin"} (s){" "}
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder={key === "start" ? "0" : "Final"}
                  value={v[key] ?? ""}
                  onChange={(e) =>
                    update({
                      [key]: e.target.value
                        ? Math.max(0, Number(e.target.value))
                        : undefined,
                    })
                  }
                />
              </label>
            ))}
            {v.end !== undefined && v.end <= (v.start ?? 0) && (
              <span role="alert">El fin debe ser posterior al inicio.</span>
            )}
          </div>
        ) : (
          <figcaption>{v.text}</figcaption>
        )}
      </figure>
    );
  }
  if (!raw && v.kind !== "code") {
    const link = v.text.match(/^#(?:include\s+|image\(\s*)"([^"]+)"/);
    const command = v.text.match(/^\s*[#\\]([a-zA-Z][\w-]*)/m)?.[1];
    return (
      <span className="source-reference" title="Disponible en Fuente">
        <Icon name="code" size={15} />
        {link?.[1] ?? command ?? materialNames[v.kind]}
      </span>
    );
  }
  return (
    <div className="material-code">
      <div>
        {v.kind === "code" && change ? (
          <input
            aria-label="Lenguaje de código"
            placeholder="Lenguaje"
            maxLength={32}
            value={v.detail}
            onChange={(e) => update({ detail: e.target.value })}
          />
        ) : (
          <strong>{v.detail || materialNames[v.kind]}</strong>
        )}
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(v.text);
              copy("Copiado");
            } catch {
              copy("Selecciona el texto y usa Ctrl+C");
            }
            setTimeout(() => copy(""), 2000);
          }}
        >
          {copied || "Copiar"}
        </button>
      </div>
      {v.kind !== "code" && <small>Fuente conservada · Edición directa</small>}
      {change ? (
        <textarea
          rows={Math.min(18, Math.max(3, v.text.split("\n").length))}
          value={v.text}
          aria-label={materialNames[v.kind]}
          spellCheck={false}
          onChange={(e) => update({ text: e.target.value })}
        />
      ) : (
        <pre>
          {v.text
            .split(
              /(\b(?:return|int|double|char|class|if|else|def|while|struct|let|const|fn|for|void|import|from|public|float|using|bool|auto)\b|".*?"|\/\/[^\n]*)/g,
            )
            .map((x, i) => (i % 2 ? <b key={i}>{x}</b> : x))}
        </pre>
      )}
    </div>
  );
}
