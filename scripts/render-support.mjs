import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { hash } from './catalog.mjs';

const load = path => JSON.parse(readFileSync(path, 'utf8'));
const methods = load('data/support-content.json');
const workflows = load('data/workflows.json');
const sources = load('data/sources.json');
const previousDocuments = load('data/documents.json');
const documents = previousDocuments.filter(item => !methods.some(method => method.id === item.id) && !workflows.some(flow => flow.id === item.id));
const originalTexts = new Map(previousDocuments.map(item => [item.path, existsSync(item.path) ? readFileSync(item.path, 'utf8').replaceAll('\r\n','\n') : null]));
const planned = new Map();
const languages = ['en', 'uk', 'ru'];
const labels = {
  en: ['Purpose and user intent', 'Required and optional inputs', 'Decision procedure', 'Examples and edge cases', 'Output, uncertainty and escalation', 'Sources and related methods', 'Draft; technical and translation approval pending.'],
  uk: ['Мета й запити користувача', 'Обов’язкові й додаткові дані', 'Порядок рішення', 'Приклади й граничні випадки', 'Результат, невизначеність і звернення до фахівця', 'Джерела й пов’язані методики', 'Чернетка; технічне й перекладацьке затвердження очікується.'],
  ru: ['Цель и запросы пользователя', 'Обязательные и дополнительные данные', 'Порядок решения', 'Примеры и граничные случаи', 'Результат, неопределённость и обращение к специалисту', 'Источники и связанные методики', 'Черновик; техническое и переводческое утверждение ожидается.'],
};
const pathFor = (id, lang) => {
  const method = methods.find(item => item.id === id);
  if (method) return `${method.kind === 'decision' ? 'decisions' : 'methods'}/${lang}/${id}.md`;
  const existing = documents.find(item => item.id === id && item.language === lang);
  if (!existing) throw Error(`Unknown related method ${id}`);
  return existing.path;
};
function write(path, text) { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text); }
for (const item of [...methods, ...workflows]) {
  for (const [index, language] of languages.entries()) {
    const workflow = workflows.includes(item);
    const kind = workflow ? 'workflow' : item.kind;
    const version = item.version ?? '0.1';
    const path = workflow ? `workflows/${language}/${item.id}.md` : pathFor(item.id, language);
    const l = labels[language];
    const heading = (title, text) => `\n## ${title}\n\n${text}\n`;
    const links = (ids) => ids.map(id => `[${id}](../../${pathFor(id, language)})`).join(' · ');
    let body = `# ${item.titles[index]}\n\n${l[6]} ID ${item.id} · v${version} · 2026-12-15\n`;
    if (workflow) {
      body += heading(l[0], item.titles[index]);
      body += heading(l[2], item.steps.map((id, step) => `${step + 1}. [${id}](../../${pathFor(id, language)})`).join('\n'));
      body += heading(l[1], item.gate[index]);
      body += heading(l[4], item.result[index]);
    } else {
      body += heading(l[0], item.purpose[index]);
      body += heading(l[1], item.inputs[index]);
      body += heading(l[2], item.steps[index].map((step, n) => `${n + 1}. ${step}`).join('\n'));
      body += heading(l[3], item.examples[index]);
      body += heading(l[4], item.outputs[index]);
      body += heading(l[5], item.sources.map(id => {
        const source = sources.find(source => source.id === id);
        if (!source) throw Error(`Unknown source ${id}`);
        return `[${id}: ${source.edition ?? source.checked}](${source.url})`;
      }).join(' · ') + '\n\n' + links(item.related));
    }
    body += '\n[EN](../en/' + item.id + '.md) · [UK](../uk/' + item.id + '.md) · [RU](../ru/' + item.id + '.md)\n';
    const englishPath = path.replace(`/${language}/`, '/en/');
    const previous = previousDocuments.find(document => document.id === item.id && document.language === 'en');
    if (language === 'en' && originalTexts.get(path) && originalTexts.get(path) !== body && previous?.version === version) {
      throw Error(`Increase version before changing source content: ${item.id}`);
    }
    if (language !== 'en' && originalTexts.get(englishPath) && originalTexts.get(englishPath) !== planned.get(englishPath) && originalTexts.get(path) === body) {
      throw Error(`Review translated content before rendering changed source: ${path}`);
    }
    planned.set(path, body);
    documents.push({ id: item.id, path, kind, language, cluster: workflow ? 'customer-workflow' : item.cluster, version, updated: '2026-12-15', author: 'AI-assisted editorial synthesis of cited sources', reviewer: null, status: 'draft', translationStatus: language === 'en' ? 'source-edition' : 'editorial-draft', summary: item.purpose?.[index] ?? item.result[index], sources: item.sources ?? [], examples: [] });
  }
}
for (const document of documents.filter(item => item.language !== 'en' && [...methods, ...workflows].some(source => source.id === item.id))) {
  const parent = documents.find(item => item.id === document.id && item.language === 'en');
  document.sourceHash = hash(planned.get(parent.path));
}
planned.set('data/documents.json', JSON.stringify(documents, null, 2) + '\n');
for (const [path, text] of planned) {
  if (process.argv.includes('--check')) {
    if (!existsSync(path) || readFileSync(path, 'utf8').replaceAll('\r\n','\n') !== text) throw Error(`Stale generated support content ${path}`);
  } else write(path, text);
}
console.log(`Rendered ${methods.length} decision-support methods and ${workflows.length} workflows in three languages.`);
