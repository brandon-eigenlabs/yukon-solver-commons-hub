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
    focus() {},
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

go('home', 'home', ['What should a solver work on today?', 'Top priorities', 'commit.golf', 'Platform State', 'generated reading aid', 'nothing here is evidence']);
go('challenges', 'challenges', ['Ranked challenges', 'commit.golf', 'eigenlabs/commit-golf', 'Priority', 'cryptography']);
go('challenge detail', 'c/eigenlabs-commit-golf', ['commit.golf', 'Factors', 'Rationale', 'Capability', 'Brief', 'eigenlabs/commit-golf', 'Priority', 'https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-001/README.md']);
go('leads', 'leads', ['Open leads', 'active-lead', 'crowded-enter-eigenlabs-mlxfast-qwen4-35b-a3b']);
go('lead detail', 'q/crowded-enter-eigenlabs-mlxfast-qwen4-35b-a3b', ['Hypothesis', 'Test protocol', 'Proof or resource obligation', 'Stop criteria', 'active-lead']);
go('overview list', 'overview', ['Overview pages', 'Platform State', 'Reward Economics']);
go('overview page', 'p/overview/01-reward-economics.md', ['Reward Economics', 'Allocation by challenge', 'weight', 'https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-001/overview/02-todays-priorities.md']);
go('todays priorities page', 'p/overview/02-todays-priorities.md', ['Today&#39;s Priorities', 'commit.golf', 'Why (top 8)']);
go('commons', 'commons', ['COMMONS', 'Self-Review', 'Yukon Solver Guide', 'Cite this hub']);
go('readme page', 'p/README.md', ['Yukon Solver Guide', 'Read in this order']);

// catalog list + filters
try {
  if (!(list.innerHTML || '').includes('commit.golf')) throw new Error('catalog list missing ranked challenge');
  const search = document.getElementById('search');
  const kind = document.getElementById('kind');
  const cat = document.getElementById('cat');
  if (!(kind.innerHTML || '').includes('Challenges') || !(cat.innerHTML || '').includes('cryptography')) {
    throw new Error('filter selects not populated');
  }
  kind.value = 'q';
  kind.dispatch('change');
  const cnt = document.getElementById('count').textContent;
  if (cnt !== String(data.leads.length) + ' records') throw new Error('kind filter count was "' + cnt + '"');
  kind.value = '';
  search.value = 'commit';
  search.dispatch('input');
  if (!(list.innerHTML || '').includes('commit.golf')) throw new Error('search did not find commit.golf');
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

if (failures.length) {
  console.log('\nSMOKE FAILED: ' + failures.join(', '));
  process.exit(1);
}
console.log('\nSMOKE PASSED: all views');
