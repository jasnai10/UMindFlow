import { invoke } from "@tauri-apps/api/core";
import { createContext, useContext, useEffect, useState } from "react";
export const FigureContext = createContext("");
export async function putFigure(notebookId: string, file: File) {
  if (
    !["image/png", "image/webp", "image/jpeg"].includes(file.type) ||
    file.size > 16 * 1024 * 1024
  )
    throw Error("Elige una imagen PNG, JPEG o WebP de hasta 16 MiB.");
  const image = new Image();
  const url = URL.createObjectURL(file);
  try {
    image.src = url;
    try {
      await image.decode();
    } catch {
      throw Error("La imagen no se pudo leer. Comprueba su formato.");
    }
    const canvas = document.createElement("canvas");
    const scale = Math.min(
      1,
      2000 / Math.max(image.naturalWidth, image.naturalHeight),
    );
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw Error("No se pudo preparar la figura.");
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL("image/png").split(",")[1];
    if (!data || data.length > 11184812)
      throw Error(
        "Reduce la resolución. La copia PNG debe pesar como máximo 8 MiB.",
      );
    return await invoke<string>("put_figure", { notebookId, data });
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function Figure({
  assetId,
  caption,
}: {
  assetId: string;
  caption: string;
}) {
  const notebookId = useContext(FigureContext);
  const [uri, set] = useState<string>();
  const [error, fail] = useState("");
  useEffect(() => {
    let active = true;
    set(undefined);
    fail("");
    void invoke<string>("read_figure", { notebookId, assetId })
      .then((data) => {
        if (active) set("data:image/png;base64," + data);
      })
      .catch((e) => {
        if (active) fail(String(e));
      });
    return () => {
      active = false;
    };
  }, [notebookId, assetId]);
  return (
    <figure className="figure">
      {error ? (
        <p role="alert">{error}</p>
      ) : uri ? (
        <img alt={caption || "Figura del cuaderno"} src={uri} />
      ) : (
        "Leyendo figura…"
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
