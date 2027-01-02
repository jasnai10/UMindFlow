import { invoke } from "@tauri-apps/api/core";
import type { B00Contracts, ErrorResponse } from "./contracts.generated";

type Operation = keyof B00Contracts;
export type Data<K extends Operation> = Extract<
  B00Contracts[K]["response"],
  { status: "success" }
>["data"];
export const key = () => crypto.randomUUID();

export class ExchangeError extends Error {
  constructor(readonly detail: ErrorResponse["error"]) {
    super(describe(detail));
  }
}

export async function call<K extends Operation>(
  operation: K,
  payload: B00Contracts[K]["request"]["payload"],
): Promise<Data<K>> {
  const response = await invoke<B00Contracts[K]["response"]>("exchange", {
    operation,
    request: { contractVersion: 1, payload },
  });
  if (response.status === "error") throw new ExchangeError(response.error);
  return response.data as Data<K>;
}

function describe(error: ErrorResponse["error"]) {
  return (
    error.message + " · " + error.code + " / " + (error.details?.stage ?? "IPC")
  );
}

// Comprobación explícita del rechazo de una versión desconocida, sin escritura.
export async function checkVersion() {
  const result = await invoke<B00Contracts["open_workspace"]["response"]>(
    "exchange",
    {
      operation: "open_workspace",
      request: {
        contractVersion: 2,
        payload: { workspaceId: "b00", requestId: key() },
      },
    },
  );
  if (result.status !== "error" || result.error.code !== "INCOMPATIBLE_SCHEMA")
    throw new Error("El núcleo no rechazó la versión desconocida.");
  return "Versión 2 rechazada · " + result.error.code;
}
