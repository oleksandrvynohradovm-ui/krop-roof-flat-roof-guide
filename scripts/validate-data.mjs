import Ajv2020 from 'ajv/dist/2020.js';
import { readFileSync } from 'node:fs';

export function validateJson(schema, value) {
  const ajv = new Ajv2020({ allErrors: true });
  const validate = ajv.compile(schema);
  if (!validate(value)) throw Error(ajv.errorsText(validate.errors));
}
export function validateFieldRecords(data) {
  const ids = new Set();
  for (const records of Object.values(data)) {
    for (const record of records) {
      if (ids.has(record.id)) throw Error('Duplicate field record ID');
      ids.add(record.id);
      if (new Date(record.date).toISOString().slice(0, 10) !== record.date) throw Error('Invalid observation date');
    }
  }
}
export const loadJson = path => JSON.parse(readFileSync(path, 'utf8'));
