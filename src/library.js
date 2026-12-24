(() => {
'use strict';
const el = id => document.getElementById(id);
const data = JSON.parse(el('data').textContent);
const code = data.edition;
const gh = 'https://github.com/' + data.repo;
const wiki = gh + '/blob/wiki-' + code + '/';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url, label) => '<a href="' + esc(url) + '">' + esc(label) + '</a>';
const short = id => String(id ?? '').slice(0, 8);
const fmt = n => Number(n).toLocaleString('en-US');
const fmtv = n => n == null || n === '' || isNaN(Number(n)) ? '—' : fmt(n);
const num = (n, d = 1) => n == null || n === '' || isNaN(Number(n)) ? '—' : Number(n).toFixed(d);
const pct = n => n == null || n === '' || isNaN(Number(n)) ? '—' : (Number(n) * 100).toFixed(0) + '%';
const share = n => n == null || n === '' || isNaN(Number(n)) ? '—' : (Number(n) * 100).toFixed(1) + '%';
const stamp = t => t ? String(t).slice(0, 16).replace('T', ' ') : '—';
const day = t => t ? String(t).slice(0, 10) : '—';
const norm = t => String(t ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const fmtAny = v => {
  if (v == null || v === '') return '—';
  if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return String(v);
  try { return JSON.stringify(v); } catch (e) { return String(v); }
};

/* ---------- frontmatter + safe markdown renderer ---------- */
const fm = text => {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(String(text ?? ''));
  const out = {};
  if (!m) return out;
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) {
      let v = line.slice(i + 1).trim();
      if (/^".*"$/.test(v) || /^'.*'$/.test(v)) v = v.slice(1, -1);
      out[line.slice(0, i).trim()] = v;
    }
  }
  return out;
};
const stripFm = t => String(t ?? '').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');

function resolvePath(base, rel) {
  const parts = base ? base.split('/').slice(0, -1) : [];
  for (const seg of rel.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return parts.join('/');
}
function resolveUrl(url, base) {
  if (/^https:\/\/[^\s\\]+$/i.test(url)) return url;
  if (/^[a-z][a-z0-9+.-]*:|^[\/\\]|[\x00-\x20\\]/i.test(url)) return '';
  if (url.startsWith('#')) return base ? wiki + base + url : url;
  const hashAt = url.indexOf('#');
  const frag = hashAt >= 0 ? url.slice(hashAt) : '';
  const path = hashAt >= 0 ? url.slice(0, hashAt) : url;
  if (!/^[A-Za-z0-9_./-]+\.(?:md|json|jsonld|bib)$/i.test(path)) return '';
  return wiki + resolvePath(base, path) + frag;
}

function inlineText(s, base) {
  let t = esc(s);
  const codes = [];
  t = t.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
    const u = resolveUrl(url.replace(/&amp;/g, '&'), base);
    return u ? '<a href="' + esc(u) + '">' + label + '</a>' : label;
  });
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  t = t.replace(/\u0000(\d+)\u0000/g, (m, i) => '<code>' + codes[+i] + '</code>');
  return t;
}

const splitRow = line => {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  return s.split('|').map(c => c.trim());
};
const isTableSep = line => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);

function renderMd(src, base) {
  const lines = stripFm(src).replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (/^```+\s*[\w+-]*\s*$/.test(line.trim())) {
      const buf = [];
      i++;
      while (i < lines.length && !/^```+\s*$/.test(lines[i].trim())) { buf.push(lines[i]); i++; }
      if (i < lines.length) i++;
      out.push('<pre><code>' + esc(buf.join('\n')) + '</code></pre>');
      continue;
    }
    const h = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line);
    if (h) {
      const n = h[1].length;
      out.push('<h' + n + '>' + inlineText(h[2], base) + '</h' + n + '>');
      i++;
      continue;
    }
    if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
    if (line.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) { rows.push(splitRow(lines[i])); i++; }
      out.push('<div class="tablewrap"><table><thead><tr>' + head.map(c => '<th>' + inlineText(c, base) + '</th>').join('') + '</tr></thead><tbody>' +
        rows.map(r => '<tr>' + head.map((_, k) => '<td>' + inlineText(r[k] || '', base) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^\s*>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
      out.push('<blockquote>' + buf.map(b => inlineText(b, base)).join('<br>') + '</blockquote>');
      continue;
    }
    const ul = /^\s*[-*+]\s+/.test(line);
    const ol = /^\s*\d+[.)]\s+/.test(line);
    if (ul || ol) {
      const ordered = ol;
      const items = [];
      while (i < lines.length) {
        const m = ordered ? /^\s*\d+[.)]\s+(.*)$/.exec(lines[i]) : /^\s*[-*+]\s+(.*)$/.exec(lines[i]);
        if (m) { items.push(m[1]); i++; continue; }
        if (lines[i].trim() && /^\s{2,}/.test(lines[i]) && items.length) {
          items[items.length - 1] += ' ' + lines[i].trim(); i++; continue;
        }
        break;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push('<' + tag + '>' + items.map(it => '<li>' + inlineText(it, base) + '</li>').join('') + '</' + tag + '>');
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() &&
      !/^#{1,6}\s+/.test(lines[i]) && !/^```/.test(lines[i].trim()) &&
      !/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(lines[i]) && !/^\s*>\s?/.test(lines[i]) &&
      !/^\s*[-*+]\s+/.test(lines[i]) && !/^\s*\d+[.)]\s+/.test(lines[i]) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1]))) {
      buf.push(lines[i].trim());
      i++;
    }
    if (!buf.length) { out.push('<p>' + esc(line.trim()) + '</p>'); i++; continue; }
    out.push('<p>' + inlineText(buf.join(' '), base) + '</p>');
  }
  return out.join('');
}

/* ---------- data ---------- */
const P = data.priorities || {};
const ranked = Array.isArray(P.ranked) ? P.ranked.filter(Boolean) : [];
const leads = Array.isArray(data.leads) ? data.leads.filter(Boolean) : [];
const pages = data.pages || {};
const pagePaths = Object.keys(pages).sort();
const slugOf = challenge => String(challenge ?? '').replace(/\//g, '-').toLowerCase();
const briefPath = challenge => 'briefs/' + slugOf(challenge) + '.md';
const catsOf = row => {
  const c = row && row.capability ? row.capability.categories : null;
  return Array.isArray(c) ? c.filter(Boolean) : [];
};
const overviewPaths = pagePaths.filter(p => p.startsWith('overview/') && p.endsWith('.md'));

const index = new Map();
const record = (kind, id, fields, sub) => {
  const r = Object.assign({kind, id, key: kind + '/' + id, sub}, fields);
  index.set(r.key, r);
  return r;
};
// An editorial selection has narrower scope than the platform index.
const selection = data.selection;
const selected = new Map((selection?.tracks || []).map(t => [t.challenge, t]));
const fallback = row => selected.get(row.challenge)?.allocation_row === null;
const rewardValue = (row, value) => value + (fallback(row) ? ' (default)' : '');
const scopeLine = selection
  ? fmt(ranked.length) + ' selected challenges out of ' + fmt(selection.open_challenges) +
    ' open at capture. Ranks compare only this selection. The index covers ' +
    fmt(selection.platform_challenges) + ' challenges. A default means the weekly report omitted the row.'
  : 'Check the briefs and reward data before using these priorities.';
const rankedSlugs = new Set();
for (const row of ranked) {
  const slug = slugOf(row.challenge);
  rankedSlugs.add(slug);
  record('c', slug, {
    title: row.title || row.challenge, challenge: row.challenge, slug,
    rank: row.rank, priority: row.priority, rationale: row.rationale || '',
    categories: catsOf(row), row, brief: pages[briefPath(row.challenge)] || ''
  }, (selection ? 'Selection rank ' : 'Rank ') + (row.rank != null ? row.rank : '—') + ' · priority ' + num(row.priority, 2));
}
for (const p of pagePaths) {
  if (!p.startsWith('briefs/') || !p.endsWith('.md')) continue;
  const slug = p.slice('briefs/'.length, -3);
  if (rankedSlugs.has(slug)) continue;
  const meta = fm(pages[p]);
  const title = String(meta.title || slug).replace(/^Brief:\s*/i, '');
  record('c', slug, {
    title, challenge: slug, slug, rank: null, priority: null, rationale: '',
    categories: [], row: null, brief: pages[p]
  }, 'Brief');
}
for (const l of leads) {
  record('q', l.id, {
    title: l.title || l.id, state: l.state || '', hypothesis: l.hypothesis || '',
    test: l.test_protocol || '', obligation: l.proof_or_resource_obligation || '',
    stop: l.stop_criteria || '', cites: Array.isArray(l.cites) ? l.cites : [],
    subs: Array.isArray(l.submissions) ? l.submissions : [],
    concepts: Array.isArray(l.concepts) ? l.concepts : [],
    page: pages['leads/' + l.id + '.md'] || ''
  }, l.state || 'lead');
}
for (const p of pagePaths) {
  if (p.startsWith('briefs/') || p.startsWith('leads/')) continue;
  const meta = fm(pages[p]);
  const title = meta.title || (p === 'README.md' ? 'README' : p === 'COMMONS.md' ? 'COMMONS' : p);
  record('p', p, { title, path: p, body: pages[p] || '' }, p.startsWith('overview/') ? 'Overview' : 'Document');
}
const records = Array.from(index.values());
const rtype = r => r.kind === 'c' ? 'Challenge' : r.kind === 'q' ? 'Open lead' : r.sub;
const count = n => n + (n === 1 ? ' record' : ' records');

/* ---------- shared helpers ---------- */
const menu = items => {
  const list = (items || []).filter(Boolean);
  return list.length ? '<div class="menu">' + list.join('') + '</div>' : '';
};
const route = (url, title, desc) => '<a class="route" href="' + esc(url) + '"><span><strong>' + esc(title) + '</strong><span class="muted">' + esc(desc) + '</span></span></a>';
const routes = arr => menu((arr || []).filter(Boolean).map(r => route('#' + r.key, r.title, r.sub)));
const para = (title, body) => body ? '<h3>' + esc(title) + '</h3><p>' + esc(body) + '</p>' : '';
const section = (title, list) => {
  const arr = (list || []).filter(Boolean);
  return arr.length ? '<h2>' + esc(title) + '</h2>' + routes(arr) : '';
};
const actions = arr => '<div class="actions">' + arr.filter(Boolean).join('') + '</div>';
const stat = (field, value) => '<div><span>' + esc(field) + '</span><b>' + esc(value) + '</b></div>';
const foot = () => '<footer class="foot"><p>This site is a generated reading aid, not signed content: nothing here is evidence — the signed edition is. Independent, AI-assisted editorial synthesis over a captured platform snapshot. Data captured ' + esc(data.snapshot) + '. Rankings and reward shares can change; check ' + link('https://yukon.org', 'Yukon') + ' for current results.</p><p>' +
  'Edition ' + esc(code) + ' · approval ' + esc(short(data.approval)) + ' · inventory ' + esc(short(String(data.inventory || '').slice(7))) + '</p>' +
  '<details class="release"><summary>Verify this edition</summary><p>Start with the ' +
  link(gh + '/tree/edition-' + code, 'store at edition-' + code) + ' and compare ' +
  link(gh + '/tree/wiki-' + code, 'wiki-' + code) + ' against the authorized inventory. ' +
  'In a trusted store checkout, compare the verified edition and inventory with the identifiers below.</p>' +
  '<p class="ident">commons verify ' + esc(data.approval) + '</p>' +
  '<p class="ident">Edition ' + esc(data.digest) + '</p><p class="ident">Inventory ' + esc(data.inventory) + '</p>' +
  '<p>' + link('#commons', 'Verification and citation') + link(gh + '/issues/new', 'Report a correction ↗') +
  '</p></details><p>' +
  link(gh, 'Store ↗') + link(gh + '/tree/edition-' + code, 'Signed edition ↗') + link(gh + '/tree/wiki-' + code, 'Wiki ↗') + link(wiki + 'COMMONS.md', 'Evidence boundaries ↗') + '</p></footer>';

const option = ([value, name]) => '<option value="' + esc(value) + '">' + esc(name) + '</option>';
const catsList = Array.from(new Set(ranked.flatMap(r => catsOf(r)))).sort();
el('kind').innerHTML = [['', 'All records'], ['c', 'Challenges'], ['q', 'Leads'], ['p', 'Overview & docs']].map(option).join('');
el('cat').innerHTML = [['', 'All categories']].concat(catsList.map(c => [c, c])).map(option).join('');

/* ---------- search / filter ---------- */
const active = () => location.hash === '#article' ? 'home' : location.hash.slice(1) || 'home';
const matches = (r, k, c, terms) =>
  (!k || r.kind === k) &&
  (!c || (r.categories || []).includes(c)) &&
  terms.every(w => norm([r.title, r.challenge || '', r.rationale || '', r.hypothesis || '', r.id, r.state || '', r.sub || '', (r.categories || []).join(' ')].join(' ')).includes(w));

function filter() {
  const k = el('kind').value || '', c = el('cat').value || '';
  const terms = norm(el('search').value || '').split(/\s+/).filter(Boolean);
  const hits = records.filter(r => matches(r, k, c, terms));
  el('count').textContent = count(hits.length);
  el('list').innerHTML = hits.map(r => '<a class="entry" id="result-' + esc(r.key.replace(/[^a-z0-9]+/gi, '-')) + '" href="#' + esc(r.key) + '"><span class="meta"><span>' + esc(rtype(r)) + '</span><span>' + esc(r.sub || '') + '</span></span><strong>' + esc(r.title) + '</strong></a>').join('') ||
    '<p class="empty">Nothing matches. Try a shorter term or Reset.</p>';
  highlight();
}

function highlight() {
  const key = active();
  el('list').querySelectorAll('.entry').forEach(a => {
    const on = a.getAttribute('href') === '#' + key;
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
}

const mobile = matchMedia('(max-width:775px)');
function browse(open, focus = false) {
  document.body.classList.toggle('open', open);
  el('libraryBtn').setAttribute('aria-expanded', String(open));
  if (open && focus) el('search').focus();
}
function reset(kind = '') {
  el('kind').value = kind;
  el('cat').value = '';
  el('search').value = '';
  filter();
  browse(true);
}

/* ---------- views ---------- */
function challengeLink(row, slug) {
  const title = row.title || row.challenge;
  return link('#c/' + slug, title) + (title === row.challenge ? '' :
    '<div class="muted">' + esc(row.challenge) + '</div>');
}
function topTable() {
  if (!ranked.length) return '<p class="sidenote">No ranked challenges in this edition.</p>';
  const rows = ranked.slice(0, 10).map(row => {
    const slug = slugOf(row.challenge), act = row.activity || {}, rew = row.reward || {};
    return '<tr><td class="num">' + esc(row.rank != null ? row.rank : '—') + '</td><td>' + challengeLink(row, slug) + '</td><td class="num">' + esc(num(row.priority, 2)) + '</td><td class="num">' + esc(fmtv(act.subs_7d)) + '</td><td class="num">' + esc(pct(act.accept_rate)) + '</td><td class="num">' + esc(rewardValue(row, share(rew.share))) + '</td></tr>';
  }).join('');
  return '<div class="tablewrap"><table><caption>Top priorities at ' + esc(data.snapshot) + '</caption><thead><tr><th class="num">Rank</th><th>Challenge</th><th class="num">Priority</th><th class="num">7d subs</th><th class="num">Accepted / judged</th><th class="num">Point share</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
}

function home() {
  const nav = [['challenges', fmt(ranked.length) + ' ranked challenges'], ['leads', fmt(leads.length) + ' open leads'], ['overview', fmt(overviewPaths.length) + ' overview pages'], ['commons', 'Commons & README']];
  const md = pages['overview/00-platform-state.md'] ? renderMd(pages['overview/00-platform-state.md'], 'overview/00-platform-state.md') : '';
  const start = menu([
    route('#challenges', 'Browse the ranked challenges', 'Priority, activity, categories and per-challenge briefs.'),
    route('#leads', 'Read the coordination leads', 'What to test next, proof obligations and stop criteria.'),
    route('#p/overview/02-todays-priorities.md', "Today's priorities", 'Ranked recommendations with reward-aware rationale.'),
    route('#p/overview/01-reward-economics.md', 'Reward economics', 'How to read the weekly allocation report.'),
    route('#commons', 'Commons & README', 'Evidence boundaries, datasets and citation.')
  ]);
  return '<div class="welcome"><div class="eyebrow">Cross-challenge guide · Edition ' + esc(code) + '</div><h1>What should a solver work on today?</h1>' +
    '<p class="lede">' + esc(scopeLine) + ' Capture started ' + esc(stamp(data.snapshot)) + ' UTC. Recheck closing times and weekly allocations on Yukon.</p></div>' +
    '<div class="navlinks">' + nav.map(([view, label]) => '<button data-view="' + esc(view) + '">' + esc(label) + '</button>').join('') + '</div>' +
    '<h2>Top priorities</h2>' + topTable() +
    '<h2>Where to start</h2>' + start +
    '<h2>Platform state</h2>' + md;
}

function challenges() {
  const anyStatus = ranked.some(row => row.status != null || row.tracks_open != null);
  const rows = ranked.map(row => {
    const slug = slugOf(row.challenge), act = row.activity || {}, rew = row.reward || {};
    const status = row.status != null ? fmtAny(row.status) : (row.tracks_open != null ? fmtAny(row.tracks_open) + ' tracks open' : '');
    return '<tr><td class="num">' + esc(row.rank != null ? row.rank : '—') + '</td><td>' + challengeLink(row, slug) + '</td><td class="num">' + esc(num(row.priority, 2)) + '</td>' +
      (anyStatus ? '<td>' + (status ? '<span class="badge">' + esc(status) + '</span>' : '—') + '</td>' : '') +
      '<td>' + esc(catsOf(row).join(', ') || '—') + '</td><td class="num">' + esc(fmtv(act.subs_7d)) + '</td><td class="num">' + esc(pct(act.accept_rate)) + '</td><td class="num">' + esc(rewardValue(row, share(rew.share))) + '</td></tr>';
  }).join('');
  const head = '<thead><tr><th class="num">Rank</th><th>Challenge</th><th class="num">Priority</th>' +
    (anyStatus ? '<th>Status</th>' : '') +
    '<th>Categories</th><th class="num">7d subs</th><th class="num">Accepted / judged</th><th class="num">Point share</th></tr></thead>';
  const table = ranked.length
    ? '<div class="tablewrap"><table><caption>' + fmt(ranked.length) + ' ranked challenges at ' + esc(data.snapshot) + '</caption>' + head + '<tbody>' + rows + '</tbody></table></div>'
    : '<p class="sidenote">No ranked challenges in this edition.</p>';
  const others = records.filter(r => r.kind === 'c' && r.rank == null);
  return '<p class="lede">' + esc(scopeLine) + '</p><p>Priority = 100 × weighted sum of opportunity, momentum, tractability, fit and urgency. Reward shares are provisional until days settle.</p>' +
    actions([...(selection ? [link(wiki + 'data/selection.json', 'Selection and allocations ↗')] : []), link(wiki + 'data/priorities.json', 'Raw priorities (JSON) ↗'), link('#p/overview/02-todays-priorities.md', "Today's priorities ↗"), link('#p/overview/01-reward-economics.md', 'Reward economics ↗')]) +
    table +
    (others.length ? section('Other tracked challenges (' + others.length + ' briefs)', others) : '');
}

function factorStats(f) {
  f = f || {};
  return ['opportunity', 'momentum', 'tractability', 'fit', 'urgency']
    .map(k => stat(k, num(f[k], 2))).join('');
}

const signalsBlock = v => {
  if (v == null) return '';
  if (Array.isArray(v)) return '<ul>' + v.map(x => '<li>' + esc(fmtAny(x)) + '</li>').join('') + '</ul>';
  if (typeof v === 'object') return '<ul>' + Object.keys(v).map(k => '<li><b>' + esc(k) + '</b>: ' + esc(fmtAny(v[k])) + '</li>').join('') + '</ul>';
  return '<p>' + esc(String(v)) + '</p>';
};

function challenge(r) {
  const row = r.row;
  const base = briefPath(r.challenge);
  if (!row) {
    const md = r.brief || '';
    return actions([link(wiki + base, 'Wiki brief ↗'), link('#challenges', 'All challenges →')]) +
      '<p class="sidenote">This edition lists this challenge without a rank.</p>' +
      (md ? renderMd(md, base) : '<p class="sidenote">No brief page in this edition.</p>');
  }
  const f = row.factors || {}, act = row.activity || {}, rew = row.reward || {}, cap = row.capability || {};
  const board = selected.get(row.challenge);
  const coverage = row.signals?.solvers_coverage;
  const boardValue = board ? fmtv(board.all_time_leaderboard_rows) +
    (coverage === 'unknown' ? ' (solver count unknown)' : '') : '';
  const panel = '<div class="stats">' +
      stat(selection ? 'Rank in selection' : 'Rank', row.rank != null ? '#' + row.rank : '—') +
      stat('Priority', num(row.priority, 2)) +
      stat('7d submissions', fmtv(act.subs_7d)) +
      stat('Accepted / judged', pct(act.accept_rate)) +
      stat('Untouched tracks', fmtv(act.untouched_tracks)) +
      stat('Weekly contributors', rewardValue(row, fmtv(act.contributors))) +
      (selection ? stat('Leaderboard entries', boardValue) : stat('Solvers all-time', fmtv(act.solvers_all_time))) +
      (row.status != null ? stat('Status', fmtAny(row.status)) : '') +
    '</div>' +
    '<h3>Factors</h3><div class="stats">' + factorStats(f) + '</div>' +
    '<h3>Reward</h3>' +
    (fallback(row) ? '<p>No allocation row appeared in the weekly report. Zero is a display default for this track. The report gives no contributor count or E/D for it.</p>' : '') +
    '<div class="stats">' + stat('Weekly points', rewardValue(row, fmtAny(rew.weekly_points))) +
    stat('Point share', rewardValue(row, share(rew.share))) +
    stat('E/D', rewardValue(row, fmtAny(rew.e_over_d))) + '</div>' +
    '<h3>Capability</h3><div class="stats">' + stat('GPU required', cap.gpu_required == null ? '—' : (cap.gpu_required ? 'yes' : 'no')) + stat('Categories', catsOf(row).join(', ') || '—') + '</div>' +
    para('Rationale', row.rationale || '') +
    (row.signals != null ? '<h3>Signals</h3>' + signalsBlock(row.signals) : '') +
    (row.evaluator != null ? '<h3>Evaluator</h3>' + signalsBlock(row.evaluator) : '');
  const md = r.brief || pages[base] || '';
  return actions([link(wiki + base, 'Wiki brief ↗'), link('#challenges', 'All challenges →')]) +
    panel +
    (md ? '<h2>Brief</h2>' + renderMd(md, base) : '<p class="sidenote">No brief page in this edition.</p>');
}

function leadsView() {
  if (!leads.length) return '<p class="sidenote">No open leads in this edition.</p>';
  const rows = leads.map(l => '<tr><td>' + link('#q/' + l.id, l.title || l.id) + '</td><td><span class="badge' + (l.state === 'active-lead' ? '' : ' warn') + '">' + esc(l.state || 'lead') + '</span></td><td>' + esc(l.hypothesis || '') + '</td></tr>').join('');
  return '<p class="lede">Coordination leads are testable proposals, never official scores. Each carries a hypothesis, a test protocol, a proof or resource obligation and stop criteria.</p>' +
    actions([link(wiki + 'data/leads.json', 'Raw leads (JSON) ↗')]) +
    '<div class="tablewrap"><table><caption>' + fmt(leads.length) + ' open leads at ' + esc(data.snapshot) + '</caption><thead><tr><th>Lead</th><th>State</th><th>Hypothesis</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
}

function lead(r) {
  const base = 'leads/' + r.id + '.md';
  const meta = '<div class="stats">' +
      stat('State', r.state || '—') +
      stat('Cites', fmt((r.cites || []).length)) +
      stat('Submissions', fmt((r.subs || []).length)) +
      stat('Concepts', fmt((r.concepts || []).length)) +
    '</div>' +
    actions([link(wiki + base, 'Wiki entry ↗'), link('#leads', 'All leads →')]) +
    para('Hypothesis', r.hypothesis) + para('Test protocol', r.test) +
    para('Proof or resource obligation', r.obligation) + para('When to stop', r.stop);
  const md = r.page || pages[base] || '';
  return '<p class="lede">' + esc(r.hypothesis) + '</p>' +
    '<p><span class="badge' + (r.state === 'active-lead' ? '' : ' warn') + '">' + esc(r.state || 'lead') + '</span></p>' +
    meta + (md ? renderMd(md, base) : '<p class="sidenote">No lead page in this edition.</p>');
}

function overviewView() {
  const list = records.filter(r => r.kind === 'p' && r.path.startsWith('overview/'));
  if (!list.length) return '<p class="sidenote">No overview pages in this edition.</p>';
  const intro = selection ? scopeLine : 'Read the platform snapshot, weekly rewards and priority method.';
  return '<p class="lede">' + esc(intro) + '</p>' +
    menu(list.map(r => route('#' + r.key, r.title, r.sub + ' · ' + r.path)));
}

function pageView(r) {
  const base = r.path;
  const back = base.startsWith('overview/') ? link('#overview', 'All overview pages →') : link('#commons', 'Commons & README →');
  return actions([link(wiki + base, 'Wiki page ↗'), back]) + renderMd(r.body, base);
}

function commons() {
  const readme = pages['README.md'] ? renderMd(pages['README.md'], 'README.md') : '';
  const comm = pages['COMMONS.md'] ? renderMd(pages['COMMONS.md'], 'COMMONS.md') : '';
  return '<p class="lede">What is signed, what is captured, and what is not claimed. This site is a rendering layer over the signed wiki tree.</p>' +
    actions([link(wiki + 'COMMONS.md', 'COMMONS.md ↗'), link(wiki + 'README.md', 'README.md ↗')]) +
    (comm ? '<h2>COMMONS</h2>' + comm : '') +
    (readme ? '<h2>README</h2>' + readme : '');
}

/* ---------- router ---------- */
function show(moveFocus = true) {
  const key = active();
  browse(false);
  const r = index.get(key);
  const trail = key === 'home' ? '' : actions([link('#home', '← Overview'), r ? '<button id="browseType">Browse this category</button>' : '']);
  let article;
  if (r) {
    if (r.kind === 'c') {
      article = '<div class="eyebrow">Challenge · Edition ' + esc(code) + '</div><h1>' + esc(r.title) + '</h1>' + challenge(r);
    } else if (r.kind === 'q') {
      article = '<div class="eyebrow">Open lead · Edition ' + esc(code) + '</div><h1>' + esc(r.title) + '</h1>' + lead(r);
    } else {
      article = '<div class="eyebrow">' + esc(r.path.startsWith('overview/') ? 'Overview' : 'Document') + ' · Edition ' + esc(code) + '</div><h1>' + esc(r.title) + '</h1>' + pageView(r);
    }
  } else if (key === 'home') article = home();
  else if (key === 'challenges') article = '<div class="eyebrow">Catalog · Edition ' + esc(code) + '</div><h1>Ranked challenges</h1>' + challenges();
  else if (key === 'leads') article = '<div class="eyebrow">Coordination · Edition ' + esc(code) + '</div><h1>Open leads</h1>' + leadsView();
  else if (key === 'overview') article = '<div class="eyebrow">Overview · Edition ' + esc(code) + '</div><h1>Overview pages</h1>' + overviewView();
  else if (key === 'commons') article = '<div class="eyebrow">Commons · Edition ' + esc(code) + '</div><h1>Commons &amp; README</h1>' + commons();
  else article = '<h1>Record unavailable</h1><p>Try a different identifier, or check the edition of the link.</p>';
  el('view').innerHTML = trail + article + foot();
  if (el('browseType')) el('browseType').onclick = () => reset(r ? r.kind : '');
  const label = r ? r.title : key === 'home' ? '' : key === 'challenges' ? 'Ranked challenges' : key === 'leads' ? 'Open leads' : key === 'overview' ? 'Overview pages' : key === 'commons' ? 'Commons & README' : '';
  document.title = (label ? label + ' · ' : '') + (data.title || 'Yukon Solver Guide') + ' research library · ' + code;
  if (key === 'home') {
    el('view').querySelectorAll('[data-view]').forEach(b => {
      b.onclick = () => { location.hash = '#' + b.dataset.view; };
    });
  }
  highlight();
  el('article').scrollTop = 0;
  if (moveFocus) el('article').focus({preventScroll: true});
}

// This hash router owns the current record. Skip navigation moves focus only.
el('skipReading').addEventListener('click', event => {
  event.preventDefault();
  browse(false);
  el('article').focus();
});

el('search').addEventListener('input', filter);
el('kind').addEventListener('change', filter);
el('cat').addEventListener('change', filter);
el('clear').addEventListener('click', () => reset());
el('libraryBtn').addEventListener('click', () => browse(!document.body.classList.contains('open'), true));
window.addEventListener('keydown', e => {
  const ae = document.activeElement || {};
  if (e.key === '/' && !/input|select|textarea/i.test(ae.tagName || '')) {
    e.preventDefault();
    browse(true, true);
  }
});
window.addEventListener('hashchange', show);
filter();
show(false);
})();
