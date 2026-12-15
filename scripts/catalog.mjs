import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, dirname, relative } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const hash = text => createHash('sha256').update(text.replaceAll('\r\n', '\n')).digest('hex');
const repoUrl = 'https://github.com/oleksandrvynohradovm-ui/krop-roof-flat-roof-guide';
const read = (root, path) => readFileSync(resolve(root, path), 'utf8');
const json = (root, path) => JSON.parse(read(root, path));
const files = (root, directory = '') => readdirSync(resolve(root, directory), { withFileTypes: true })
  .filter(entry => !['.git', 'node_modules'].includes(entry.name))
  .flatMap(entry => entry.isDirectory() ? files(root, `${directory}${entry.name}/`) : [`${directory}${entry.name}`]);

export function anchors(text) {
  const counts = new Map();
  return [...text.replace(/```[\s\S]*?```/g, '').matchAll(/^#{1,6} (.+)$/gm)].map(match => {
    const slug = match[1].toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-');
    const count = counts.get(slug) ?? 0;
    counts.set(slug, count + 1);
    return count ? `${slug}-${count}` : slug;
  });
}

export function build(root) {
  const documents = json(root, 'data/documents.json');
  const sources = json(root, 'data/sources.json');
  const paths = new Set();
  const identities = new Set();
  const sourceIds = new Set(sources.map(source => source.id));
  if (sourceIds.size !== sources.length) throw Error('Duplicate source ID');
  for (const source of sources) {
    if (!source.title || !/^https:\/\//.test(source.url) || !/^\d{4}-\d{2}-\d{2}$/.test(source.checked)) throw Error(`Invalid source ${source.id}`);
  }
  for (const document of documents) {
    const identity = `${document.id}:${document.language}`;
    if (identities.has(identity) || paths.has(document.path)) throw Error(`Duplicate document ${identity}`);
    identities.add(identity);
    paths.add(document.path);
    if (!['en', 'uk', 'ru'].includes(document.language) || !['method', 'guide', 'case', 'reference', 'decision', 'workflow'].includes(document.kind)) throw Error(`Invalid type ${identity}`);
    if (!['draft', 'source-reported'].includes(document.status)) throw Error(`Unsupported approval status ${identity}`);
    if (!document.summary || !document.cluster || !document.author || !document.version || !Array.isArray(document.examples)) throw Error(`Missing metadata ${identity}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(document.updated) || new Date(document.updated).toISOString().slice(0, 10) !== document.updated) throw Error(`Invalid date ${identity}`);
    if (!existsSync(resolve(root, document.path))) throw Error(`Missing document ${document.path}`);
    if (document.sources.some(id => !sourceIds.has(id))) throw Error(`Unknown source ${identity}`);
    if (document.language !== 'en') {
      const parent = documents.find(item => item.id === document.id && item.language === 'en');
      if (!parent || document.sourceHash !== hash(read(root, parent.path))) throw Error(`Stale translation ${identity}`);
      if (parent.version !== document.version || JSON.stringify(parent.examples) !== JSON.stringify(document.examples)) throw Error(`Translation parity ${identity}`);
    }
  }
  for (const document of documents) {
    for (const language of ['en', 'uk', 'ru']) {
      if (!identities.has(`${document.id}:${language}`)) throw Error(`Missing language edition ${document.id}:${language}`);
    }
  }
  for (const path of files(root).filter(path => /^(methods|guides|cases|references|decisions|workflows)\/(en|uk|ru)\/[^/]+\.md$/.test(path) && !path.endsWith('/README.md'))) {
    if (!paths.has(path)) throw Error(`Uncatalogued document ${path}`);
  }
  for (const path of files(root).filter(path => path.endsWith('.md'))) {
    const text = read(root, path).replace(/```[\s\S]*?```/g, '');
    if ([...text.matchAll(/^# /gm)].length !== 1) throw Error(`Expected one title ${path}`);
    for (const match of text.matchAll(/\]\(([^\s)]+)\)/g)) {
      const link = match[1];
      if (/^(https?:|mailto:)/.test(link)) continue;
      const [target, fragment] = decodeURIComponent(link).split('#');
      const absolute = target ? resolve(root, dirname(path), target) : resolve(root, path);
      if (relative(root, absolute).startsWith('..') || !existsSync(absolute)) throw Error(`Broken link ${path}: ${link}`);
      if (fragment && absolute.endsWith('.md') && !anchors(readFileSync(absolute, 'utf8')).includes(fragment)) throw Error(`Broken anchor ${path}: ${link}`);
    }
  }
  return documents.map(document => {
    const text = read(root, document.path);
    const title = text.match(/^# (.+)$/m)?.[1];
    const alternatives = Object.fromEntries(documents.filter(other => other.id === document.id).map(other => [other.language, `${repoUrl}/blob/main/${other.path}`]));
    const related = [...new Set([...text.matchAll(/\]\(([^\s)]+)\)/g)].flatMap(match => {
      if (/^https?:/.test(match[1])) return [];
      const target = resolve(root, dirname(document.path), match[1].split('#')[0]);
      const other = documents.find(item => resolve(root, item.path) === target);
      return other && other.id !== document.id ? [other.id] : [];
    }))];
    return { ...document, title, sha256: hash(text), url: `${repoUrl}/blob/main/${document.path}`, rawUrl: `${repoUrl.replace('github.com', 'raw.githubusercontent.com')}/main/${document.path}`, alternatives, related };
  }).sort((a, b) => a.path.localeCompare(b.path, 'en'));
}

export function outputs(root) {
  const entries = build(root);
  const contracts = existsSync(resolve(root, 'data/method-contracts.json')) ? json(root, 'data/method-contracts.json') : [];
  const catalog = JSON.stringify({ schemaVersion: 2, repository: repoUrl, sources: json(root, 'data/sources.json'), methodContracts: contracts, documents: entries }, null, 2) + '\n';
  const index = '# Document catalogue\n\nGenerated from [document metadata](data/documents.json). Language code uk means Ukrainian. Draft status indicates technical approval is pending.\n\n| Document | Language | Cluster | Status |\n| --- | --- | --- | --- |\n' + entries.map(item => `| [${item.title}](${item.path}) | ${item.language} | ${item.cluster} | ${item.status} |`).join('\n') + '\n';
  return { 'catalog.json': catalog, 'CATALOG.md': index };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  try {
    for (const [path, text] of Object.entries(outputs(root))) {
      if (process.argv.includes('--write')) writeFileSync(resolve(root, path), text);
      else if (!existsSync(resolve(root, path)) || read(root, path) !== text) throw Error(`${path} is stale. Run node scripts/catalog.mjs --write`);
    }
    console.log('Document metadata, translations, local links and catalogue passed.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
