import Ajv2020 from 'ajv/dist/2020.js';
import { readFileSync } from 'node:fs';

export function validateJson(schema, value) {
  const ajv = new Ajv2020({ allErrors: true });
  const validate = ajv.compile(schema);
  if (!validate(value)) throw Error(ajv.errorsText(validate.errors));
}
export const loadJson = path => JSON.parse(readFileSync(path, 'utf8'));
