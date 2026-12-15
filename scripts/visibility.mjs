import { writeFileSync } from 'node:fs';

const target = 'oleksandrvynohradovm-ui/krop-roof-flat-roof-guide';
const queries = [
  `repo:${target}`,
  'flat-roof in:topics user:oleksandrvynohradovm-ui',
  'roofing mastic in:readme',
  'euroruberoid in:readme',
];
const results = [];
for (const query of queries) {
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'krop-roof-visibility-check' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const response = await fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&per_page=100`, { headers, signal: AbortSignal.timeout(15000) });
    if (!response.ok) { results.push({ query, status: response.status, measured: false }); continue; }
    const body = await response.json();
    const position = body.items.findIndex(item => item.full_name === target);
    results.push({ query, status: response.status, measured: true, incomplete: body.incomplete_results, total: body.total_count, targetPositionOnPage: position < 0 ? null : position + 1, firstResults: body.items.slice(0, 5).map(item => item.html_url) });
  } catch (error) { results.push({ query, measured: false, error: error.message }); }
}
writeFileSync('visibility-report.json', JSON.stringify({ checked: new Date().toISOString(), target, provider: 'GitHub repository search API', results }, null, 2) + '\n');
console.log('GitHub visibility observations saved. External search products require separate observations.');
