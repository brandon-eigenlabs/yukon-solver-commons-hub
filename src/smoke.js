'use strict';
/* Node DOM-shim smoke test for the built Yukon Solver Guide reader (no browser). */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = process.argv[2] || path.join(__dirname, '..', 'editions', '001', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const dataM = /<script id="data" type="application\/json">([\s\S]*?)<\/script>/.exec(html);
if (!dataM) { console.error('FAIL: data script not found in ' + htmlPath); process.exit(1); }
const jsM = /<script>([\s\S]*?)<\/script>\s*<\/body>/.exec(html);
if (!jsM) { console.error('FAIL: library script not found in ' + htmlPath); process.exit(1); }

function makeEl(id) {
  const attrs = {};
  const classes = new Set();
  const listeners = {};
  return {
    id: id, innerHTML: '', textContent: '', value: '', scrollTop: 0, style: {}, dataset: {},
    addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
    removeEventListener() {},
    dispatch(ev, obj) { (listeners[ev] || []).forEach(fn => fn(obj || {})); },
    querySelectorAll() { return []; },
    querySelector() { return null; },
    getAttribute(k) { return k in attrs ? attrs[k] : null; },
    setAttribute(k, v) { attrs[k] = String(v); },
    removeAttribute(k) { delete attrs[k]; },
    focus() { document.activeElement = this; },
    click() {},
    classList: {
      add(c) { classes.add(c); },
      remove(c) { classes.delete(c); },
      toggle(c, on) { if (on === undefined) { classes.has(c) ? classes.delete(c) : classes.add(c); } else if (on) classes.add(c); else classes.delete(c); },
      contains(c) { return classes.has(c); }
    }
  };
}

const elements = new Map();
const bodyEl = makeEl('body');
const document = {
  title: '',
  body: { classList: bodyEl.classList },
  activeElement: { tagName: 'BODY' },
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, makeEl(id));
    return elements.get(id);
  }
};
const dataEl = makeEl('data');
dataEl.textContent = dataM[1];
elements.set('data', dataEl);

const location = { hash: '' };
const winListeners = {};
const window = {
  addEventListener(ev, fn) { (winListeners[ev] = winListeners[ev] || []).push(fn); }
};
const sandbox = {
  document, window, location,
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  console, JSON, Math, Date, Number, String, Array, Object, Set, Map, RegExp,
  Boolean, isNaN, parseInt, parseFloat, encodeURIComponent, decodeURIComponent
};
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
try {
  vm.runInContext(jsM[1], sandbox, { filename: 'library.js' });
} catch (e) {
  console.error('FAIL: library.js threw at init: ' + (e && e.stack || e));
  process.exit(1);
}

const data = JSON.parse(dataM[1]);
// Data-derived needles: the smoke test must pass for ANY edition, not just 001.
const code = data.edition;
const wikiBase = 'https://github.com/' + data.repo + '/blob/wiki-' + code + '/';
const ranked = data.priorities.ranked || [];
const top = ranked[0] || {challenge: 'none', title: 'none'};
const topName = top.challenge;
const topTitle = top.title || top.challenge;
const topSlug = String(top.challenge).replace(/\//g, '-').toLowerCase();
const topTail = String(top.challenge).split('/').pop();
const lead0 = (data.leads || [])[0] || {id: 'none', state: 'active-lead'};
const cats = [];
for (const r of ranked) for (const c of (r.capability && r.capability.categories) || []) if (!cats.includes(c)) cats.push(c);
const cat0 = cats[0] || '';
const view = document.getElementById('view');
const list = document.getElementById('list');
const failures = [];

function nav(hash) {
  location.hash = hash.startsWith('#') ? hash : '#' + hash;
  (winListeners['hashchange'] || []).forEach(fn => fn({}));
}
function go(name, hash, needles) {
  try {
    nav(hash);
    const out = view.innerHTML || '';
    const missing = [];
    if (!out || out.length < 50) missing.push('non-empty innerHTML');
    for (const n of needles) if (!out.includes(n)) missing.push('"' + n + '"');
    if (out.includes('Record unavailable')) missing.push('no "Record unavailable"');
    if (missing.length) {
      console.log('FAIL ' + name + ' (#' + hash + '): missing ' + missing.join(', '));
      failures.push(name);
    } else {
      console.log('PASS ' + name + ' (#' + hash + ', ' + out.length + ' chars)');
    }
  } catch (e) {
    console.log('FAIL ' + name + ' (#' + hash + '): threw ' + (e && e.stack || e));
    failures.push(name);
  }
}

// initial render (library runs show() on load)
try {
  const out = view.innerHTML || '';
  if (!out || out.length < 50) throw new Error('empty initial view');
  console.log('PASS initial render (' + out.length + ' chars)');
} catch (e) {
  console.log('FAIL initial render: ' + e.message);
  failures.push('initial');
}

go('home', 'home', ['What should a solver work on today?', 'Top priorities', 'Platform State', 'generated reading aid', 'nothing here is evidence']);
go('challenges', 'challenges', ['Ranked challenges', topTitle, 'Priority']);
go('challenge detail', 'c/' + topSlug, [topTitle, 'Factors', 'Rationale', 'Capability', 'Brief', 'Priority', wikiBase + 'README.md']);
go('leads', 'leads', ['Open leads', lead0.id]);
go('lead detail', 'q/' + lead0.id, ['Hypothesis', 'Test protocol', 'Proof or resource obligation', 'Stop criteria']);
go('overview list', 'overview', ['Overview pages', 'Platform State', 'Reward Economics']);
go('overview page', 'p/overview/01-reward-economics.md', ['Reward Economics', 'weight', wikiBase + 'overview/02-todays-priorities.md']);
go('todays priorities page', 'p/overview/02-todays-priorities.md', ['Priorities', data.selection ? 'Why these tracks' : 'Why (top 8)']);
go('commons', 'commons', ['COMMONS', 'Yukon Solver Guide', 'Cite this hub']);
go('readme page', 'p/README.md', ['Yukon Solver Guide']);

if (data.selection) {
  function exclude(label, forbidden) {
    const html = view.innerHTML || '';
    if (forbidden.some(term => html.toLowerCase().includes(term))) failures.push(label);
  }
  function scope(label, hasTable = true) {
    exclude(label + ' selection or reward claim', [
      'rankable', 'platform-wide', 'ranked platform priorities', 'platform-level notes',
      'points concentrate', 'points proportional', 'points ∝', 'proportional to e/d'
    ]);
    if (!hasTable) return;
    const count = data.selection.tracks.filter(t => t.allocation_row === null).length;
    if (((view.innerHTML || '').match(/0[.]0% [(]default[)]/g) || []).length !== count)
      failures.push(label + ' allocation defaults');
  }
  const selectionSize = ranked.length + ' selected challenges out of ' + data.selection.open_challenges + ' open at capture';
  go('rank scope', 'home', [selectionSize, 'How to read the weekly allocation report.', 'Verify this edition', 'commons verify ' + data.approval, 'Edition ' + data.digest, 'Inventory ' + data.inventory]);
  scope('home');
  go('direct article anchor', 'article', [selectionSize, 'Verify this edition']);
  go('overview scope', 'overview', [selectionSize, 'Ranks compare only this selection', 'The index covers ' + data.selection.platform_challenges + ' challenges.']);
  scope('overview', false);
  go('allocation evidence', 'challenges', ['Ranks compare only this selection', wikiBase + 'data/selection.json']);
  scope('challenges');
  const selected = new Set(ranked.map(r => r.challenge));
  for (const [name, state] of Object.entries(data.selection.challenge_status)) {
    if (state !== 'open' || selected.has(name)) continue;
    const slug = name.replace(/\//g, '-').toLowerCase();
    go('status only ' + slug, 'c/' + slug, ['This edition lists this challenge without a rank.']);
    exclude('unranked ' + slug, ['rankable', 'rank in selection']);
  }
  for (const t of data.selection.tracks) {
    const slug = t.challenge.replace(/\//g, '-').toLowerCase();
    const expected = ['Rank in selection', 'Leaderboard entries', 'Weekly contributors'];
    if (t.allocation_row === null) expected.push('No allocation row', '0 (default)');
    const unknown = !t.all_time_leaderboard_rows && t.outcomes.accepted > 0;
    if (unknown) expected.push('(solver count unknown)');
    go('selected brief ' + slug, 'c/' + slug, expected);
    if (t.allocation_row !== null) exclude('explicit row ' + slug, ['(default)', 'no allocation row']);
    if (!unknown) exclude('known coverage ' + slug, ['(solver count unknown)']);
  }
}

// catalog list + filters
try {
  if (!(list.innerHTML || '').includes(topTitle)) throw new Error('catalog list missing top ranked challenge');
  const search = document.getElementById('search');
  const kind = document.getElementById('kind');
  const cat = document.getElementById('cat');
  if (!(kind.innerHTML || '').includes('Challenges') || (cat0 && !(cat.innerHTML || '').includes(cat0))) {
    throw new Error('filter selects not populated');
  }
  kind.value = 'q';
  kind.dispatch('change');
  const cnt = document.getElementById('count').textContent;
  if (cnt !== String(data.leads.length) + (data.leads.length === 1 ? ' record' : ' records')) throw new Error('kind filter count was "' + cnt + '"');
  kind.value = '';
  search.value = topTail;
  search.dispatch('input');
  if (!(list.innerHTML || '').includes(topTitle)) throw new Error('search did not find the top challenge');
  console.log('PASS catalog search/filter');
} catch (e) {
  console.log('FAIL catalog search/filter: ' + e.message);
  failures.push('catalog');
} finally {
  const kindEl = document.getElementById('kind');
  const searchEl = document.getElementById('search');
  kindEl.value = '';
  searchEl.value = '';
  try { document.getElementById('clear').dispatch('click'); } catch (e) { /* ignore */ }
}

// every record must render without throwing or falling through to "unavailable"
try {
  const slugs = [];
  const seen = new Set();
  for (const r of (data.priorities.ranked || [])) {
    const s = String(r.challenge).replace(/\//g, '-').toLowerCase();
    if (!seen.has(s)) { seen.add(s); slugs.push(s); }
  }
  for (const p of Object.keys(data.pages || {})) {
    if (p.startsWith('briefs/') && p.endsWith('.md')) {
      const s = p.slice('briefs/'.length, -3);
      if (!seen.has(s)) { seen.add(s); slugs.push(s); }
    }
  }
  const keys = [];
  for (const s of slugs) keys.push('c/' + s);
  for (const l of (data.leads || [])) keys.push('q/' + l.id);
  for (const p of Object.keys(data.pages || {})) {
    if (!p.startsWith('briefs/') && !p.startsWith('leads/')) keys.push('p/' + p);
  }
  for (const k of keys) {
    nav(k);
    const out = view.innerHTML || '';
    if (out.length < 50 || out.includes('Record unavailable')) throw new Error('#' + k + ' failed to render');
  }
  console.log('PASS all ' + keys.length + ' records render');
} catch (e) {
  console.log('FAIL all records: ' + e.message);
  failures.push('all records');
}

try {
  nav('overview');
  const before = view.innerHTML;
  const hash = location.hash;
  const skip = document.getElementById('skipReading');
  skip.focus();
  let prevented = false;
  skip.dispatch('click', {preventDefault() { prevented = true; }});
  if (!html.includes('id="skipReading"') || !prevented ||
      document.activeElement !== document.getElementById('article') ||
      view.innerHTML !== before || location.hash !== hash) throw new Error('skip changed view or lost focus');
  console.log('PASS skip link preserves the record and moves focus');
} catch (e) {
  console.log('FAIL skip link: ' + e.message);
  failures.push('skip link');
}

if (failures.length) {
  console.log('\nSMOKE FAILED: ' + failures.join(', '));
  process.exit(1);
}
console.log('\nSMOKE PASSED: all views');
