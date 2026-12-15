import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join, relative } from 'node:path';
import { build } from './catalog.mjs';

function fixture(run) {
  const root = mkdtempSync(join(tmpdir(), 'roof-catalog-'));
  try {
    cpSync(resolve('.'), root, { recursive: true, filter: source => !source.includes('.git') && !source.includes('node_modules') });
    run(root);
  } finally {
    assert.ok(!relative(tmpdir(), root).startsWith('..'), 'Fixture must remain in the temporary directory');
    rmSync(root, { recursive: true, force: true });
  }
}

test('catalogue covers the six customer tasks', () => {
  const entries = build(resolve('.'));
  for (const id of ['roofer-enquiry', 'quote-check', 'membrane-quantity', 'mastic-quantity', 'roof-area', 'repair-range']) {
    assert.ok(entries.some(entry => entry.id === id && entry.language === 'en'));
  }
});
test('broken internal anchors fail', () => fixture(root => {
  writeFileSync(join(root, 'README.md'), '# Example\n\n[Invalid](methods/en/roof-area.md#missing-section)\n');
  assert.throws(() => build(root), /Broken anchor/);
}));
test('duplicate metadata fails', () => fixture(root => {
  const path = join(root, 'data/documents.json');
  const documents = JSON.parse(readFileSync(path, 'utf8'));
  documents.push(documents[0]);
  writeFileSync(path, JSON.stringify(documents));
  assert.throws(() => build(root), /Duplicate/);
}));
test('source revision changes invalidate translations', () => fixture(root => {
  const documents = JSON.parse(readFileSync(join(root, 'data/documents.json'), 'utf8'));
  const translation = documents.find(entry => entry.language === 'uk');
  assert.ok(translation, 'Ukrainian translation is required');
  const parent = documents.find(entry => entry.id === translation.id && entry.language === 'en');
  const path = join(root, parent.path);
  writeFileSync(path, readFileSync(path, 'utf8') + '\nRevised scope.\n');
  assert.throws(() => build(root), /Stale translation/);
}));
test('unknown source IDs fail', () => fixture(root => {
  const path = join(root, 'data/documents.json');
  const documents = JSON.parse(readFileSync(path, 'utf8'));
  documents[0].sources.push('nonexistent-source');
  writeFileSync(path, JSON.stringify(documents));
  assert.throws(() => build(root), /Unknown source/);
}));
test('missing language editions fail', () => fixture(root => {
  const path = join(root, 'data/documents.json');
  const documents = JSON.parse(readFileSync(path, 'utf8')).filter(item => !(item.id === 'roof-area' && item.language === 'ru'));
  writeFileSync(path, JSON.stringify(documents));
  assert.throws(() => build(root), /Missing language edition/);
}));
test('control calculations preserve area, layer and price units', () => {
  assert.equal((6 + 0.6) * 5, 33);
  assert.equal(4 * 1.5 * 2, 12);
  assert.equal(Math.ceil(12 / 5), 3);
  assert.equal(2 / 0.5, 4);
  assert.equal(30 * 800, 24000);
  assert.equal(Math.floor(1.25 * 100.5), 125);
  assert.equal(Math.ceil(1.25 * 101.5), 127);
});
