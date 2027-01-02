import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import Ajv from "ajv";

const read = async (relative) =>
  JSON.parse(await readFile(new URL(relative, import.meta.url), "utf8"));
const schema = await read("../../../contracts/schemas/b00.schema.json");
const fixtures = await read("../../../contracts/fixtures/b00.json");
const ajv = new Ajv({ strict: true });
ajv.addSchema(schema);
for (const [index, fixture] of fixtures.entries()) {
  test(`${index + 1}: ${fixture.operation} ${fixture.direction}`, () => {
    const reference =
      schema.properties[fixture.operation].properties[fixture.direction].$ref;
    const validate = ajv.compile({ $ref: schema.$id + reference });
    assert.equal(
      validate(fixture.value),
      fixture.valid,
      JSON.stringify(validate.errors),
    );
  });
}
