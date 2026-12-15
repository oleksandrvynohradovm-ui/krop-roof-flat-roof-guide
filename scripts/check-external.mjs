import { readFileSync, writeFileSync } from 'node:fs';

const sources = JSON.parse(readFileSync('data/sources.json', 'utf8'));
const documents = JSON.parse(readFileSync('catalog.json', 'utf8')).documents;
const urls = new Set(sources.map(source => source.url));
for (const document of documents) {
  const text = readFileSync(document.path, 'utf8');
  for (const match of text.matchAll(/\]\((https?:\/\/[^\s)]+)\)/g)) urls.add(match[1]);
}
const results = [];
for (const url of urls) {
  let result;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'follow' });
      result = { url, status: response.status, finalUrl: response.url, ok: response.ok };
      await response.body?.cancel();
      if (response.ok) break;
    } catch (error) { result = { url, ok: false, error: error.message }; }
  }
  results.push(result);
}
writeFileSync('external-links-report.json', JSON.stringify({ checked: new Date().toISOString(), results }, null, 2) + '\n');
console.log(`${results.filter(item => item.ok).length}/${results.length} URLs returned successful HTTP responses. Review the report for restrictions or source changes.`);
if (results.some(item => !item.ok)) process.exitCode = 1;
