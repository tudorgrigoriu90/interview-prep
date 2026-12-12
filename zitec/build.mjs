// Builds simulator/index.html from simulari.md (questions), ghid/*.md (study guide) and diagrams.mjs.
// Usage (from this folder): npm install && node build.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { marked } from 'marked';
import diagrams from './diagrams.mjs';

const md = readFileSync(new URL('./simulari.md', import.meta.url), 'utf8');
const template = readFileSync(new URL('./template.html', import.meta.url), 'utf8');

const parts = md.split(/^# Runda: /m);
const preamble = parts.shift()
  .replace(/^# .*\n/, '')            // document title
  .replace(/^\s*\n?.*·.*\n/, '');     // date · author line

const sectionKeys = {
  'Ce urmărește': 'aim',
  'Puncte cheie': 'points',
  'Răspuns model': 'model',
  'Follow-up': 'follow',
  'Capcană': 'trap',
  'Cod': 'code',
};

const rounds = parts.map(block => {
  const [nameLine, ...rest] = block.split('\n');
  const qs = rest.join('\n').split(/^## /m).slice(1).map(q => {
    const [titleLine, ...body] = q.split('\n');
    const m = titleLine.match(/^([A-Z]\d+)\.\s+(.*)$/);
    if (!m) throw new Error('Bad question heading: ' + titleLine);
    const text = body.join('\n');
    const time = Number((text.match(/^Timp:\s*([\d.]+)\s*min/m) || [])[1] || 2);
    const out = { id: m[1], title: marked.parseInline(m[2]), time };
    for (const sec of text.split(/^### /m).slice(1)) {
      const [head, ...lines] = sec.split('\n');
      const key = sectionKeys[head.trim()];
      if (!key) throw new Error(`Unknown section "${head}" in ${m[1]}`);
      const content = lines.join('\n').trim();
      out[key] = key === 'points'
        ? content.split('\n').filter(l => l.startsWith('- ')).map(l => marked.parseInline(l.slice(2)))
        : marked.parse(content);
    }
    if (out.code) { out.model = (out.model || '') + out.code; delete out.code; }
    if (!out.points?.length) throw new Error('No key points in ' + m[1]);
    return out;
  });
  return { name: nameLine.trim(), qs };
});

// Senior study guide: ghid/*.md, one "## ID. title" section per question
const guideDir = new URL('./ghid/', import.meta.url);
const guideMd = readdirSync(guideDir).filter(f => f.endsWith('.md')).sort()
  .map(f => readFileSync(new URL(f, guideDir), 'utf8').trim()).join('\n\n');
const gParts = guideMd.split(/^## (?=[A-Z]\d+\. )/m);
const guideIntro = gParts.shift().replace(/^# .*\n/, '').replace(/^\s*\n?.*·.*\n/, '');
const guideKeys = {
  'Ce se așteaptă de la un senior': 'expect',
  'Fundamente': 'core',
  'Semnale de senior': 'signals',
  'Greșeli frecvente': 'mistakes',
  'Resurse': 'res',
};
const guide = {};
for (const p of gParts) {
  const id = p.match(/^([A-Z]\d+)\./)[1];
  const g = {};
  for (const sec of p.split(/^### /m).slice(1)) {
    const [head, ...lines] = sec.split('\n');
    const key = guideKeys[head.trim()];
    if (!key) throw new Error(`Unknown guide section "${head}" in ${id}`);
    g[key] = marked.parse(lines.join('\n').trim())
      .replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http');
  }
  for (const k of ['expect', 'core', 'signals', 'mistakes']) if (!g[k]) throw new Error(`Guide ${id} lacks ${k}`);
  guide[id] = g;
}
const ids = new Set(rounds.flatMap(r => r.qs.map(q => q.id)));
for (const d of diagrams) if (!ids.has(d.q)) throw new Error(`Diagram ${d.id} points to unknown question ${d.q}`);
for (const r of rounds) for (const q of r.qs) {
  if (!guide[q.id]) throw new Error('No guide section for ' + q.id);
  q.guide = guide[q.id];
  q.figs = diagrams.flatMap((d, i) => d.q === q.id ? [i] : []);
}

const data = { intro: marked.parse(preamble), learnIntro: marked.parse(guideIntro), rounds,
  diagrams: diagrams.map(({ id, q, title, caption, svg }) => ({ id, q, title, caption, svg })) };
const json = JSON.stringify(data).replace(/</g, '\\u003c');
mkdirSync(new URL('./simulator/', import.meta.url), { recursive: true });
writeFileSync(new URL('./simulator/index.html', import.meta.url), template.replace('/*DATA*/null', json));
console.log(rounds.map(r => `${r.name}: ${r.qs.length}`).join('\n') + `\nDiagrame: ${diagrams.length}`);
