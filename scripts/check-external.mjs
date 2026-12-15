import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { devNull } from 'node:os';

const sources = JSON.parse(readFileSync('data/sources.json', 'utf8'));
const urls = new Set(sources.map(source => source.url));
function markdownFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).filter(entry => !['.git', 'node_modules'].includes(entry.name)).flatMap(entry => {
    const path = `${directory}/${entry.name}`;
    return entry.isDirectory() ? markdownFiles(path) : path.endsWith('.md') ? [path] : [];
  });
}
for (const path of markdownFiles('.')) {
  const text = readFileSync(path, 'utf8');
  for (const match of text.matchAll(/\]\((https?:\/\/[^\s)]+)\)/g)) urls.add(match[1].split('#')[0]);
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
    } catch (error) {
      result = { url, ok: false, error: error.message, cause: error.cause?.code };
      // The OS trust store can differ from Node's bundled certificate authorities.
      if (error.cause?.code === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE') {
        try {
          const status = Number(execFileSync('curl', ['--head', '--location', '--silent', '--show-error', '--max-time', '15', '--output', devNull, '--write-out', '%{http_code}', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
          result = { url, status, ok: status >= 200 && status < 300, verification: 'curl HEAD using OS TLS verification', nodeError: error.cause.code };
        } catch (fallbackError) { result.fallbackError = fallbackError.message; }
      }
    }
  }
  results.push(result);
}
writeFileSync('external-links-report.json', JSON.stringify({ checked: new Date().toISOString(), results }, null, 2) + '\n');
console.log(`${results.filter(item => item.ok).length}/${results.length} URLs returned successful HTTP responses. Review the report for restrictions or source changes.`);
if (results.some(item => !item.ok)) process.exitCode = 1;
