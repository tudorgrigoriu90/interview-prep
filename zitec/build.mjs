// Builds simulator/index.html from simulari.md.
// Usage (from this folder): npm install && node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { marked } from 'marked';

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

// Beginner explanations, one "## ID. title" section per question
const exp = readFileSync(new URL('./explicatii.md', import.meta.url), 'utf8');
const expParts = exp.split(/^## (?=[A-Z]\d+\. )/m);
const expIntro = expParts.shift().replace(/^# .*\n/, '').replace(/^\s*\n?.*·.*\n/, '');
const explain = Object.fromEntries(expParts.map(p => {
  const id = p.match(/^([A-Z]\d+)\./)[1];
  return [id, marked.parse(p.split('\n').slice(1).join('\n').trim())];
}));
for (const r of rounds) for (const q of r.qs) {
  if (!explain[q.id]) throw new Error('No explanation for ' + q.id);
  q.explain = explain[q.id];
}

const data = { intro: marked.parse(preamble), learnIntro: marked.parse(expIntro), rounds };
const json = JSON.stringify(data).replace(/</g, '\\u003c');
mkdirSync(new URL('./simulator/', import.meta.url), { recursive: true });
writeFileSync(new URL('./simulator/index.html', import.meta.url), template.replace('/*DATA*/null', json));
console.log(rounds.map(r => `${r.name}: ${r.qs.length}`).join('\n'));
