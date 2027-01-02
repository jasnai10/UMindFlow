import { readFile, writeFile } from "node:fs/promises";
import { compile } from "json-schema-to-typescript";
import { format } from "prettier";

const schema = JSON.parse(
  await readFile(
    new URL("../../../contracts/schemas/b00.schema.json", import.meta.url),
    "utf8",
  ),
);
const destination = new URL("../src/contracts.generated.ts", import.meta.url);
const generated = await compile(schema, "B00Contracts", {
  bannerComment: "/* Generado desde contracts/schemas/b00.schema.json. */",
});
const content = await format(generated, { parser: "typescript" });
if (process.argv.includes("--check")) {
  if ((await readFile(destination, "utf8")) !== content) {
    throw new Error("Tipos de contrato desactualizados");
  }
} else {
  await writeFile(destination, content);
}
