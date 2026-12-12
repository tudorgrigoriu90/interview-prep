// Hand-built inline SVG diagrams for the study guide. Each entry: { q, title, caption, svg }.
// Colours come from the page's CSS variables, so the diagrams follow light and dark themes.

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const C = { ink: 'currentColor', acc: 'var(--teal)', warn: 'var(--warn)', soft: 'var(--soft)', bg: 'var(--bg)' };
let P = 'd';

function T(x, y, s, o = {}) {
  const lines = String(s).split('\n');
  const lh = o.lh || 15;
  const y0 = o.top ? y : y - (lines.length - 1) * lh / 2;
  const halo = o.halo ? ` stroke="${C.bg}" stroke-width="4" paint-order="stroke" stroke-linejoin="round"` : '';
  return `<text x="${x}" y="${y0}" font-size="${o.size || 12}" text-anchor="${o.a || 'middle'}" dominant-baseline="middle" fill="${o.c || C.ink}"${o.b ? ' font-weight="600"' : ''}${halo}>${lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join('')}</text>`;
}
function B(x, y, w, h, label, o = {}) {
  const k = o.k;
  const fill = k === 'acc' ? C.acc : o.fill || C.soft;
  const stroke = k === 'acc' ? C.acc : k === 'warn' ? C.warn : C.ink;
  const op = k ? 1 : 0.45;
  const tc = k === 'acc' ? C.bg : k === 'warn' ? C.warn : C.ink;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 6}" fill="${fill}" stroke="${stroke}" stroke-opacity="${op}" stroke-width="${k ? 1.6 : 1}"${o.dash ? ' stroke-dasharray="5 4"' : ''}/>` +
    (label ? T(x + w / 2, y + h / 2, label, { b: o.b ?? true, c: tc, size: o.size, lh: o.lh }) : '');
}
function A(pts, o = {}) {
  const k = o.k || '';
  const col = k === 'acc' ? C.acc : k === 'warn' ? C.warn : C.ink;
  const m = `${P}-m${k}`;
  let s = `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${k ? 1.6 : 1.2}"${o.dash ? ' stroke-dasharray="5 4"' : ''}${o.noHead ? '' : ` marker-end="url(#${m})"`}${o.both ? ` marker-start="url(#${m})"` : ''}/>`;
  if (o.l) {
    const i = o.seg || 0;
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const lx = o.lx ?? (x1 + x2) / 2, ly = o.ly ?? (y1 + y2) / 2 + (o.dy ?? -9);
    s += T(lx, ly, o.l, { c: k ? col : C.ink, halo: true, size: o.size || 11, a: o.a });
  }
  return s;
}
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || C.ink}" stroke-opacity="${o.op ?? 0.45}" stroke-width="${o.w || 1}"${o.dash ? ' stroke-dasharray="4 4"' : ''}/>`;
const Ci = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill || C.soft}" stroke="${o.c || C.ink}" stroke-opacity="${o.op ?? 0.55}"/>` + (o.t ? T(x, y, o.t, { b: true, size: o.size || 12, c: o.tc }) : '');

function svg(w, h, label, body) {
  const mk = (k, col) => `<marker id="${P}-m${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs>${mk('', 'currentColor')}${mk('acc', C.acc)}${mk('warn', C.warn)}</defs>${body}</svg>`;
}

// Sequence diagram: actors across, messages down.
function seq(actors, msgs, o = {}) {
  const w = o.w || 720, m = o.m || 66, step = o.step || 30;
  const x = i => m + i * (w - 2 * m) / (actors.length - 1);
  const idx = Object.fromEntries(actors.map((a, i) => [a.split('\n')[0], i]));
  let y = 74, rows = '';
  for (const g of msgs) {
    if (g.phase) {
      rows += L(8, y - 4, w - 8, y - 4, { dash: true, op: 0.35 }) + T(12, y + 8, g.phase, { a: 'start', b: true, c: C.acc, size: 11 });
      y += step + 6;
      continue;
    }
    if (g.note) {
      rows += T(w / 2, y, g.note, { c: g.k === 'warn' ? C.warn : C.acc, b: true, size: 11, halo: true });
      y += step - 6;
      continue;
    }
    const a = x(idx[g.f]), b = x(idx[g.t]);
    if (a === b) {
      const s = a > w / 2 ? -1 : 1;
      rows += A([[a, y - 6], [a + s * 34, y - 6], [a + s * 34, y + 6], [a + s * 4, y + 6]], { k: g.k, dash: g.dash });
      rows += T(a + s * 40, y, g.l, { a: s > 0 ? 'start' : 'end', size: 11, halo: true, c: g.k === 'warn' ? C.warn : g.k === 'acc' ? C.acc : C.ink });
    } else {
      const dir = b > a ? 1 : -1;
      rows += A([[a + dir * 2, y], [b - dir * 3, y]], { k: g.k, dash: g.dash, l: g.l, dy: -8 });
    }
    y += step;
  }
  const h = y + 6;
  const heads = actors.map((a, i) => L(x(i), 46, x(i), h - 4, { dash: true, op: 0.35 }) + B(x(i) - 56, 8, 112, 38, a, { size: 11.5, lh: 13 })).join('');
  return { h, body: heads + rows };
}

const D = [];
function def(id, q, title, caption, build) {
  P = id;
  const { w, h, body } = build();
  D.push({ id, q, title, caption, svg: svg(w, h, `${title}. ${caption}`, body) });
}

// ---------- Prezentare
def('pitch', 'R1', 'Structura prezentării de 90 de secunde', 'Cinci blocuri, fiecare cu o dovadă. Proiectul cheie primește cel mai mult timp, pentru că din el vin întrebările următoare.', () => {
  const parts = [['Cine ești\nacum', '10 s', 80], ['Domenii\nreglementate', '15 s', 120], ['Proiect cheie: problemă grea + soluție', '35 s', 280], ['Lead, concret\n+ rezultat', '20 s', 160], ['De ce\nrolul', '10 s', 80]];
  let x = 0, b = '';
  parts.forEach(([t, s, w], i) => {
    b += B(x, 40, w - 4, 56, t, { k: i === 2 ? 'acc' : undefined, size: 11.5 }) + T(x + (w - 4) / 2, 112, s, { c: C.acc, b: true });
    x += w;
  });
  b += T(360, 18, 'Seniorie + lead + fintech, fiecare cu o dovadă verificabilă', { b: true, size: 13 });
  b += A([[338, 124], [338, 150]], { k: 'acc', dash: true }) + T(338, 168, 'cârlige: saga, idempotency, contract testing → întrebările următoare', { size: 11.5, c: C.acc });
  return { w: 720, h: 190, body: b };
});

def('motivation', 'R2', 'Motivația: unde se suprapun interesele', 'Răspunsul bun stă la intersecție: ce ai demonstrat deja ca lead și ce face concret Zitec pentru clienții fintech.', () => {
  let b = Ci(290, 140, 120, { op: 0.6, fill: 'none' }) + Ci(430, 140, 120, { op: 0.6, fill: 'none' });
  b += T(235, 14, 'Ce ai dovedit', { b: true }) + T(232, 140, 'standarde\nde echipă\nincidente\neliminate\nmentorat', { size: 11 });
  b += T(485, 14, 'Ce face Zitec', { b: true }) + T(488, 140, 'nearshoring UE\nplăți, BNPL,\ncore banking\nlivrare\nend-to-end', { size: 11 });
  b += T(360, 140, 'lead tehnic\npe fintech,\nfață de\nclient', { b: true, c: C.acc, size: 11.5 });
  return { w: 720, h: 268, body: b };
});

// ---------- Java
def('hashmap', 'J1', 'Cum găsește HashMap o cheie', 'hashCode() alege bucket-ul, equals() alege intrarea. Peste 8 noduri într-un bucket (și tabel ≥ 64), lista devine arbore roșu-negru.', () => {
  const flow = [['key', 20, 80], ['hashCode()', 130, 110], ['h ^ (h >>> 16)', 270, 130], ['index = h & (n − 1)', 430, 160], ['bucket 2', 620, 90]];
  let b = '';
  flow.forEach(([t, x, w], i) => {
    b += B(x, 14, w, 36, t, { k: i === 4 ? 'acc' : undefined });
    if (i) b += A([[flow[i - 1][1] + flow[i - 1][2] + 2, 32], [x - 3, 32]]);
  });
  b += T(250, 96, 'table[] (n = 8; resize ×2 când size > n × 0.75)', { a: 'start', size: 11.5 });
  for (let i = 0; i < 8; i++) b += B(40 + i * 80, 110, 76, 34, String(i), { k: i === 2 ? 'acc' : undefined, b: false });
  b += A([[665, 50], [665, 76], [218, 76], [218, 107]], { k: 'acc' });
  b += B(178, 180, 80, 30, 'K1 → V1', { size: 11 }) + B(178, 236, 80, 30, 'K2 → V2', { size: 11 });
  b += A([[218, 144], [218, 177]]) + A([[218, 210], [218, 233]], { l: 'next', lx: 244, ly: 222, a: 'start' });
  b += T(218, 284, 'coliziune: listă, equals() decide', { size: 11.5 });
  b += B(448, 180, 64, 28, 'N', { size: 11 }) + B(400, 236, 64, 28, 'N', { size: 11 }) + B(496, 236, 64, 28, 'N', { size: 11 });
  b += A([[458 + 22, 144], [480, 177]]) + L(468, 208, 440, 236, { op: 0.6 }) + L(492, 208, 520, 236, { op: 0.6 });
  b += T(480, 284, '≥ 8 noduri → arbore, O(log n)', { size: 11.5 });
  return { w: 720, h: 300, body: b };
});

def('jvm-memory', 'J2', 'Memoria unui proces JVM în container', 'Heap-ul e doar o parte. Dacă heap + non-heap depășesc limita containerului, Kubernetes omoară pod-ul (OOMKilled) fără OutOfMemoryError în log.', () => {
  let b = T(700, 16, 'limita containerului (cgroup)', { a: 'end', size: 11.5, c: C.warn });
  b += `<rect x="16" y="28" width="688" height="68" rx="8" fill="none" stroke="${C.warn}" stroke-dasharray="6 4"/>`;
  b += B(24, 36, 140, 52, 'Young\nEden + Survivor', { size: 11.5 }) + B(168, 36, 270, 52, 'Old generation', { size: 11.5 });
  ['Metaspace', 'Stacks', 'Direct', 'Code\ncache'].forEach((t, i) => { b += B(446 + i * 64, 36, 60, 52, t, { size: 10, b: false }); });
  b += T(231, 112, 'Heap ≈ 75% (-XX:MaxRAMPercentage=75)', { size: 11.5, b: true });
  b += T(572, 112, 'Non-heap: în afara -Xmx', { size: 11.5, b: true });
  const chart = (x0, rising, title) => {
    let s = L(x0, 150, x0, 290) + L(x0, 290, x0 + 300, 290) + T(x0 + 150, 140, title, { b: true, size: 12, c: rising ? C.warn : C.ink });
    let pts = [], base = 270;
    for (let i = 0; i < 6; i++) {
      const x = x0 + 10 + i * 48, top = rising ? base - 60 - i * 10 : base - 70;
      const floor = rising ? base - i * 18 : base;
      pts.push([x, floor], [x + 38, top]);
      if (i < 5) pts.push([x + 40, rising ? base - (i + 1) * 18 : base]);
    }
    s += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${rising ? C.warn : C.acc}" stroke-width="1.8"/>`;
    if (rising) s += L(x0 + 10, 270, x0 + 290, 180, { c: C.warn, dash: true, op: 0.9 }) + T(x0 + 296, 162, 'OOM', { a: 'end', c: C.warn, b: true, size: 11 });
    return s + T(x0 + 150, 306, rising ? 'nivelul de după GC urcă: leak' : 'GC readuce heap-ul la același nivel', { size: 11 });
  };
  b += chart(30, false, 'Sănătos') + chart(390, true, 'Memory leak');
  return { w: 720, h: 320, body: b };
});

def('virtual-threads', 'J3', 'Virtual threads: blocajul se mută pe resursele partajate', 'Mii de virtual threads rulează pe câteva carrier threads și se demontează la I/O blocant. Limita reală devine pool-ul de conexiuni sau rate limit-ul PSP-ului.', () => {
  let b = T(110, 18, 'Virtual threads (unul per cerere)', { b: true, size: 11.5 });
  for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) b += `<circle cx="${30 + c * 26}" cy="${44 + r * 28}" r="7" fill="${(r * 7 + c) % 5 === 0 ? C.acc : C.soft}" stroke="currentColor" stroke-opacity=".45"/>`;
  b += T(110, 222, 'parcate în heap la I/O', { size: 11 });
  b += T(355, 18, 'Carrier threads (≈ nr. nuclee)', { b: true, size: 11.5 });
  for (let i = 0; i < 4; i++) {
    b += B(290, 34 + i * 44, 130, 32, `carrier ${i + 1}`, { size: 11.5 });
    b += A([[206, 50 + i * 44], [287, 50 + i * 44]], { l: i === 0 ? 'mount' : '', size: 10.5 });
    b += A([[423, 50 + i * 44], [498, 112]], { k: 'warn' });
  }
  b += B(500, 70, 104, 84, 'HikariCP\n20 conexiuni', { k: 'warn' }) + T(552, 172, 'noul gât de sticlă', { c: C.warn, size: 11, b: true });
  b += B(630, 92, 76, 40, 'PostgreSQL', { size: 11 }) + A([[606, 112], [627, 112]]);
  return { w: 720, h: 236, body: b };
});

def('immutability', 'J4', 'Imutabilitate reală: copie defensivă', 'Un record e imutabil doar superficial. List.copyOf în constructorul compact rupe legătura cu lista apelantului și întoarce o listă nemodificabilă.', () => {
  let b = B(10, 30, 160, 50, 'List apelant\n(ArrayList, mutabilă)', { size: 11.5 });
  b += B(240, 20, 250, 70, 'record Order(List<Item> items)\n{ items = List.copyOf(items); }', { k: 'acc', size: 11, lh: 16 });
  b += B(560, 30, 150, 50, 'copie\nnemodificabilă', { size: 11.5 });
  b += A([[172, 55], [237, 55]], { l: 'constructor' }) + A([[492, 55], [557, 55]], { l: 'items()' });
  b += A([[90, 82], [90, 128]], { k: 'warn', dash: true }) + T(90, 150, 'list.add(...)\nnu mai afectează Order', { size: 11, c: C.warn });
  b += A([[635, 82], [635, 128]], { k: 'warn', dash: true }) + T(625, 150, 'items().add(...) →\nUnsupportedOperationException', { size: 11, c: C.warn });
  b += T(365, 130, 'final + fără setteri + validare\n+ copii defensive = imutabil', { size: 11.5, b: true });
  return { w: 720, h: 176, body: b };
});

def('errors', 'J5', 'Tratarea erorilor într-un API de plăți', 'Excepțiile de domeniu și cele tehnice ajung într-un singur @RestControllerAdvice. Clientul primește ProblemDetail cu cod stabil; doar erorile tranzitorii se reîncearcă, și numai cu Idempotency-Key.', () => {
  let b = B(16, 24, 110, 40, 'Controller') + B(160, 24, 120, 40, 'Service') + B(316, 24, 190, 40, '@RestControllerAdvice', { k: 'acc' }) + B(540, 18, 164, 52, 'ProblemDetail\nRFC 9457', { size: 11.5 });
  b += A([[128, 44], [157, 44]]) + A([[282, 44], [313, 44]], { k: 'warn' }) + T(298, 80, 'excepție', { c: C.warn, size: 11, b: true }) + A([[508, 44], [537, 44]]);
  b += B(16, 128, 260, 62, 'Log intern: stack trace + correlationId\nfără PAN, CVV, date personale', { size: 11, b: false });
  b += A([[360, 66], [360, 100], [146, 100], [146, 125]], { l: 'log', seg: 1, lx: 200 });
  b += B(316, 128, 180, 62, '4xx: business\nINSUFFICIENT_FUNDS, 409\nnu se reîncearcă', { size: 11 });
  b += B(520, 128, 184, 62, '5xx / 503 / timeout\nretry cu backoff\nnumai cu Idempotency-Key', { size: 11, k: 'warn' });
  b += A([[600, 72], [600, 100], [406, 100], [406, 125]], { seg: 1, noHead: false }) + A([[612, 72], [612, 125]], { k: 'warn' });
  return { w: 720, h: 204, body: b };
});

// ---------- Spring și baze de date
def('lost-update', 'S1', 'Lost update la READ COMMITTED', 'Două tranzacții citesc același sold și scriu rezultatul calculat în aplicație. A doua scriere o suprascrie pe prima: s-au plătit 120 de lei, dar soldul a scăzut cu 60.', () => {
  const s = seq(['T1: plată 60', 'account.balance', 'T2: plată 60'], [
    { f: 'T1: plată 60', t: 'account.balance', l: 'SELECT balance → 100' },
    { f: 'T2: plată 60', t: 'account.balance', l: 'SELECT balance → 100' },
    { f: 'T1: plată 60', t: 'account.balance', l: 'UPDATE balance = 40; COMMIT' },
    { f: 'T2: plată 60', t: 'account.balance', l: 'UPDATE balance = 40; COMMIT', k: 'warn' },
    { note: 'rezultat 40, corect: a doua plată respinsă (fonduri insuficiente)', k: 'warn' },
    { note: 'fix: SELECT … FOR UPDATE · UPDATE … WHERE balance >= :x · @Version' },
  ], { m: 110 });
  return { w: 720, h: s.h, body: s.body };
});

def('isolation-matrix', 'S1', 'Anomalii vs niveluri de izolare în PostgreSQL', 'READ COMMITTED e implicit. REPEATABLE READ în PostgreSQL e snapshot isolation; SERIALIZABLE prinde și write skew. Prevenirea prin abort (40001) cere retry în aplicație.', () => {
  const cols = ['READ COMMITTED\n(implicit)', 'REPEATABLE READ\n(snapshot)', 'SERIALIZABLE\n(SSI)'];
  const rows = [['Dirty read', 1, 1, 1], ['Non-repeatable read', 0, 1, 1], ['Phantom read', 0, 1, 1], ['Lost update', 0, 2, 2], ['Write skew', 0, 0, 2]];
  let b = '';
  cols.forEach((c, i) => { b += T(300 + i * 150, 26, c, { b: true, size: 11.5 }); });
  rows.forEach(([n, ...v], r) => {
    const y = 52 + r * 38;
    b += T(30, y + 16, n, { a: 'start', b: true, size: 12 });
    v.forEach((x, i) => {
      const lab = x === 0 ? 'posibil' : x === 1 ? 'prevenit' : 'prevenit (40001)';
      b += B(232 + i * 150, y, 136, 30, lab, { k: x ? 'acc' : 'warn', size: 11, b: false });
    });
  });
  return { w: 720, h: 250, body: b };
});

def('n-plus-one', 'S2', 'N+1 față de JOIN FETCH și batch fetching', 'Lazy loading într-o buclă face o interogare per entitate. JOIN FETCH sau @EntityGraph aduc totul într-una; batch fetching reduce N la N / batch_size și merge cu paginarea.', () => {
  let b = T(180, 16, 'N+1 (lazy în buclă)', { b: true, c: C.warn }) + T(540, 16, 'JOIN FETCH / batch fetching', { b: true, c: C.acc });
  b += B(10, 40, 60, 170, 'App') + B(290, 40, 60, 170, 'DB');
  b += A([[72, 60], [287, 60]], { l: '1 × select customers', size: 10.5 });
  for (let i = 0; i < 4; i++) b += A([[72, 92 + i * 26], [287, 92 + i * 26]], { k: 'warn', l: i === 0 ? 'select orders where customer_id = ?' : '', size: 10 });
  b += T(180, 196, '… × N interogări', { c: C.warn, size: 11, b: true });
  b += B(380, 40, 60, 170, 'App') + B(650, 40, 60, 170, 'DB');
  b += A([[442, 80], [647, 80]], { k: 'acc', l: '1 × select … join fetch orders', size: 10.5 });
  b += A([[442, 150], [647, 150]], { k: 'acc', l: 'sau ⌈N/50⌉ × … where id in (…)', size: 10.5 });
  b += T(545, 196, 'default_batch_fetch_size = 50', { size: 11 });
  return { w: 720, h: 222, body: b };
});

def('expand-contract', 'S3', 'Expand and contract pentru redenumirea unei coloane', 'Fiecare release e compatibil cu cel anterior, deci rolling update-ul și rollback-ul rămân sigure. Coloana veche se șterge abia la final.', () => {
  const cols = ['Înainte', 'R1: expand', 'Backfill (job)', 'R2: citire nouă', 'R3: contract'];
  const rows = [['Schema', ['amount', 'amount +\namount_minor (null)', 'amount_minor\numplut în batch-uri', 'ambele', 'amount_minor']], ['Scrie în', ['vechi', 'ambele', 'ambele', 'ambele', 'nou']], ['Citește din', ['vechi', 'vechi', 'vechi', 'nou', 'nou']], ['Rollback', ['–', 'sigur', 'sigur', 'sigur', 'doar înainte']]];
  let b = '';
  cols.forEach((c, i) => { b += B(120 + i * 118, 10, 112, 30, c, { k: i === 4 || i === 1 ? 'acc' : undefined, size: 11 }); });
  rows.forEach(([n, v], r) => {
    const y = 52 + r * 50;
    b += T(16, y + 20, n, { a: 'start', b: true, size: 12 });
    v.forEach((x, i) => { b += B(120 + i * 118, y, 112, 42, x, { size: 10.5, b: false, k: x === 'doar înainte' ? 'warn' : undefined }); });
  });
  return { w: 720, h: 256, body: b };
});

def('security-layers', 'S4', 'Straturile de securitate ale unui API de plăți', 'Fiecare cerere trece prin autentificare, autorizare la nivel de obiect și validare înainte de logica de business. Autorizarea pe obiect (BOLA) e cea mai frecventă vulnerabilitate reală.', () => {
  const steps = [['Client', ''], ['Gateway', 'TLS, rate limit'], ['AuthN', 'JWT: semnătură,\nexp, iss, aud'], ['AuthZ', 'contul e al lui?\n(BOLA)'], ['Validare', 'Bean Validation,\nlimite, monedă'], ['Service', 'idempotency,\naudit log']];
  let b = '';
  steps.forEach(([t, s], i) => {
    const x = 12 + i * 118;
    b += B(x, 20, 104, 40, t, { k: i === 3 ? 'acc' : undefined });
    if (s) b += T(x + 52, 84, s, { size: 10.5 });
    if (i) b += A([[x - 12, 40], [x - 2, 40]]);
  });
  b += T(366, 118, 'OWASP API1:2023', { c: C.acc, b: true, size: 11 });
  const prot = ['Secrete în Vault / Secrets Manager', 'PAN tokenizat la PSP, CVV niciodată stocat', 'Log-uri fără PAN și date personale', 'mTLS sau client credentials între servicii'];
  prot.forEach((p, i) => { b += B(12 + (i % 2) * 352, 140 + Math.floor(i / 2) * 42, 342, 34, p, { size: 11, b: false }); });
  return { w: 720, h: 226, body: b };
});

// ---------- Fintech
def('idempotency', 'F1', 'Idempotency key: retry după timeout fără dublă încasare', 'Cheia e unică în baza de date și se finalizează în aceeași tranzacție cu efectul. Retry-ul primește răspunsul salvat; PSP-ul primește la rândul lui o cheie de idempotency.', () => {
  const s = seq(['Client', 'Payment API', 'DB\n(idempotency_key)', 'PSP'], [
    { f: 'Client', t: 'Payment API', l: 'POST /payments  Idempotency-Key: K' },
    { f: 'Payment API', t: 'DB', l: 'INSERT K (IN_PROGRESS), UNIQUE' },
    { f: 'Payment API', t: 'DB', l: 'payment PENDING; COMMIT' },
    { f: 'Payment API', t: 'PSP', l: 'charge (Idempotency-Key: K)' },
    { f: 'PSP', t: 'Payment API', l: 'authorized', dash: true },
    { f: 'Payment API', t: 'DB', l: 'AUTHORIZED + K COMPLETED + răspuns' },
    { f: 'Payment API', t: 'Client', l: '201 Created  ✕ pierdut (timeout)', dash: true, k: 'warn' },
    { f: 'Client', t: 'Payment API', l: 'retry, aceeași cheie K', k: 'warn' },
    { f: 'Payment API', t: 'DB', l: 'INSERT K → unique violation; citește COMPLETED' },
    { f: 'Payment API', t: 'Client', l: '201, același răspuns salvat', dash: true, k: 'acc' },
  ], { m: 80 });
  return { w: 720, h: s.h, body: s.body };
});

def('ledger', 'F2', 'Ledger cu dublă înregistrare', 'O tranzacție are cel puțin două înregistrări a căror sumă e zero. Soldul e derivat din înregistrări; câmpul balance e doar un snapshot verificabil. Corecțiile sunt tranzacții noi.', () => {
  let b = B(16, 70, 150, 70, 'transaction tx-981\nTransfer Ana → Mihai\n100 lei, comision 1', { size: 11, lh: 15 });
  const rows = [['ledger_entry: Ana', '−101'], ['ledger_entry: Mihai', '+100'], ['ledger_entry: Comisioane', '+1']];
  rows.forEach(([n, v], i) => {
    const y = 20 + i * 62;
    b += B(230, y, 210, 46, `${n}\n${v} RON`, { size: 11.5 });
    b += A([[168, 105], [198, 105], [198, y + 23], [227, y + 23]], { noHead: false });
  });
  b += B(230, 210, 210, 34, 'Σ = 0 (per monedă)', { k: 'acc' });
  b += T(590, 40, 'Reguli', { b: true });
  b += T(590, 110, 'append-only: fără UPDATE / DELETE\n\ncorecție = reversal + tranzacție nouă\n\nbalance = snapshot = Σ înregistrări\n\njob zilnic verifică invarianta', { size: 11.5, lh: 15 });
  return { w: 720, h: 256, body: b };
});

def('payment-states', 'F3', 'Mașina de stări a unei plăți', 'Timeout-ul lasă plata în PENDING: rezultatul e necunoscut, nu eșuat. Fiecare tranziție e un UPDATE condiționat pe starea curentă, deci webhook-ul și job-ul de polling nu se calcă pe picioare.', () => {
  const top = [['CREATED', 16], ['PENDING', 160], ['AUTHORIZED', 304], ['CAPTURED', 448], ['SETTLED', 592]];
  let b = '';
  top.forEach(([t, x], i) => { b += B(x, 44, 112, 38, t, { k: i === 1 ? 'warn' : undefined }); });
  const lab = ['trimisă la PSP', 'aprobat (hold)', 'capture', 'decontare T+1'];
  for (let i = 1; i < 5; i++) b += A([[top[i - 1][1] + 114, 63], [top[i][1] - 3, 63]], { l: lab[i - 1], size: 10.5, ly: 34 });
  const bot = [['FAILED', 160, 'respinsă'], ['VOIDED', 304, 'void'], ['REFUNDED', 448, 'refund'], ['DISPUTED', 592, 'chargeback']];
  bot.forEach(([t, x, l]) => { b += B(x, 150, 112, 38, t) + A([[x + 56, 84], [x + 56, 147]], { l, lx: x + 62, ly: 116, a: 'start', size: 10.5 }); });
  b += T(216, 12, 'timeout ⇒ necunoscut', { c: C.warn, b: true, size: 11.5 });
  b += T(360, 218, 'Ieșirea din PENDING: webhook semnat · polling la PSP după referința ta · reconciliere zilnică', { size: 11.5, c: C.acc, b: true });
  b += T(360, 240, 'UPDATE payment SET status = :nou WHERE id = :id AND status = :vechi', { size: 11 });
  return { w: 720, h: 254, body: b };
});

def('regulations', 'F4', 'Reglementări UE și controalele tehnice pe care le cer', 'Fiecare reglementare devine cerințe concrete de cod și operare. Audit trail-ul e comun tuturor.', () => {
  const r = [['PSD2 / SCA', '3-D Secure, excepții SCA, API-uri open banking'], ['PCI-DSS', 'tokenizare, CVV nestocat, PAN mascat, segmentare'], ['GDPR', 'minimizare, pseudonimizare, retenție vs ștergere'], ['AML / KYC', 'onboarding KYC, monitorizare tranzacții, raportare'], ['DORA (din 2025)', 'DR testat, raportare incidente, risc furnizori terți']];
  let b = '';
  r.forEach(([n, c], i) => {
    const y = 14 + i * 46;
    b += B(16, y, 150, 36, n, { k: 'acc' }) + A([[168, y + 18], [217, y + 18]]) + B(220, y, 330, 36, c, { size: 11, b: false });
    b += L(552, y + 18, 590, 128, { op: 0.4 });
  });
  b += B(590, 100, 114, 56, 'Audit trail\ncine, ce, când', { size: 11.5 });
  return { w: 720, h: 248, body: b };
});

def('allocation', 'F5', 'Alocarea sumei în rate fără pierderi', 'Împărțirea naivă cu rotunjire pierde un ban. Alocarea în unități minore distribuie restul, iar totalul rămâne exact.', () => {
  let b = T(16, 24, 'Naiv: 100 / 3 rotunjit', { a: 'start', b: true, c: C.warn });
  for (let i = 0; i < 3; i++) b += B(200 + i * 166, 8, 162, 32, '33,33', { k: 'warn', b: false });
  b += T(704, 60, 'Σ = 99,99  (−0,01)', { a: 'end', c: C.warn, b: true, size: 11.5 });
  b += T(16, 104, 'Alocare: 10.000 bani', { a: 'start', b: true, c: C.acc });
  ['33,34', '33,33', '33,33'].forEach((v, i) => { b += B(200 + i * 166, 88, 162, 32, v, { k: i === 0 ? 'acc' : undefined, b: false }); });
  b += T(704, 140, 'Σ = 100,00  (3.333 + rest 1 → prima rată)', { a: 'end', c: C.acc, b: true, size: 11.5 });
  return { w: 720, h: 156, body: b };
});

def('sliding-window', 'F6', 'Regulă antifraudă pe fereastră glisantă', 'Pentru fiecare card se păstrează momentele plăților din ultimele 60 de secunde. Varianta sincronă blochează plata; cea asincronă alertează pe un flux Kafka.', () => {
  let b = L(30, 70, 690, 70, { op: 0.7 }) + T(30, 88, '0 s', { size: 10.5 }) + T(690, 88, '90 s', { size: 10.5 });
  const t = [8, 34, 46, 52, 60, 71, 79, 84];
  t.forEach(s => { const x = 30 + s / 90 * 660, inw = s >= 24; b += `<circle cx="${x}" cy="70" r="6" fill="${inw ? C.warn : C.soft}" stroke="currentColor" stroke-opacity=".5"/>`; });
  const x0 = 30 + 24 / 90 * 660;
  b += `<rect x="${x0}" y="44" width="${660 * 60 / 90}" height="52" rx="6" fill="none" stroke="${C.warn}" stroke-dasharray="5 4"/>`;
  b += T(x0 + 220, 30, 'fereastra: ultimele 60 s → 7 plăți > 5', { c: C.warn, b: true, size: 11.5 });
  b += B(16, 124, 330, 70, 'Sincron (blochează / cere SCA)\nRedis ZSET per card + script Lua atomic:\nZREMRANGEBYSCORE · ZADD · ZCARD', { size: 11, lh: 15 });
  b += B(374, 124, 330, 70, 'Asincron (alertă)\nKafka, cheie = token card → aceeași partiție\nKafka Streams window → topic alerte', { size: 11, lh: 15 });
  return { w: 720, h: 206, body: b };
});

def('card-lifecycle', 'F7', 'Ciclul de viață al unei plăți cu cardul', 'Autorizarea durează secunde și doar blochează fondurile (hold). Capture confirmă încasarea; clearing-ul și settlement-ul mută banii în batch, de obicei T+1.', () => {
  const s = seq(['Client', 'Comerciant', 'PSP', 'Acquirer', 'Visa / MC', 'Issuer'], [
    { phase: 'Autorizare (secunde)' },
    { f: 'Client', t: 'Comerciant', l: 'card (câmp PSP → token)' },
    { f: 'Comerciant', t: 'PSP', l: 'authorize(token)' },
    { f: 'Issuer', t: 'Client', l: '3-D Secure / SCA', dash: true, k: 'acc' },
    { f: 'PSP', t: 'Acquirer', l: 'cerere' },
    { f: 'Acquirer', t: 'Visa / MC', l: 'ISO 8583' },
    { f: 'Visa / MC', t: 'Issuer', l: 'ISO 8583' },
    { f: 'Issuer', t: 'Issuer', l: 'fonduri, risc → hold', k: 'acc' },
    { f: 'Issuer', t: 'Comerciant', l: 'aprobat (via rețea, acquirer, PSP)', dash: true },
    { phase: 'Capture (la livrare sau imediat)' },
    { f: 'Comerciant', t: 'PSP', l: 'capture(sumă)' },
    { phase: 'Clearing și settlement (batch, T+1 / T+2)' },
    { f: 'Acquirer', t: 'Issuer', l: 'clearing: tranzacțiile zilei' },
    { f: 'Issuer', t: 'Acquirer', l: 'settlement: fonduri', dash: true, k: 'acc' },
    { f: 'Acquirer', t: 'Comerciant', l: 'payout − comisioane + fișier decontare', dash: true },
  ], { m: 60, step: 28 });
  return { w: 720, h: s.h, body: s.body };
});

// ---------- System design
def('wallet', 'D1', 'Arhitectura serviciului de wallet', 'La aproximativ 40 de tranzacții pe secundă la vârf, un PostgreSQL cu tranzacții ACID e suficient. Transferul e o singură tranzacție; evenimentele pleacă prin outbox.', () => {
  let b = B(16, 30, 90, 40, 'Mobile / Web') + B(140, 30, 110, 40, 'API Gateway', { size: 11.5 });
  b += A([[108, 50], [137, 50]]) + T(195, 88, 'auth, rate limit', { size: 10.5 });
  b += B(290, 20, 140, 60, 'wallet-service\nledger, solduri', { k: 'acc', size: 11.5 }) + B(290, 150, 140, 50, 'payment-service\ntop-up cu card', { size: 11.5 });
  b += A([[252, 50], [287, 50]]) + A([[252, 60], [270, 60], [270, 175], [287, 175]], { seg: 1 });
  b += B(470, 20, 120, 70, 'PostgreSQL\naccount · ledger_entry\nidempotency · outbox', { size: 10.5, lh: 14 });
  b += A([[432, 50], [467, 50]], { both: true });
  b += B(470, 150, 120, 50, 'PSP\n3-D Secure', { size: 11.5 }) + A([[432, 168], [467, 168]], { l: 'charge', ly: 142 }) + A([[467, 186], [432, 186]], { l: 'webhook', ly: 214, dash: true });
  b += A([[360, 148], [360, 83]], { l: 'credit după confirmare', lx: 366, ly: 116, a: 'start', size: 10.5 });
  b += B(620, 20, 84, 40, 'Kafka') + A([[592, 40], [617, 40]], { l: 'relay', dy: -8, size: 10.5 });
  b += B(620, 90, 84, 34, 'notificări', { size: 11, b: false }) + B(620, 134, 84, 34, 'antifraudă', { size: 11, b: false });
  b += A([[662, 62], [662, 87]]) + A([[618, 52], [608, 52], [608, 151], [617, 151]]);
  b += T(16, 244, 'Transfer, o singură tranzacție: INSERT idempotency → FOR UPDATE ambele conturi (ordonat după id)\n→ verifică sold → 2 × ledger_entry → snapshot sold → outbox → COMMIT', { a: 'start', size: 11, b: true, top: true, lh: 16 });
  return { w: 720, h: 276, body: b };
});

def('psp-routing', 'D2', 'Integrarea mai multor PSP-uri', 'Domeniul vorbește cu o interfață; fiecare PSP are adaptorul și protecțiile lui. Failover-ul e permis doar când e sigur că primul PSP nu a procesat plata.', () => {
  let b = B(16, 90, 130, 60, 'Payment domain\nstări interne', { k: 'acc', size: 11.5 }) + B(186, 90, 130, 60, 'Router\nmonedă, țară,\ncost, rată succes', { size: 11, lh: 14 });
  b += A([[148, 120], [183, 120]]);
  const p = [['StripeAdapter', 'Stripe'], ['AdyenAdapter', 'Adyen'], ['LocalAdapter', 'Procesator local']];
  p.forEach(([a, n], i) => {
    const y = 20 + i * 80;
    b += B(370, y, 140, 44, a, { size: 11.5 }) + T(440, y + 56, 'timeout · CB · bulkhead', { size: 10 });
    b += B(574, y, 130, 44, n, { size: 11.5 }) + A([[512, y + 22], [571, y + 22]]);
    b += A([[318, 120], [340, 120], [340, y + 22], [367, y + 22]], { seg: 2 });
  });
  b += A([[600, 66], [600, 98]], { k: 'warn', dash: true, l: 'failover doar\ndacă e sigur', lx: 610, ly: 82, a: 'start', size: 10.5 });
  b += T(160, 200, 'timeout ≠ eșec: întâi getStatus()', { c: C.warn, b: true, size: 11.5 });
  b += T(160, 222, 'webhook-uri per PSP → evenimente interne', { size: 11 });
  return { w: 720, h: 260, body: b };
});

def('reconciliation', 'D3', 'Pipeline-ul de reconciliere zilnică', 'Fișierul PSP-ului e validat, încărcat în staging și potrivit prin JOIN cu tranzacțiile interne. Doar excepțiile ajung la oameni.', () => {
  const st = [['Fișier PSP\n(SFTP / API)', 0], ['Validare\nchecksum, duplicat', 0], ['Staging\nSpring Batch, COPY', 0], ['Normalizare\nsume, UTC, dată', 0], ['Matching\nJOIN pe referința ta', 1]];
  let b = '';
  st.forEach(([t], i) => {
    const x = 10 + i * 142;
    b += B(x, 16, 132, 56, t, { size: 10.5, lh: 14, k: i === 4 ? 'acc' : undefined });
    if (i) b += A([[x - 9, 44], [x - 2, 44]]);
  });
  const out = [['Potrivite', 'ledger: comisioane,\nsumă decontată', 0], ['La PSP, nu la noi', 'cel mai grav', 1], ['La noi, nu la PSP', '', 1], ['Sumă diferită', '', 1], ['Status diferit', '', 1]];
  out.forEach(([t, s, w], i) => {
    const x = 10 + i * 142;
    b += B(x, 120, 132, 40, t, { size: 11, k: w ? 'warn' : 'acc' });
    if (s) b += T(x + 66, 180, s, { size: 10.5, c: w ? C.warn : C.ink });
    b += A([[578, 74], [578, 96], [x + 66, 96], [x + 66, 117]], { seg: 2, noHead: false });
  });
  b += B(152, 200, 552, 34, 'Excepții → coadă de investigare (context complet) · alertă peste prag · job idempotent pe zi', { size: 11, b: false });
  return { w: 720, h: 246, body: b };
});

def('bnpl-saga', 'D4', 'Middleware BNPL ca saga orchestrată', 'Orchestratorul persistă starea după fiecare pas și poate relua după o cădere. Pașii cu efect au compensări; o coadă și un rate limiter protejează core banking-ul la vârfuri.', () => {
  const st = [['RECEIVED', 'e-commerce'], ['KYC_OK', 'furnizor KYC'], ['SCORING_OK', 'scoring / birou'], ['LOAN_CREATED', 'core banking'], ['PAYMENT_OK', 'PSP (avans)'], ['CONFIRMED', 'e-commerce']];
  let b = '';
  st.forEach(([t, s], i) => {
    const x = 10 + i * 118;
    b += T(x + 54, 20, s, { size: 10.5 }) + A([[x + 54, 30], [x + 54, 54]], { dash: true, noHead: false });
    b += B(x, 58, 108, 40, t, { size: 10.5, k: i === 5 ? 'acc' : undefined });
    if (i) b += A([[x - 9, 78], [x - 2, 78]]);
  });
  b += A([[428, 100], [428, 150]], { k: 'warn', dash: true }) + B(364, 152, 128, 34, 'anulează creditul', { k: 'warn', size: 10.5 });
  b += A([[546, 100], [546, 150]], { k: 'warn', dash: true }) + B(500, 152, 128, 34, 'refund avans', { k: 'warn', size: 10.5 });
  b += T(16, 214, 'Idempotency = ID comandă · 202 Accepted + webhook semnat dacă decizia depășește SLA-ul checkout-ului', { a: 'start', size: 11 });
  b += T(16, 236, 'Black Friday: coadă (Kafka / SQS) + autoscaling + rate limiter spre core banking', { a: 'start', size: 11, b: true });
  return { w: 720, h: 250, body: b };
});

def('k8s', 'D5', 'Rolling update cu probe și graceful shutdown', 'Pod-ul nou primește trafic doar după readiness. Pod-ul vechi iese din Service, termină cererile și mesajele în curs, apoi se oprește. Liveness nu verifică dependențele externe.', () => {
  let b = B(16, 96, 110, 48, 'Service', { k: 'acc' });
  b += B(200, 20, 230, 70, 'Pod v1 (terminating)\nreadiness = false → scos din Service\nserver.shutdown=graceful', { size: 10.5, lh: 15, dash: true });
  b += B(200, 110, 230, 52, 'Pod v2 · ready\nliveness ✓ readiness ✓', { size: 11 });
  b += B(200, 178, 230, 52, 'Pod v2 · starting\nstartup probe → apoi readiness', { size: 11 });
  b += A([[128, 120], [160, 120], [160, 136], [197, 136]], { k: 'acc', seg: 2 }) + A([[160, 120], [160, 55], [197, 55]], { dash: true, noHead: true });
  b += B(480, 20, 224, 44, 'ConfigMap → configurație', { size: 11, b: false });
  b += B(480, 74, 224, 44, 'Secrets Manager / Vault → secrete', { size: 11, b: false });
  b += B(480, 128, 224, 44, 'requests / limits + MaxRAMPercentage', { size: 11, b: false });
  b += B(480, 182, 224, 44, 'PodDisruptionBudget · ≥ 3 replici, zone', { size: 11, b: false });
  b += T(16, 250, 'liveness: procesul e blocat? → restart  ·  readiness: poate primi trafic?  ·  startup: protejează pornirea lentă', { a: 'start', size: 11 });
  return { w: 720, h: 262, body: b };
});

// ---------- Live coding
def('deadlock', 'C1', 'Deadlock și ordonarea lock-urilor', 'Fără ordine, două transferuri inverse se așteaptă circular. Dacă toate thread-urile iau lock-urile în ordinea ID-urilor, ciclul nu se mai poate forma.', () => {
  const panel = (x0, ordered) => {
    let s = T(x0 + 170, 18, ordered ? 'Lock ordering: întâi id-ul mic' : 'Fără ordine: așteptare circulară', { b: true, c: ordered ? C.acc : C.warn });
    s += B(x0 + 10, 50, 100, 36, 'T1: A → B', { size: 11 }) + B(x0 + 10, 150, 100, 36, 'T2: B → A', { size: 11 });
    s += Ci(x0 + 270, 68, 22, { t: 'A' }) + Ci(x0 + 270, 168, 22, { t: 'B' });
    if (!ordered) {
      s += A([[x0 + 112, 64], [x0 + 245, 66]], { l: 'deține', size: 10.5 }) + A([[x0 + 112, 80], [x0 + 252, 152]], { k: 'warn', dash: true, l: 'așteaptă', size: 10.5, lx: x0 + 160, ly: 104 });
      s += A([[x0 + 112, 170], [x0 + 245, 170]], { l: 'deține', size: 10.5, dy: 14 }) + A([[x0 + 112, 156], [x0 + 252, 84]], { k: 'warn', dash: true, l: 'așteaptă', size: 10.5, lx: x0 + 210, ly: 136 });
    } else {
      s += A([[x0 + 112, 64], [x0 + 245, 66]], { k: 'acc', l: '1. A', size: 10.5 }) + A([[x0 + 112, 80], [x0 + 252, 152]], { k: 'acc', l: '2. B', size: 10.5, lx: x0 + 160, ly: 104 });
      s += A([[x0 + 112, 160], [x0 + 252, 84]], { dash: true }) + T(x0 + 60, 200, 'T2 așteaptă A, fără să dețină B', { size: 10.5 });
    }
    return s;
  };
  return { w: 720, h: 214, body: panel(0, false) + panel(370, true) };
});

def('token-bucket', 'C2', 'Token bucket', 'Găleata se reumple continuu cu N jetoane pe secundă, până la capacitate. Fiecare cerere consumă un jeton; fără jeton, răspunsul e 429 cu Retry-After.', () => {
  let b = A([[90, 20], [90, 58]], { k: 'acc', l: '+N jetoane / s (lazy refill)', lx: 100, ly: 36, a: 'start' });
  b += `<path d="M30 60 L40 180 L140 180 L150 60" fill="${C.soft}" stroke="currentColor" stroke-opacity=".6"/>`;
  for (let i = 0; i < 9; i++) b += `<circle cx="${58 + (i % 3) * 32}" cy="${164 - Math.floor(i / 3) * 26}" r="10" fill="${C.acc}"/>`;
  b += T(90, 198, 'capacitate = N (rafală maximă)', { size: 11 });
  b += A([[160, 150], [300, 150]], { l: 'cerere: −1 jeton' });
  b += B(304, 104, 170, 36, 'jeton disponibil → 200', { k: 'acc', size: 11.5 }) + B(304, 160, 170, 36, 'găleată goală → 429', { k: 'warn', size: 11.5 });
  b += T(600, 60, 'tokens = min(cap,\n  tokens + Δt × rate)', { b: true, size: 12, lh: 17 });
  b += T(600, 130, 'Δt din System.nanoTime()\n(ceas monoton, injectabil)', { size: 11 });
  b += T(600, 180, 'distribuit: Redis + Lua\nsau Bucket4j', { size: 11 });
  return { w: 720, h: 214, body: b };
});

def('review-severity', 'C3', 'Prioritizarea într-un code review de plăți', 'Întâi ce pierde sau dublează bani ori expune date, apoi ce se strică la erori și sub încărcare. Stilul la final.', () => {
  const r = [['Blocker', 'PAN în log · double pentru bani · fără idempotency · lost update pe sold', 1], ['Major', 'apel PSP în tranzacție · Kafka înainte de commit · excepție înghițită', 2], ['Minor', 'Optional.get() · status ca string · fără validare sumă / ownership', 3], ['Nit', 'nume, formatare', 4]];
  let b = '';
  r.forEach(([n, t, i]) => {
    const y = 10 + (i - 1) * 50, w = 704 - (i - 1) * 90;
    b += B(8, y, w, 40, '', { k: i === 1 ? 'warn' : i === 2 ? 'acc' : undefined }) + T(22, y + 20, n, { a: 'start', b: true, c: i === 1 ? C.warn : i === 2 ? C.bg : C.ink }) + T(110, y + 20, t, { a: 'start', size: 11, c: i === 2 ? C.bg : C.ink });
  });
  return { w: 720, h: 212, body: b };
});

// ---------- Leadership
def('tech-lead', 'L1', 'Responsabilitățile unui tech lead', 'Tech lead-ul răspunde de livrare și de sănătatea sistemului. Scrie cod, dar nu pe drumul critic, pentru că e întrerupt des.', () => {
  let b = '';
  const a = [['Decizii + ADR', 215, 26], ['Livrare + riscuri', 345, 74], ['Calitate: review, DoD', 345, 168], ['Oameni: mentorat', 215, 214], ['PO, client, echipe', 85, 168], ['Incidente, operare', 85, 74]];
  a.forEach(([t, x, y]) => { b += L(215, 120, x, y, { op: 0.25 }); });
  a.forEach(([t, x, y]) => { b += B(x - 70, y - 16, 140, 32, t, { size: 10.5 }); });
  b += Ci(215, 120, 54, { fill: C.acc, c: C.acc, op: 1 }) + T(215, 120, 'Tech lead', { b: true, c: C.bg, size: 13 });
  b += T(560, 20, 'Timp tipic', { b: true });
  const t = [['Cod (spike-uri, refactor, unelte)', 45], ['Design, review, ADR', 25], ['Oameni', 15], ['PO, client, planificare', 15]];
  let y = 42;
  t.forEach(([n, p], i) => {
    b += T(450, y + 8, n, { a: 'start', size: 11 }) + `<rect x="450" y="${y + 18}" width="${p * 5}" height="12" rx="3" fill="${i === 0 ? C.acc : 'currentColor'}" fill-opacity="${i === 0 ? 1 : 0.35}"/>` + T(456 + p * 5, y + 24, `${p}%`, { a: 'start', size: 10.5 });
    y += 46;
  });
  return { w: 720, h: 240, body: b };
});

def('disagreement', 'L2', 'De la dezacord la decizie', 'Discuția trece de la preferințe la criterii verificabile. Decizia are un owner clar, iar cei care nu au fost de acord o susțin complet.', () => {
  const s = ['Înțelege ce optimizează celălalt', 'Criterii: risc, cost, echipă, cerințe', 'Opțiuni scrise (ADR)', 'Spike / date', 'Decizie cu owner clar', 'Disagree and commit'];
  let b = '';
  s.forEach((t, i) => {
    const x = 8 + i * 119;
    b += `<polygon points="${x},20 ${x + 104},20 ${x + 116},50 ${x + 104},80 ${x},80 ${x + 12},50" fill="${i === 5 ? C.acc : C.soft}" stroke="${i === 5 ? C.acc : 'currentColor'}" stroke-opacity="${i === 5 ? 1 : 0.45}"/>`;
    b += T(x + 58, 50, t.replace(/(.{1,15})(\s|$)/g, '$1\n').trim(), { size: 10.5, b: true, c: i === 5 ? C.bg : C.ink, lh: 13 });
  });
  b += T(360, 110, 'STAR: situație → sarcină → acțiunile TALE → rezultat măsurabil + ce ai învățat', { size: 11.5, c: C.acc, b: true });
  return { w: 720, h: 126, body: b };
});

def('scope', 'L3', 'Negocierea scope-ului la un termen fix', 'Pentru același termen există mai multe opțiuni, fiecare cu riscuri scrise. Corectitudinea banilor, securitatea și testele pe fluxurile de plată nu intră în negociere.', () => {
  const wk = 114, x0 = 110;
  let b = '';
  for (let i = 0; i <= 5; i++) b += T(x0 + i * wk, 16, `${i} săpt.`, { size: 10.5 }) + L(x0 + i * wk, 24, x0 + i * wk, 200, { op: 0.15 });
  b += L(x0 + 2 * wk, 24, x0 + 2 * wk, 200, { c: C.warn, op: 1, w: 2 }) + T(x0 + 2 * wk + 6, 206, 'termen cerut', { a: 'start', c: C.warn, b: true, size: 11 });
  const row = (y, name, segs) => {
    let s = T(8, y + 15, name, { a: 'start', b: true, size: 11.5 }), x = x0;
    segs.forEach(([t, w, k]) => { s += B(x, y, w * wk - 4, 30, t, { size: 10.5, b: false, k, dash: k === 'later' }); x += w * wk; });
    return s;
  };
  b += row(34, 'Estimare', [['Flux principal', 2], ['Multi-monedă', 1], ['Excepții auto', 1], ['Raport', 1]]);
  b += row(80, 'Opțiunea A', [['MVP: flux + excepții manuale', 2, 'acc'], ['restul, ulterior', 3, 'later']]);
  b += row(126, 'Opțiunea B', [['Tot, fără raport', 3, 'acc'], ['Raport', 1, 'later']]);
  b += B(x0, 170, 5 * wk - 4, 26, 'Neegociabil: corectitudinea banilor · securitate · teste pe fluxul de plată', { k: 'warn', size: 11 });
  return { w: 720, h: 216, body: b };
});

def('coaching', 'L4', 'Gestionarea unei performanțe slabe', 'Cauze întâi, apoi un plan comun măsurabil și verificări regulate. Escaladarea vine documentat, doar dacă după câteva săptămâni nu se schimbă nimic.', () => {
  const s = ['Fapte\n(PR-uri, task-uri)', '1:1 privat,\nîntrebări întâi', 'Feedback SBI\npe fapte', 'Plan comun\nmăsurabil', 'Check-in\nsăptămânal'];
  let b = '';
  s.forEach((t, i) => {
    const x = 8 + i * 142;
    b += B(x, 20, 128, 50, t, { size: 10.5, lh: 14 });
    if (i) b += A([[x - 12, 45], [x - 2, 45]]);
  });
  b += A([[642, 72], [642, 110], [500, 110]], { k: 'acc', l: 'progres', seg: 1 }) + B(320, 94, 178, 34, 'recunoaște progresul', { k: 'acc', size: 11 });
  b += A([[690, 72], [690, 160], [500, 160]], { k: 'warn', l: 'fără progres după N săpt.', seg: 1 }) + B(320, 144, 178, 34, 'escaladare documentată', { k: 'warn', size: 11 });
  b += T(16, 120, 'Verifică și procesul:\nDoD, pipeline, review', { a: 'start', size: 11, b: true });
  return { w: 720, h: 190, body: b };
});

def('incident', 'L5', 'Ciclul unui incident în producție', 'În incident, prioritatea e oprirea impactului, cu comunicare regulată. Analiza cauzei vine după, în postmortem, fără vinovați și cu acțiuni care au owner și termen.', () => {
  const s = [['Detectare', 'alertă, dashboard'], ['Triaj', 'impact, de când,\nce s-a schimbat'], ['Declarare', 'roluri: IC,\ninvestigație, comms'], ['Mitigare', 'rollback, failover,\nfeature flag'], ['Recuperare', 'plăți PENDING,\nreconciliere'], ['Postmortem', 'blameless, 5 de ce,\nacțiuni + owner']];
  let b = '';
  s.forEach(([t, d], i) => {
    const x = 8 + i * 119;
    b += B(x, 20, 108, 36, t, { k: i === 3 ? 'acc' : undefined, size: 11.5 }) + T(x + 54, 82, d, { size: 10.5 });
    if (i) b += A([[x - 9, 38], [x - 2, 38]]);
  });
  b += `<rect x="127" y="114" width="460" height="22" rx="4" fill="${C.acc}" fill-opacity=".18" stroke="${C.acc}"/>` + T(357, 125, 'comunicare către client / stakeholderi: update la fiecare 30 min', { size: 11, b: true, c: C.acc });
  return { w: 720, h: 150, body: b };
});

def('tech-debt', 'L6', 'Datoria tehnică în timp', 'Cu un buget constant pentru datorie tehnică, viteza de livrare rămâne stabilă. Fără el, fiecare feature costă tot mai mult.', () => {
  let b = L(60, 20, 60, 190, { op: 0.7 }) + L(60, 190, 680, 190, { op: 0.7 });
  b += T(30, 105, 'viteză\nlivrare', { size: 10.5 }) + T(370, 206, 'timp (sprinturi)', { size: 10.5 });
  b += `<polyline points="70,70 200,66 330,70 460,66 590,70 670,68" fill="none" stroke="${C.acc}" stroke-width="2"/>`;
  b += `<polyline points="70,50 200,62 330,92 460,128 590,158 670,176" fill="none" stroke="${C.warn}" stroke-width="2"/>`;
  b += T(676, 56, '15–20% / sprint pentru datorie', { a: 'end', c: C.acc, b: true, size: 11 });
  b += T(560, 180, 'doar feature-uri', { a: 'end', c: C.warn, b: true, size: 11 });
  return { w: 720, h: 214, body: b };
});

def('onboarding', 'L7', 'Primele 30 de zile pe un proiect preluat', 'Primele săptămâni sunt pentru ascultare și un prim deploy mic. Schimbările mari vin după ce înțelegi de ce sistemul e cum e.', () => {
  let b = L(30, 60, 690, 60, { op: 0.7, w: 2 });
  const m = [[66, 'Ziua 1', 'stakeholderi: ce înseamnă\nsucces, ce doare\naccesuri, mediu local'], [236, 'Săpt. 1–2', 'arhitectură, postmortem-uri\nprimul deploy mic\nîn producție'], [426, 'Săpt. 2–3', 'riscuri: teste, bus factor,\ndependențe; reguli de lucru\nonboarding documentat'], [600, 'Ziua 30', 'propunere scrisă:\nriscuri, plan 3 luni,\nquick wins livrate']];
  m.forEach(([x, t, d], i) => {
    b += `<circle cx="${x + 20}" cy="60" r="8" fill="${i === 3 ? C.acc : C.soft}" stroke="${i === 3 ? C.acc : 'currentColor'}"/>`;
    b += T(x + 20, 34, t, { b: true, c: i === 3 ? C.acc : C.ink }) + T(x + 20, 110, d, { size: 10.5 });
  });
  return { w: 720, h: 150, body: b };
});

def('delegation', 'L8', 'Scara delegării', 'Responsabilitatea se transferă treptat. Scopul e ca echipa să funcționeze fără tine; testul e un concediu de două săptămâni.', () => {
  const s = ['Eu fac, tu observi', 'Facem împreună (pair)', 'Tu faci, eu revizuiesc', 'Tu faci, mă informezi', 'Tu deții și îi înveți pe alții'];
  let b = '';
  s.forEach((t, i) => {
    const x = 10 + i * 140, y = 150 - i * 30;
    b += B(x, y, 132, 36, t, { size: 10.5, k: i === 4 ? 'acc' : undefined });
  });
  b += A([[30, 196], [690, 196]], { k: 'acc', l: 'autonomie și responsabilitate crescânde', dy: 12 });
  return { w: 720, h: 222, body: b };
});

def('questions', 'Q1', 'Trei întrebări, trei unghiuri', 'O întrebare despre proiect, una despre rolul de lead și una despre cum arată succesul. A patra se construiește pe răspunsul primit.', () => {
  const c = [['Proiect și client', 'stadiu, provocarea\ntehnică, conformitate'], ['Rolul de lead', 'echipa, autonomie,\ncine decide tehnic'], ['Succes și pași', 'primele 6 luni,\ndiscuție cu clientul?']];
  let b = '';
  c.forEach(([t, d], i) => { b += B(16 + i * 236, 16, 216, 44, t, { k: 'acc' }) + T(124 + i * 236, 88, d, { size: 11 }); });
  b += T(360, 132, 'întrebarea de continuare, pe ce ți s-a răspuns, valorează cel mai mult', { c: C.acc, b: true, size: 11.5 });
  return { w: 720, h: 148, body: b };
});

export default D;
