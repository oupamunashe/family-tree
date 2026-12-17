import { familyData, DEFAULT_PERSON_ID } from './family-data.js';

/* ═════════════════════════ Settings ═════════════════════════ */
// Light privacy gates, NOT real security: anyone who reads the page source can see these PINs and the data.
const FAMILY_PIN = '1980';
const ADMIN_PIN = '9999';
const KEYS = {
  unlock: 'familyTreeUnlocked', // sessionStorage
  admin: 'familyTreeAdmin', // sessionStorage
  viewer: 'familyTreeViewer', // localStorage: a person id, or "neutral"
  edits: 'familyTreeEdits.v1', // localStorage: admin edits not yet published
};
const LAYOUT = { detailed: { x: 200, y: 150 }, compact: { x: 140, y: 108 } };
const TRANSITION_MS = 650;
const TREE_DEPTH = 6;

// Founding couples. Their descendants get a neutral "line" tag when no one is "viewing as".
// A "minor" line gives way when someone also descends from another founder: Jane Chimvuri's children
// with Aswel Malunga are tagged Dyoko (the father's line), not "Dyoko & Chimvuri".
const FOUNDERS = [
  { line: 'Muchenga', key: 'muchenga', ids: ['g1_vhorogonya', 'g1_azhuwana'] },
  { line: 'Dyoko', key: 'dyoko', ids: ['g1_muzungu', 'g1_stanya'] },
  { line: 'Chimvuri', key: 'chimvuri', ids: ['g0_chimvuri_father', 'g1_chimvuri', 'g1_kutsenga'], minor: true },
  // Paida's family. Minor, so Oupa and Paida's children stay tagged with the Muchenga line.
  { line: 'Chimbani Moyo', key: 'chimbani', ids: ['g3_weddington', 'g3_vimbai'], minor: true },
  // Stanley Ngwadzai's family. Minor, so his children with Diana Muchenga stay tagged with the Muchenga line.
  { line: 'Matara', key: 'matara', ids: ['g3_charles_matara', 'g3_janet_duma'], minor: true },
];
// Parents whose children's birth order isn't known. Their children get no "older/younger" labels,
// no elder/younger Shona titles and no "second child" wording. The order of the list is kept as written.
const BIRTH_ORDER_UNKNOWN = new Set(['g0_chimvuri_father']);
// The "Roots" menu lists every family name in the tree, A–Z, worked out from people's names (see surnameRoots).
// A name's last word is its surname. Words listed here also count when they sit inside a name:
// "Weddington Chimbani Moyo" belongs to both the Chimbani and the Moyo families.
const INNER_SURNAMES = new Set(['Chimbani']);
// "Gogo aZhuwana", "Mai Stella", "Sekuru Tom": a title plus a first name, so no surname. ("Sekuru Chimvuri"
// still counts, because Chimvuri is a surname elsewhere in the tree.)
const NAME_TITLES = /^(Sekuru|Gogo|Mbuya|Mai|Amai|Baba|Tete)$/i;
// A man who married in and is recorded by one name ("Njanje", "Mateaus") is known by his surname, so that
// name becomes a family too. List here any such one-word name that is really a first name.
const NOT_SURNAMES = new Set(['James']);
const SIDE_LABEL = { paternal: 'Paternal', maternal: 'Maternal', both: 'Both sides' };

/* ═════════════════════════ Small helpers ═════════════════════════ */
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const isDesktop = () => window.matchMedia('(min-width: 900px)').matches;
const store = {
  get(area, k) { try { return window[area].getItem(k); } catch { return null; } },
  set(area, k, v) { try { window[area].setItem(k, v); } catch { /* private mode: lasts this page only */ } },
  del(area, k) { try { window[area].removeItem(k); } catch { /* ignore */ } },
};

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.hidden = true), 2400);
}

/* ═════════════════════════ Data: merge edits + bidirectional sync ═════════════════════════ */
let byId = new Map();

const RELS = ['parents', 'spouses', 'children'];
const INVERSE = { parents: 'children', children: 'parents', spouses: 'spouses' };
const DATA_KEYS = ['name', 'nickname', 'gender', 'deceased', 'side', 'generation', 'branch', 'location', 'notes'];

function cleanRecord(p) {
  const d = p.data || {};
  const data = {};
  for (const k of DATA_KEYS) data[k] = d[k] ?? (k === 'deceased' ? false : k === 'generation' ? 0 : k === 'gender' ? null : '');
  data.deceased = !!data.deceased;
  data.generation = Number(data.generation) || 0;
  if (data.gender !== 'M' && data.gender !== 'F') data.gender = null; // null = unspecified
  const rels = {};
  for (const k of RELS) rels[k] = [...new Set(p.rels?.[k] || [])];
  return { id: String(p.id), data, rels };
}

// Guarantees every parent/child and spouse link is two-way, strips ids that don't exist, logs a summary.
function syncGraph(records) {
  const map = new Map();
  for (const r of records) map.set(r.id, cleanRecord(r));
  let removed = 0;
  let repaired = 0;
  for (const p of map.values()) {
    for (const k of RELS) {
      const before = p.rels[k].length;
      p.rels[k] = p.rels[k].filter((id) => map.has(id) && id !== p.id);
      removed += before - p.rels[k].length;
    }
  }
  for (const p of map.values()) {
    for (const k of RELS) {
      for (const id of p.rels[k]) {
        const o = map.get(id);
        if (!o.rels[INVERSE[k]].includes(p.id)) { o.rels[INVERSE[k]].push(p.id); repaired++; }
      }
    }
  }
  let parentLinks = 0;
  let marriages = 0;
  for (const p of map.values()) { parentLinks += p.rels.parents.length; marriages += p.rels.spouses.length; }
  console.info(`[family-tree] ${map.size} people · ${parentLinks} parent–child links and ${marriages / 2} marriages verified`
    + (repaired ? ` · ${repaired} one-way links repaired` : '') + (removed ? ` · ${removed} broken ids removed` : ''));
  return map;
}

// Admin edits live in localStorage as whole person records, laid over familyData on load.
function readEdits() {
  try { return JSON.parse(store.get('localStorage', KEYS.edits)) || { people: {} }; } catch { return { people: {} }; }
}
const canon = (r) => JSON.stringify(cleanRecord({ ...r, rels: Object.fromEntries(RELS.map((k) => [k, [...(r.rels?.[k] || [])].sort()])) }));

function loadData() {
  const edits = readEdits();
  const base = new Map(familyData.map((p) => [p.id, p]));
  // Edits that now match the published file are already live: drop them.
  for (const [id, rec] of Object.entries(edits.people)) if (base.has(id) && canon(base.get(id)) === canon(rec)) delete edits.people[id];
  store.set('localStorage', KEYS.edits, JSON.stringify(edits));
  const merged = new Map(base);
  for (const [id, rec] of Object.entries(edits.people)) merged.set(id, rec);
  byId = syncGraph([...merged.values()]);
  rebuildDerived();
}

const editCount = () => Object.keys(readEdits().people).length;

function saveEdits(records) {
  const edits = readEdits();
  for (const r of records) edits.people[r.id] = structuredClone(r);
  store.set('localStorage', KEYS.edits, JSON.stringify(edits));
}

// family-chart rewrites the objects it's given, so it always gets a fresh copy.
const chartData = () => [...byId.values()].map((p) => ({ id: p.id, data: { ...p.data }, rels: structuredClone(p.rels) }));

/* ═════════════════════════ Graph helpers ═════════════════════════ */
const P = (id) => byId.get(id);
const isPlaceholder = (p) => /\(Name Unknown\)$/.test(p.data.name);
const firstName = (p) => (isPlaceholder(p) ? p.data.name.replace(/ \(Name Unknown\)$/, '') : p.data.name.split(' ')[0]);
const gendered = (p, m, f, n) => (p.data.gender === 'M' ? m : p.data.gender === 'F' ? f : n);

function walk(startIds, key) {
  const seen = new Set();
  const stack = [...startIds];
  while (stack.length) {
    const id = stack.pop();
    for (const next of P(id)?.rels[key] || []) if (!seen.has(next)) { seen.add(next); stack.push(next); }
  }
  return seen;
}
const descendants = (id) => walk([id], 'children');

// Ancestors with their distance (self = 0).
function ancestorDepths(id) {
  const depth = new Map([[id, 0]]);
  const queue = [id];
  while (queue.length) {
    const cur = queue.shift();
    for (const par of P(cur).rels.parents) if (!depth.has(par)) { depth.set(par, depth.get(cur) + 1); queue.push(par); }
  }
  return depth;
}

function siblingsOf(p) {
  const out = new Set();
  for (const parentId of p.rels.parents) for (const sib of P(parentId).rels.children) if (sib !== p.id) out.add(sib);
  return [...out].map((id) => {
    const s = P(id);
    const same = s.rels.parents.length === p.rels.parents.length && s.rels.parents.every((x) => p.rels.parents.includes(x));
    return { id, note: !same && (s.rels.parents.length === 2 || p.rels.parents.length === 2) ? 'half' : '' };
  });
}

// Birth order comes from the order of a shared parent's rels.children (eldest first).
// Negative when x was born before y, positive when after, null when they share no parent.
function birthCompare(xId, yId) {
  const x = P(xId);
  const y = P(yId);
  if (!x || !y || xId === yId) return xId === yId ? 0 : null;
  const shared = x.rels.parents.find((pid) => y.rels.parents.includes(pid));
  if (!shared || BIRTH_ORDER_UNKNOWN.has(shared)) return null;
  const kids = P(shared).rels.children;
  return kids.indexOf(xId) - kids.indexOf(yId);
}
const isOlder = (xId, yId) => { const c = birthCompare(xId, yId); return c === null ? null : c < 0; };

// A child of a union other than a parent's main (first-listed) marriage, or of one recorded parent
// who is married to someone else. These children get dashed violet lines on the tree.
function isSeparateUnion(childId) {
  const ps = P(childId).rels.parents.map(P);
  if (ps.length === 1) return ps[0].rels.spouses.length > 0;
  if (ps.length !== 2) return false;
  const [x, y] = ps;
  return (x.rels.spouses.length > 1 && x.rels.spouses[0] !== y.id) || (y.rels.spouses.length > 1 && y.rels.spouses[0] !== x.id);
}
function unionNote(childId) {
  const ps = P(childId).rels.parents.map(P);
  if (ps.length === 1) return `Child of ${ps[0].data.name} outside the recorded marriage`;
  return `Child of ${ps.map((p) => p.data.name).join(' and ')}`;
}

/* ═════════════════════════ Derived: neutral lines + search index ═════════════════════════ */
let lineOf = new Map(); // id -> { keys:Set, married:Set }
let searchIndex = [];
let surnameRoots = []; // [{ name, id }] for the Roots menu, A–Z

function rebuildDerived() {
  lineOf = new Map([...byId.keys()].map((id) => [id, { keys: new Set(), married: new Set() }]));
  for (const f of FOUNDERS) {
    const ids = f.ids.filter((id) => byId.has(id));
    const blood = new Set([...ids, ...ids.flatMap((id) => [...descendants(id)])]);
    for (const id of blood) lineOf.get(id).keys.add(f.key);
    for (const id of blood) for (const sp of P(id).rels.spouses) if (!blood.has(sp)) lineOf.get(sp).married.add(f.key);
  }
  for (const f of FOUNDERS.filter((x) => x.minor)) {
    for (const l of lineOf.values()) {
      if (l.keys.has(f.key) && l.keys.size > 1) l.keys.delete(f.key);
      if (l.keys.size) l.married.clear();
      else if (l.married.has(f.key) && l.married.size > 1) l.married.delete(f.key);
    }
  }
  surnameRoots = buildSurnameRoots();
  searchIndex = [...byId.values()].map((p) => ({
    p,
    fields: { name: norm(p.data.name), nickname: norm(p.data.nickname), location: norm(p.data.location), branch: norm(p.data.branch), notes: norm(p.data.notes) },
  }));
  perspectiveCache = { viewer: undefined, sides: new Map(), rels: new Map() };
}

const LINE_NAME = Object.fromEntries(FOUNDERS.map((f) => [f.key, f.line]));
function neutralLine(id) {
  const l = lineOf.get(id);
  if (!l) return { key: 'none', short: '', long: '' };
  if (l.keys.size > 1) return { key: 'both', short: [...l.keys].map((k) => LINE_NAME[k]).join(' & '), long: `${[...l.keys].map((k) => LINE_NAME[k]).join(' & ')} Lines` };
  if (l.keys.size === 1) { const k = [...l.keys][0]; return { key: k, short: `${LINE_NAME[k]} Line`, long: `${LINE_NAME[k]} Line` }; }
  if (l.married.size) { const names = [...l.married].map((k) => LINE_NAME[k]).join(' & '); return { key: 'married', short: 'Married in', long: `Married into the ${names} Line` }; }
  return { key: 'none', short: '', long: '' };
}

/* ═════════════════════════ Perspective ("Viewing as") ═════════════════════════ */
let viewerId = null;
let perspectiveCache = { viewer: undefined, sides: new Map(), rels: new Map() };

function ensurePerspective() {
  if (perspectiveCache.viewer === viewerId) return;
  perspectiveCache = { viewer: viewerId, sides: computeSides(viewerId), rels: new Map() };
}

// Paternal = blood relatives through the viewer's father (his ancestors and all their descendants) plus
// the people who married into that family; Maternal = the same through the mother. A parent with no
// recorded ancestors gives no label, so we never show a side we can't back up.
function computeSides(vId) {
  const sides = new Map();
  const v = vId && P(vId);
  if (!v) return sides;
  const own = new Set([vId, ...descendants(vId)]);
  const ownSpouses = new Set([...own].flatMap((id) => P(id).rels.spouses));
  const parents = new Set(v.rels.parents);
  const mark = (id, side) => { const cur = sides.get(id); sides.set(id, cur && cur !== side ? 'both' : side); };
  // Full siblings (and their families) belong to both sides. If only one side is traceable, a single
  // label would make them look like half-siblings, so they stay unlabelled unless both sides are known.
  const [p1, p2] = v.rels.parents;
  const fullFamily = new Set();
  if (p1 && p2) {
    const d2 = descendants(p2);
    for (const id of descendants(p1)) if (d2.has(id) && !own.has(id)) fullFamily.add(id);
    for (const id of [...fullFamily]) for (const sp of P(id).rels.spouses) if (!own.has(sp)) fullFamily.add(sp);
  }
  let tracedSides = 0;
  for (const pid of v.rels.parents) {
    const parent = P(pid);
    const side = parent.data.gender === 'M' ? 'paternal' : parent.data.gender === 'F' ? 'maternal' : null;
    if (!side || !parent.rels.parents.length) continue;
    tracedSides++;
    const ancestors = [...ancestorDepths(pid).keys()];
    const blood = new Set(ancestors);
    for (const a of ancestors) for (const d of descendants(a)) blood.add(d);
    for (const id of blood) if (!own.has(id)) mark(id, side);
    for (const id of blood) {
      for (const sp of P(id).rels.spouses) {
        if (!blood.has(sp) && !own.has(sp) && !ownSpouses.has(sp) && !parents.has(sp)) mark(sp, side);
      }
    }
  }
  for (const id of fullFamily) if (tracedSides < 2) sides.delete(id); else sides.set(id, 'both');
  return sides;
}

function getPerspectiveSide(vId, targetId) {
  if (!vId || vId === targetId) return null;
  if (vId !== viewerId) return computeSides(vId).get(targetId) || null;
  ensurePerspective();
  return perspectiveCache.sides.get(targetId) || null;
}

/* ── Relationship calculator: plain English + Shona kinship title (ukama) ──
   Returns { en, sn }: en is a warm English label, sn the Shona title (or '' when there's no clear one).
   Shona kinship is classificatory: your father's brothers are fathers (babamukuru/babamunini), your mother's
   sisters are mothers (maiguru/mainini), and their children are your brothers and sisters. Your mother's
   brother is sekuru and his line keeps that title; your father's sister is tete and her children are vazukuru.
   Birth order isn't recorded, so elder/younger pairs are shown together (Mukoma / Munin'ina). */
const ORD = (n) => `${n}${['th', 'st', 'nd', 'rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : n % 10] || 'th'}`;
const greats = (n) => 'Great-'.repeat(Math.max(0, n));
const SN = {
  sameSib: "Mukoma / Munin'ina",
  crossSib: 'Hanzvadzi',
  babamukuru: 'Babamukuru / Babamunini',
  maiguru: 'Maiguru / Mainini',
};
const rel = (en, sn = '', kind = '', older = null) => ({ en, sn, kind, older });
// Elder/younger pairs: pick one word when birth order is known, otherwise show both.
const byAge = (older, elderWord, youngerWord) => (older === true ? elderWord : older === false ? youngerWord : `${elderWord} / ${youngerWord}`);
const agePrefix = (older) => (older === true ? 'Older ' : older === false ? 'Younger ' : '');
const knownSex = (...people) => people.every((p) => p.data.gender === 'M' || p.data.gender === 'F');
const allMale = (ids) => ids.every((id) => P(id).data.gender === 'M');

// Ancestors with distance and the child each was reached from, so descent chains can be rebuilt.
function ancestorInfo(id) {
  const info = new Map([[id, { d: 0, via: null }]]);
  const queue = [id];
  while (queue.length) {
    const cur = queue.shift();
    for (const par of P(cur).rels.parents) if (!info.has(par)) { info.set(par, { d: info.get(cur).d + 1, via: cur }); queue.push(par); }
  }
  return info;
}
const chainDown = (info, top) => { const out = []; for (let cur = top; cur; cur = info.get(cur).via) out.push(cur); return out; };

// Same-generation relatives: 'sib' (brother/sister in Shona terms), 'sekuru' (mother's brother's line),
// 'tete' (father's sister's children), or null when there's no dependable Shona classification.
function sameGenType(vChain, tChain) {
  const a = vChain.length - 1;
  if (a === 1) return 'sib';
  const pv = P(vChain[a - 1]);
  const pt = P(tChain[a - 1]);
  if (a === 2) {
    if (!knownSex(pv, pt)) return null;
    if (pv.data.gender === pt.data.gender) return 'sib'; // parallel cousins
    return pv.data.gender === 'F' ? 'sekuru' : 'tete';
  }
  // 2nd cousins and beyond: brothers/sisters only when both descend through men from the same ancestor (same mutupo).
  return allMale(vChain.slice(1, -1)) && allMale(tChain.slice(1, -1)) ? 'sib' : null;
}

function sibTerm(v, t, older = null) {
  if (!knownSex(v, t)) return '';
  return v.data.gender === t.data.gender ? byAge(older, 'Mukoma', "Munin'ina") : SN.crossSib;
}

function bloodRelation(vId, tId) {
  const A = ancestorInfo(vId);
  const B = ancestorInfo(tId);
  let best = null;
  for (const [c, { d: a }] of A) {
    if (!B.has(c)) continue;
    const b = B.get(c).d;
    // Prefer the closest common ancestor; among equals prefer a man, so descent chains follow the male line.
    const better = !best || a + b < best.a + best.b || (a + b === best.a + best.b && P(c).data.gender === 'M' && P(best.c).data.gender !== 'M');
    if (better) best = { a, b, c };
  }
  if (!best) return null;
  const { a, b, c } = best;
  const vChain = chainDown(A, c); // [common ancestor, …, viewer]
  const tChain = chainDown(B, c); // [common ancestor, …, target]
  const commons = [...A].filter(([x, { d }]) => d === a && B.get(x)?.d === b);
  let half = false;
  if (a > 0 && b > 0 && commons.length === 1) {
    half = P(vChain[1]).rels.parents.length === 2 || P(tChain[1]).rels.parents.length === 2;
  }
  return { a, b, half, vChain, tChain, ...kinTerms(a, b, P(vId), P(tId), vChain, tChain, half) };
}

function kinTerms(a, b, v, t, vChain, tChain, half) {
  const H = half ? 'Half-' : '';
  const g = (m, f, n) => gendered(t, m, f, n);
  const elder = g('Sekuru', 'Mbuya / Gogo', '');
  if (a === 0 && b === 0) return rel('You');

  // Direct line
  if (b === 0) {
    if (a === 1) return rel(g('Father', 'Mother', 'Parent'), g('Baba', 'Mai', ''), 'parent');
    return rel(greats(a - 2) + g('Grandfather', 'Grandmother', 'Grandparent'), elder, 'elder');
  }
  if (a === 0) {
    if (b === 1) return rel(g('Son', 'Daughter', 'Child'), g('Mwanakomana', 'Mwanasikana', 'Mwana'), 'child');
    return rel(greats(b - 2) + g('Grandson', 'Granddaughter', 'Grandchild'), 'Muzukuru', 'younger');
  }

  // Brothers and sisters
  if (a === 1 && b === 1) {
    const older = isOlder(t.id, v.id);
    return rel(agePrefix(older) + H + g('Brother', 'Sister', 'Sibling'), sibTerm(v, t, older), 'sib', older);
  }

  // Parent's generation
  if (a === b + 1) {
    const pv = P(vChain[a - 1]); // the viewer's parent on this side
    let sn = '';
    let kind = '';
    const older = b === 1 ? isOlder(t.id, pv.id) : null; // older or younger than the viewer's parent
    const fathersLine = pv.data.gender === 'M' && allMale(vChain.slice(1, -1)) && allMale(tChain.slice(1, -1));
    const mothersLine = pv.data.gender === 'F' && allMale(vChain.slice(1, -2)) && allMale(tChain.slice(1, -1));
    if (b === 1 || fathersLine || mothersLine) {
      if (pv.data.gender === 'M') { sn = g(byAge(older, 'Babamukuru', 'Babamunini'), 'Tete', ''); kind = g('fbro', 'tete', ''); }
      else if (pv.data.gender === 'F') { sn = g('Sekuru', byAge(older, 'Maiguru', 'Mainini'), ''); kind = g('mbro', 'msis', ''); }
    }
    if (b === 1) return rel(H + g('Uncle', 'Aunt', 'Aunt / Uncle'), sn, kind, older);
    return rel(`${gendered(pv, 'Father', 'Mother', 'Parent')}'s ${b === 2 ? '' : `${ORD(b - 1)} `}Cousin`, sn, kind);
  }

  // Grandparents' generation and above: all sekuru / mbuya
  if (a >= b + 2) {
    if (b === 1) return rel(greats(a - 3) + g('Great-Uncle', 'Great-Aunt', 'Great-Aunt / Uncle'), elder, 'elder');
    return rel(`${greats(a - b - 2)}Grandparent's Cousin`, elder, 'elder');
  }

  // Same generation: cousins
  if (a === b) {
    const type = sameGenType(vChain, tChain);
    const en = `${H}${a === 2 ? '' : `${ORD(a - 1)} `}Cousin`;
    if (type === 'sib') {
      // Seniority among cousins who count as brothers and sisters follows their parents' birth order.
      const older = a === 2 ? isOlder(tChain[1], vChain[1]) : null;
      return rel(en, sibTerm(v, t, older), 'sib');
    }
    if (type === 'sekuru') return rel(en, g('Sekuru', 'Mainini', ''), 'sekuru');
    if (type === 'tete') return rel(a === 2 ? `Tete's ${g('Son', 'Daughter', 'Child')}` : en, 'Muzukuru', 'younger');
    return rel(en);
  }

  // Next generation down: nephews, nieces, cousins' children
  if (b === a + 1) {
    const pt = P(tChain[b - 1]); // the target's parent: viewer's sibling or cousin
    const type = sameGenType(vChain, tChain.slice(0, -1));
    let sn = '';
    if (type === 'sib' && knownSex(v, pt)) sn = v.data.gender === pt.data.gender ? 'Mwana' : 'Muzukuru';
    else if (type === 'tete') sn = 'Muzukuru';
    else if (type === 'sekuru' && pt.data.gender === 'M') sn = g('Sekuru', 'Mainini', ''); // mother's brother's line keeps the title
    const kind = sn === 'Mwana' ? 'child' : sn === 'Muzukuru' ? 'younger' : sn ? 'sekuru' : '';
    if (a === 1) return rel(H + g('Nephew', 'Niece', 'Niece / Nephew'), sn, kind);
    return rel(`${a === 2 ? '' : `${ORD(a - 1)} `}Cousin's ${g('Son', 'Daughter', 'Child')}`, sn, kind);
  }

  // Two or more generations down: all vazukuru
  if (a === 1) return rel(H + greats(b - 3) + g('Grandnephew', 'Grandniece', 'Grandniece / Grandnephew'), 'Muzukuru', 'younger');
  return rel(`${a === 2 ? '' : `${ORD(a - 1)} `}Cousin's ${greats(b - a - 2)}Grandchild`, 'Muzukuru', 'younger');
}

function shortestPath(from, to) {
  const prev = new Map([[from, null]]);
  const queue = [from];
  while (queue.length) {
    const cur = queue.shift();
    if (cur === to) break;
    for (const k of RELS) for (const n of P(cur).rels[k]) if (!prev.has(n)) { prev.set(n, { id: cur, via: k }); queue.push(n); }
  }
  if (!prev.has(to)) return null;
  const path = [];
  for (let cur = to; cur; cur = prev.get(cur)?.id) path.unshift({ id: cur, via: prev.get(cur)?.via });
  return path;
}

const closest = (list) => list.filter((o) => o.r).sort((m, n) => (m.r.a + m.r.b) - (n.r.a + n.r.b))[0];

// Target married one of the viewer's blood relatives (r = viewer → that relative).
function spouseOfRelative(r, x, t) {
  const g = (m, f, n) => gendered(t, m, f, n);
  const xMale = x.data.gender === 'M';
  const xFemale = x.data.gender === 'F';
  if (r.a === 0 && r.b === 1) return rel(g('Son-in-law', 'Daughter-in-law', 'Child-in-law'), xMale ? 'Muroora' : xFemale ? 'Mukwasha' : '');
  if (r.a === 1 && r.b === 0) return rel(g('Stepfather', 'Stepmother', 'Step-parent'), g('Baba', 'Mai', ''));
  if (r.b === 0) return rel(`Step-${g('grandfather', 'grandmother', 'grandparent')}`, g('Sekuru', 'Mbuya / Gogo', ''));
  if (r.a === 1 && r.b === 1) return rel(g('Brother-in-law', 'Sister-in-law', 'Sibling-in-law'), xMale ? 'Muroora' : xFemale ? 'Mukwasha' : '');
  // Wives and husbands of uncles and aunts
  if (r.kind === 'fbro') return rel(r.en.replace('Uncle', 'Aunt').replace(/Cousin$/, "Cousin's Wife"), byAge(r.older, 'Maiguru', 'Mainini'));
  if (r.kind === 'tete') return rel(r.en.replace('Aunt', 'Uncle').replace(/Cousin$/, "Cousin's Husband"), 'Mukwasha');
  if (r.kind === 'mbro') return rel(r.en.replace('Uncle', 'Aunt').replace(/Cousin$/, "Cousin's Wife"), 'Mbuya');
  if (r.kind === 'msis') return rel(r.en.replace('Aunt', 'Uncle').replace(/Cousin$/, "Cousin's Husband"), byAge(r.older, 'Babamukuru', 'Babamunini'));
  const en = /^(Half-)?(Great-)*Uncle$/.test(r.en) ? r.en.replace('Uncle', 'Aunt')
    : /^(Half-)?(Great-)*Aunt$/.test(r.en) ? r.en.replace('Aunt', 'Uncle')
      : `${r.en}'s ${g('Husband', 'Wife', 'Spouse')}`;
  let sn = '';
  if (r.kind === 'elder') sn = g('Sekuru', 'Mbuya', '');
  // Wives of the family's sons and grandsons are varoora; husbands of its daughters are vakwasha.
  else if (r.kind === 'sib' || r.kind === 'child' || r.kind === 'younger') sn = xMale ? 'Muroora' : xFemale ? 'Mukwasha' : '';
  else if (r.kind === 'sekuru' && xMale) sn = 'Mbuya';
  return rel(en, sn);
}

// Target is a blood relative of the viewer's spouse s (r = spouse → target).
function relativeOfSpouse(r, s, v, t) {
  const g = (m, f, n) => gendered(t, m, f, n);
  const husband = s.data.gender === 'M' && v.data.gender === 'F';
  const wife = s.data.gender === 'F' && v.data.gender === 'M';
  const spouseWord = gendered(s, 'Husband', 'Wife', 'Spouse');
  if (r.a === 1 && r.b === 0) return rel(g('Father-in-law', 'Mother-in-law', 'Parent-in-law'), g('Tezvara', husband ? 'Vamwene' : wife ? 'Ambuya' : '', ''));
  if (r.a === 1 && r.b === 1) {
    const older = isOlder(t.id, s.id); // older or younger than the viewer's spouse
    if (wife) return rel(g('Brother-in-law', 'Sister-in-law', 'Sibling-in-law'), g('Tsano', byAge(older, 'Maiguru', 'Mainini'), ''));
    if (husband) return rel(g('Brother-in-law', 'Sister-in-law', 'Sibling-in-law'), g(byAge(older, 'Babamukuru', 'Babamunini'), 'Tete', ''));
    return rel(g('Brother-in-law', 'Sister-in-law', 'Sibling-in-law'));
  }
  if (r.a === 0 && r.b === 1) return rel(g('Stepson', 'Stepdaughter', 'Stepchild'), 'Mwana');
  if (r.b === 0) return rel(`${spouseWord}'s ${r.en.toLowerCase()}`, g('Sekuru', 'Mbuya', ''));
  return rel(`${spouseWord}'s ${r.en.charAt(0).toLowerCase()}${r.en.slice(1)}`);
}

function relationship(vId, tId) {
  if (vId === tId) return rel('You');
  const v = P(vId);
  const t = P(tId);
  const blood = bloodRelation(vId, tId);
  if (blood) return rel(blood.en, blood.sn, blood.kind);
  if (v.rels.spouses.includes(tId)) return rel(gendered(t, 'Husband', 'Wife', 'Spouse'), gendered(t, 'Murume', 'Mukadzi', ''));

  const viaRelative = closest(t.rels.spouses.map((x) => ({ x, r: bloodRelation(vId, x) })));
  if (viaRelative) return spouseOfRelative(viaRelative.r, P(viaRelative.x), t);
  const viaSpouse = closest(v.rels.spouses.map((s) => ({ s, r: bloodRelation(s, tId) })));
  if (viaSpouse) return relativeOfSpouse(viaSpouse.r, P(viaSpouse.s), v, t);
  // Stepchild of one of the viewer's blood relatives.
  for (const q of t.rels.parents) {
    const via = closest(P(q).rels.spouses.filter((x) => !t.rels.parents.includes(x)).map((x) => ({ r: bloodRelation(vId, x) })));
    if (via) return rel(`${via.r.en}'s ${gendered(t, 'stepson', 'stepdaughter', 'stepchild')}`);
  }
  const path = shortestPath(vId, tId);
  if (!path) return rel('Not connected');
  // The bridge is the viewer's relative who married into the target's family (or the viewer's own spouse).
  const i = path.findIndex((step, n) => n > 0 && step.via === 'spouses');
  const bridge = i === -1 ? path[1] : path[i === 1 ? 1 : i - 1];
  return rel(`Connected via ${P(bridge.id).data.name}`);
}

function relationshipTo(targetId) {
  if (!viewerId) return null;
  ensurePerspective();
  if (!perspectiveCache.rels.has(targetId)) perspectiveCache.rels.set(targetId, relationship(viewerId, targetId));
  return perspectiveCache.rels.get(targetId);
}
const relText = (r) => (r.sn ? `${r.en} · ${r.sn}` : r.en);

// Highest ancestor reached through the viewer's father ("M") or mother ("F"), preferring the male line upward.
function rootVia(vId, gender) {
  const parent = P(vId).rels.parents.map(P).find((p) => p.data.gender === gender);
  if (!parent || !parent.rels.parents.length) return null;
  let cur = parent;
  while (cur.rels.parents.length) {
    const ps = cur.rels.parents.map(P);
    cur = ps.find((p) => p.data.gender === 'M') || ps[0];
  }
  return cur.id;
}

/* ═════════════════════════ PIN gate ═════════════════════════ */
function initGate() {
  if (store.get('sessionStorage', KEYS.unlock) === '1') return openApp({ freshUnlock: false });
  const gate = $('#pin-gate');
  const input = $('#pin-input');
  const err = $('#pin-error');
  const card = $('#pin-form');
  gate.hidden = false;
  input.focus();
  const tryUnlock = (showError) => {
    if (input.value === FAMILY_PIN) {
      store.set('sessionStorage', KEYS.unlock, '1');
      gate.hidden = true;
      openApp({ freshUnlock: true });
      return;
    }
    if (showError) {
      err.hidden = false;
      card.classList.remove('shake');
      void card.offsetWidth;
      card.classList.add('shake');
      input.select();
    }
  };
  input.addEventListener('input', () => {
    err.hidden = true;
    if (input.value.length >= FAMILY_PIN.length) tryUnlock(input.value.length > FAMILY_PIN.length);
  });
  card.addEventListener('submit', (e) => { e.preventDefault(); tryUnlock(true); });
}

/* ═════════════════════════ App start ═════════════════════════ */
let chart = null;
let detailed = true;
let currentId = null;

function openApp() {
  $('#pin-gate').hidden = true;
  $('#app').hidden = false;
  if (!window.f3 || !window.d3) { $('#load-error').hidden = false; return; }
  loadData();

  const params = new URL(location.href).searchParams;
  const me = params.get('me');
  const saved = store.get('localStorage', KEYS.viewer);
  let askWhoIsViewing = false;
  if (me && byId.has(me)) { viewerId = me; store.set('localStorage', KEYS.viewer, me); }
  else if (saved && byId.has(saved)) viewerId = saved;
  else { viewerId = null; askWhoIsViewing = saved !== 'neutral'; }

  if (store.get('sessionStorage', KEYS.admin) === '1') document.body.classList.add('admin');
  renderViewerButton();
  renderPresets();
  initSearch();
  initRoots();
  initLegend();
  renderLegendSides();
  initControls();
  initDrawer();
  initViewerPicker();
  initAdmin();

  requestAnimationFrame(() => {
    initChart();
    const fromUrl = params.get('person');
    const startId = byId.has(fromUrl) ? fromUrl : (viewerId || DEFAULT_PERSON_ID);
    selectPerson(startId, { history: 'replace', openDrawer: startId === fromUrl, initial: true });
    if (askWhoIsViewing) openViewerPicker({ jumpToViewer: !byId.has(fromUrl) });
  });
  window.addEventListener('popstate', () => {
    if (!chart) return; // Back pressed before the tree has been drawn; the first draw uses the URL anyway.
    const id = new URL(location.href).searchParams.get('person');
    selectPerson(byId.has(id) ? id : (viewerId || DEFAULT_PERSON_ID), { history: 'none', openDrawer: byId.has(id) });
  });
}

/* ═════════════════════════ Tree ═════════════════════════ */
function initChart() {
  const L = LAYOUT.detailed;
  chart = window.f3.createChart('#FamilyChart', chartData())
    .setTransitionTime(TRANSITION_MS)
    .setCardXSpacing(L.x)
    .setCardYSpacing(L.y)
    .setShowSiblingsOfMain(true)
    .setSingleParentEmptyCard(false)
    .setAncestryDepth(TREE_DEPTH)
    .setProgenyDepth(TREE_DEPTH)
    // Keep every row of brothers and sisters in birth order (the order of each parent's rels.children).
    // Without this, family-chart moves whoever is selected to the front of their sibling row.
    .setSortChildrenFunction((x, y) => birthCompare(x.id, y.id) ?? 0);
  chart.setCardHtml()
    .setCardInnerHtmlCreator(renderCard)
    .setOnCardClick((e, d) => {
      if (d.data._new_rel_data || d.data.to_add) return;
      selectPerson(d.data.id, { openDrawer: true });
    });
  chart.setBeforeUpdate(orderSiblingRow);
  chart.setAfterUpdate((props) => decorateLinks(props.transition_time ?? TRANSITION_MS));
}

// family-chart only draws a person's own children, so tapping Diana Muchenga would leave out Tapiwa, her
// husband Stanley's son from before their marriage. For the person in focus and everyone drawn below them,
// add each partner's children from other relationships to the couple's children, in the chart's copy of
// the data only. They draw with the dashed half-sibling line, and their own families follow below them.
// Anyone already drawn as a real descendant (Tinashe, when his mother Regina is also on screen) is skipped,
// so nobody appears twice.
function showPartnersChildren(mainId) {
  const copies = new Map(chart.store.getData().map((d) => [d.id, d]));
  for (const [cid, d] of copies) if (byId.has(cid)) d.rels.children = [...P(cid).rels.children];
  const own = descendants(mainId);
  const shown = new Set([mainId]);
  const queue = [mainId];
  while (queue.length) {
    const id = queue.shift();
    const p = P(id);
    const extra = p.rels.spouses.flatMap((sid) => P(sid)?.rels.children || [])
      .filter((cid) => !p.rels.children.includes(cid) && !own.has(cid) && !shown.has(cid));
    if (extra.length && copies.has(id)) copies.get(id).rels.children = [...p.rels.children, ...new Set(extra)];
    for (const cid of copies.get(id)?.rels.children || []) if (!shown.has(cid) && byId.has(cid)) { shown.add(cid); queue.push(cid); }
  }
}

// The selected person's whole row of brothers and sisters, eldest first: the father's children in order,
// with any of the mother's other children slotted in where her own list places them.
function birthRow(id) {
  const parents = [...P(id).rels.parents].sort((x, y) => (P(y).data.gender === 'M') - (P(x).data.gender === 'M'));
  if (!parents.length) return [id];
  const row = [...P(parents[0]).rels.children];
  for (const list of parents.slice(1).map((pid) => P(pid).rels.children)) {
    list.forEach((cid, i) => {
      if (row.includes(cid)) return;
      const next = list.slice(i + 1).find((x) => row.includes(x));
      if (next) row.splice(row.indexOf(next), 0, cid); else row.push(cid);
    });
  }
  return row;
}

// family-chart puts half-siblings from another union at one end of the row, and which end depends on
// who is selected. Re-slot the row in birth order so it looks the same whoever is tapped.
function orderSiblingRow() {
  const tree = chart.store.getTree();
  const main = tree?.data.find((d) => d.data.main && !d.sibling && !d.added);
  const sibs = tree?.data.filter((d) => d.sibling) || [];
  if (!main || !sibs.length) return;
  const order = birthRow(main.data.id);
  const rank = (d) => { const i = order.indexOf(d.data.id); return i === -1 ? order.length : i; };
  const row = [main, ...sibs].sort((x, y) => rank(x) - rank(y));
  const sep = chart.store.state.node_separation || (detailed ? LAYOUT.detailed.x : LAYOUT.compact.x);
  const xs = [main.x, ...(main.spouses || []).map((sp) => sp.x)];
  const lo = Math.min(...xs);
  const hi = Math.max(...xs);
  const mi = row.indexOf(main);
  row.forEach((d, i) => {
    if (i < mi) d.x = lo - sep * (mi - i);
    else if (i > mi) d.x = hi + sep * (i - mi);
  });
}

/* Colour-code the connector lines after every redraw:
   gold = marriage / union (with a pair-of-rings marker), sky blue = children of the main marriage,
   dashed violet = children of a separate union or a single recorded parent who married someone else. */
function decorateLinks(duration) {
  const d3 = window.d3;
  const view = d3.select(chart.svg).select('.links_view');
  const spouseLinks = [];
  const live = new Set(chart.store.getTree()?.data || []); // links still fading out belong to the previous tree
  view.selectAll('path.link').each(function (d) {
    let kind = 'child';
    if (d.spouse) { kind = 'union'; if (live.has(d.source)) spouseLinks.push(d); }
    else {
      const child = d.is_ancestry ? d.source : d.target;
      if (child?.data?.id && byId.has(child.data.id) && isSeparateUnion(child.data.id)) kind = 'separate';
    }
    d3.select(this).attr('class', `link link-${kind}`);
  });
  // Rings sit in the gap beside each spouse, so a second partner's marker isn't hidden behind the first spouse's card.
  const gap = (detailed ? LAYOUT.detailed.x : LAYOUT.compact.x) / 2;
  const at = (d) => {
    const [[ox, oy], [sx, sy]] = d.d;
    const dist = Math.hypot(ox - sx, oy - sy) || 1;
    const k = Math.min(dist / 2, gap) / dist;
    return `translate(${sx + (ox - sx) * k},${sy + (oy - sy) * k})`;
  };
  const markers = view.selectAll('g.union-marker').data(spouseLinks, (d) => d.id);
  markers.exit().remove();
  const entered = markers.enter().append('g').attr('class', 'union-marker').attr('transform', at).style('opacity', 0);
  entered.append('circle').attr('class', 'ring-bg').attr('r', 8);
  entered.append('circle').attr('class', 'ring').attr('cx', -2.6).attr('r', 4);
  entered.append('circle').attr('class', 'ring').attr('cx', 2.6).attr('r', 4);
  entered.merge(markers).raise()
    .transition('ring').duration(duration).attr('transform', at).style('opacity', 1);
}


function cardTone(id) {
  if (!viewerId) return { cls: `l-${neutralLine(id).key}`, meta: neutralLine(id).short };
  if (id === viewerId) return { cls: 's-self', rel: { en: 'You', sn: '' }, meta: '' };
  const side = getPerspectiveSide(viewerId, id);
  return { cls: side ? `s-${side}` : 's-none', rel: relationshipTo(id), meta: side ? SIDE_LABEL[side] : '' };
}

function renderCard(d) {
  const p = P(d.data.id);
  if (!p) return '<div class="fc-card"></div>';
  const x = p.data;
  const tone = cardTone(p.id);
  const cls = ['fc-card', `g-${x.gender || 'U'}`, tone.cls];
  if (isPlaceholder(p)) cls.push('is-placeholder');
  if (x.deceased) cls.push('is-deceased');
  // Drawn more than once (a partner in two families): say who else they're with, so the copies read as one person.
  let same = '';
  if (d.duplicate) {
    const others = d.spouse ? p.rels.spouses.filter((sid) => sid !== d.spouse.data.id && byId.has(sid)) : [];
    same = `<div class="fc-same">⇄ ${others.length ? `Also with ${esc(listJoin(others.map((sid) => P(sid).data.name)))}` : `Same person, shown ${d.duplicate}×`}</div>`;
  }
  const more = d.all_rels_displayed === false ? '<span class="fc-more" title="More relatives — tap to explore"></span>' : '';
  return `<div class="${cls.join(' ')}" aria-label="${esc(x.name)}">${more}
    <div class="fc-name">${esc(x.name)}${x.deceased ? ' ✝️' : ''}</div>
    ${x.nickname ? `<div class="fc-nick">“${esc(x.nickname)}”</div>` : ''}
    ${tone.rel ? `<div class="fc-rel">${esc(tone.rel.en)}${tone.rel.sn ? ` <span class="sn">· ${esc(tone.rel.sn)}</span>` : ''}</div>` : ''}
    <div class="fc-meta">${viewerId ? esc(tone.meta) : `Gen ${x.generation}${tone.meta ? ` · ${esc(tone.meta)}` : ''}`}</div>
    ${x.location ? `<div class="fc-loc">📍 ${esc(x.location)}</div>` : ''}${same}
  </div>`;
}

function zoomListener() {
  const svg = chart.svg;
  return svg.__zoomObj ? svg : svg.parentNode;
}

// Centre the focused person in the part of the screen the drawer doesn't cover, keeping the current zoom.
function centerOnMain({ duration = TRANSITION_MS, scale } = {}) {
  const tree = chart.store.getTree();
  const node = tree?.data.find((n) => n.data.id === currentId) || tree?.data[0];
  if (!node) return;
  const el = zoomListener();
  const k = scale ?? window.d3.zoomTransform(el).k;
  const rect = el.getBoundingClientRect();
  const drawer = $('#drawer');
  let w = rect.width;
  let h = rect.height;
  if (drawer.classList.contains('is-open')) {
    // offset* sizes ignore the slide-in transform, so this is right even mid-animation.
    if (isDesktop()) w = Math.max(200, rect.width - drawer.offsetWidth - 16);
    else h = Math.max(160, window.innerHeight - drawer.offsetHeight - rect.top);
  }
  const t = window.d3.zoomIdentity.translate(w / 2 - node.x * k, h / 2 - node.y * k).scale(k);
  window.d3.select(el).interrupt().transition().duration(duration).call(el.__zoomObj.transform, t);
}

function refreshTree({ duration = TRANSITION_MS } = {}) {
  chart.updateTree({ initial: false, tree_position: 'inherit', transition_time: duration });
}

function selectPerson(id, { history = 'push', openDrawer = true, initial = false } = {}) {
  if (!byId.has(id)) return;
  const changed = id !== currentId;
  currentId = id;
  if (changed || initial) {
    showPartnersChildren(id);
    chart.updateMainId(id);
    // initial:false skips the library's slow generation-by-generation fade-in on first load.
    refreshTree({ duration: initial ? 350 : TRANSITION_MS });
  }
  if (openDrawer) showDrawer(id); else hideDrawer({ recenter: false });
  const startScale = initial ? Math.min(1, Math.max(0.6, window.innerWidth / 640)) : undefined;
  centerOnMain({ duration: initial ? 0 : TRANSITION_MS, scale: startScale });

  if (history !== 'none') {
    const url = new URL(location.href);
    url.searchParams.set('person', id);
    if (history === 'replace' || !changed) window.history.replaceState({ person: id }, '', url);
    else window.history.pushState({ person: id }, '', url);
  }
  document.querySelectorAll('#roots-menu [data-id]').forEach((c) => c.classList.toggle('active', c.dataset.id === id));
  document.title = `${P(id).data.name} · Family Tree`;
}

/* ═════════════════════════ Roots menu ═════════════════════════ */
// Every family name in the tree, A–Z, each pointing at its eldest member: the earliest generation among
// those whose parents don't carry the name, then the one with the most descendants.
function buildSurnameRoots() {
  const words = (p) => p.data.name.replace(/\s*\([^)]*\)/g, ' ').replace(/\b(Jnr|Snr)\.?(?=\s|$)/gi, ' ').trim().split(/\s+/).filter(Boolean);
  const named = [...byId.values()].filter((p) => !isPlaceholder(p));
  const known = new Set(INNER_SURNAMES);
  for (const p of named) {
    const w = words(p);
    if (w.length > 1 && !NAME_TITLES.test(w[0])) known.add(w[w.length - 1]);
    else if (w.length === 1 && p.data.gender === 'M' && !p.rels.parents.length && p.rels.spouses.length && !NOT_SURNAMES.has(w[0])) known.add(w[0]);
  }
  const groups = new Map();
  for (const p of named) {
    const w = words(p);
    // Men known only by their surname ("Njanje", "Alphas") join their family too.
    const names = new Set([w[w.length - 1], ...w.slice(1, -1).filter((x) => INNER_SURNAMES.has(x))]);
    for (const n of names) if (known.has(n)) (groups.get(n) || groups.set(n, []).get(n)).push(p);
  }
  const roots = [];
  for (const [name, members] of groups) {
    const ids = new Set(members.map((p) => p.id));
    let tops = members.filter((p) => !p.rels.parents.some((id) => ids.has(id)));
    // Brothers and sisters who took a father's first name as their surname (Kaitano Arumando's children,
    // "Clifton Kaitano"): start the family at that father.
    const fathers = new Set(tops.map((p) => p.rels.parents.find((id) => P(id)?.data.gender === 'M')));
    const father = fathers.size === 1 && P([...fathers][0]);
    if (father && words(father)[0] === name) tops = [father];
    const size = new Map(tops.map((p) => [p.id, descendants(p.id).size]));
    tops.sort((a, b) => (a.data.generation ?? 99) - (b.data.generation ?? 99) || size.get(b.id) - size.get(a.id)
      || (a.data.gender === 'M' ? 0 : 1) - (b.data.gender === 'M' ? 0 : 1));
    roots.push({ name, id: tops[0].id });
  }
  return roots.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
}

function renderPresets() {
  const mine = [];
  if (viewerId) {
    mine.push({ label: `My Branch (${firstName(P(viewerId))})`, id: viewerId, tone: 'self' });
    const pat = rootVia(viewerId, 'M');
    const mat = rootVia(viewerId, 'F');
    if (pat) mine.push({ label: `Paternal Roots · ${P(pat).data.name}`, id: pat, tone: 'paternal' });
    if (mat) mine.push({ label: `Maternal Roots · ${P(mat).data.name}`, id: mat, tone: 'maternal' });
  }
  const item = (p) => `<button type="button" role="menuitem" data-id="${p.id}" data-tone="${p.tone}" class="${p.id === currentId ? 'active' : ''}">${esc(p.label)}</button>`;
  // One dropdown keeps the menu short however many families join; on phones it opens the native picker.
  const family = (r) => `<option value="${r.id}">${esc(r.name)}</option>`;
  $('#roots-menu').innerHTML = (mine.length ? `<p class="menu-note">${esc(firstName(P(viewerId)))}'s roots</p>${mine.map(item).join('')}` : '')
    + `<label class="menu-note" for="surname-select">Family names A–Z</label>
      <select id="surname-select" class="surname-select"><option value="" selected>Choose a family name (${surnameRoots.length})</option>${surnameRoots.map(family).join('')}</select>`;
}

function initLegend() {
  const btn = $('#legend-btn');
  const body = $('#legend-body');
  btn.addEventListener('click', () => {
    body.hidden = !body.hidden;
    btn.setAttribute('aria-expanded', String(!body.hidden));
  });
}
function renderLegendSides() {
  $('#legend-sides').innerHTML = viewerId
    ? '<span class="sw-edge e-pat"></span>Paternal <span class="sw-edge e-mat"></span>Maternal <span class="sw-edge e-self"></span>You'
    : '<span class="sw-edge e-much"></span>Muchenga Line <span class="sw-edge e-dyo"></span>Dyoko Line <span class="sw-edge e-chim"></span>Chimvuri Line <span class="sw-edge e-chimb"></span>Chimbani Moyo Line <span class="sw-edge e-matara"></span>Matara Line';
}

function initRoots() {
  const btn = $('#roots-btn');
  const menu = $('#roots-menu');
  setupMenu(btn, menu, (b) => {
    if (b.dataset.id) selectPerson(b.dataset.id, { openDrawer: false });
  });
  menu.addEventListener('change', (e) => {
    if (e.target.id !== 'surname-select' || !e.target.value) return;
    const id = e.target.value;
    e.target.value = ''; // back to "Choose a family name", so the same family can be picked again
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    selectPerson(id, { openDrawer: false });
  });
}

/* ═════════════════════════ Search ═════════════════════════ */
function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
const FIELD_LABEL = { nickname: 'Nickname', location: 'Location', branch: 'Branch', notes: 'Notes' };

function runSearch(q, { includePlaceholders = true } = {}) {
  const terms = norm(q).trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const results = [];
  for (const row of searchIndex) {
    if (!includePlaceholders && isPlaceholder(row.p)) continue;
    const hay = Object.values(row.fields).join(' \u0001 ');
    if (!terms.every((t) => hay.includes(t))) continue;
    const f = row.fields;
    let score;
    let field = 'name';
    if (f.name.startsWith(terms.join(' '))) score = 100;
    else if (f.name.split(' ').some((w) => w.startsWith(terms[0]))) score = 80;
    else if (f.name.includes(terms[0])) score = 60;
    else {
      field = ['nickname', 'location', 'branch', 'notes'].find((k) => terms.some((t) => f[k].includes(t))) || 'notes';
      score = { nickname: 50, location: 40, branch: 30, notes: 20 }[field];
    }
    if (isPlaceholder(row.p)) score -= 15;
    results.push({ p: row.p, score, field, terms });
  }
  return results.sort((a, b) => b.score - a.score || a.p.data.generation - b.p.data.generation || a.p.data.name.localeCompare(b.p.data.name)).slice(0, 40);
}

function snippet(text, terms) {
  const n = norm(text);
  const t = terms.find((x) => n.includes(x)) || '';
  const i = Math.max(0, n.indexOf(t));
  const start = Math.max(0, i - 24);
  const raw = (start > 0 ? '…' : '') + text.slice(start, i + t.length + 50) + (i + t.length + 50 < text.length ? '…' : '');
  return esc(raw).replace(new RegExp(`(${terms.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi'), '<mark>$1</mark>');
}

function resultContext(p, field, terms) {
  if (field !== 'name') return `${FIELD_LABEL[field]}: ${snippet(p.data[field], terms)}`;
  const r = viewerId && p.id !== viewerId ? relText(relationshipTo(p.id)) : '';
  return esc([r, `Gen ${p.data.generation}`, p.data.branch].filter(Boolean).join(' · '));
}

function initSearch() {
  const input = $('#search-input');
  const list = $('#search-results');
  const clear = $('#search-clear');
  let active = -1;

  const close = () => { list.hidden = true; active = -1; };
  const render = () => {
    const q = input.value;
    clear.hidden = !q;
    if (!q.trim()) return close();
    const res = runSearch(q);
    active = -1;
    list.innerHTML = res.length
      ? res.map(({ p, field, terms }) => `<li role="option"><button type="button" data-id="${p.id}">
          <span class="sr-text"><span class="sr-name">${esc(p.data.name)}</span><span class="sr-ctx">${resultContext(p, field, terms)}</span></span></button></li>`).join('')
      : `<li class="sr-empty">No one matches “${esc(q)}”</li>`;
    list.hidden = false;
  };
  const pick = (id) => {
    input.value = '';
    clear.hidden = true;
    close();
    input.blur();
    selectPerson(id, { openDrawer: true });
  };

  input.addEventListener('input', render);
  input.addEventListener('focus', () => { if (input.value.trim()) render(); });
  input.addEventListener('keydown', (e) => {
    const items = [...list.querySelectorAll('button[data-id]')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!items.length) return;
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((b, i) => b.classList.toggle('active', i === active));
      items[active].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = items[Math.max(0, active)];
      if (target) pick(target.dataset.id);
    } else if (e.key === 'Escape') {
      input.value = '';
      render();
      input.blur();
    }
  });
  list.addEventListener('click', (e) => { const b = e.target.closest('button[data-id]'); if (b) pick(b.dataset.id); });
  clear.addEventListener('click', () => { input.value = ''; render(); input.focus(); });
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.search') && !e.target.closest('#search-results')) close(); });
}

/* ═════════════════════════ Viewing as ═════════════════════════ */
function renderViewerButton() {
  $('#viewer-name').textContent = viewerId ? firstName(P(viewerId)) : 'Everyone';
  $('#viewer-btn').classList.toggle('is-set', !!viewerId);
}

function setViewer(id) {
  viewerId = id && byId.has(id) ? id : null;
  store.set('localStorage', KEYS.viewer, viewerId || 'neutral');
  const url = new URL(location.href);
  if (url.searchParams.has('me')) {
    if (viewerId) url.searchParams.set('me', viewerId); else url.searchParams.delete('me');
    window.history.replaceState(window.history.state, '', url);
  }
  renderViewerButton();
  renderPresets();
  renderLegendSides();
  if (chart) refreshTree({ duration: 0 });
  if ($('#drawer').classList.contains('is-open')) showDrawer(currentId);
  toast(viewerId ? `Viewing as ${P(viewerId).data.name}` : 'Browsing neutrally');
}

let pickerJump = false;
function openViewerPicker({ jumpToViewer = false } = {}) {
  pickerJump = jumpToViewer;
  const search = $('#viewer-search');
  search.value = '';
  renderViewerList('');
  $('#viewer-dialog').showModal();
  if (isDesktop()) search.focus();
}

function renderViewerList(q) {
  const people = q.trim()
    ? runSearch(q, { includePlaceholders: false }).map((r) => r.p)
    : [...byId.values()].filter((p) => !isPlaceholder(p)).sort((a, b) => a.data.name.localeCompare(b.data.name));
  $('#viewer-list').innerHTML = people.slice(0, 60).map((p) => `<li><button type="button" data-id="${p.id}" class="${p.id === viewerId ? 'is-current' : ''}">
    <span class="sr-name">${esc(p.data.name)}${p.data.nickname ? ` <small>“${esc(p.data.nickname)}”</small>` : ''}</span>
    <span class="sr-ctx">Gen ${p.data.generation} · ${esc(p.data.branch)}</span></button></li>`).join('')
    + (people.length > 60 ? '<li class="sr-empty">Keep typing to narrow the list…</li>' : '')
    + (!people.length ? '<li class="sr-empty">No match</li>' : '');
}

function initViewerPicker() {
  const dlg = $('#viewer-dialog');
  $('#viewer-btn').addEventListener('click', () => openViewerPicker());
  $('#viewer-search').addEventListener('input', (e) => renderViewerList(e.target.value));
  // Enter picks the top match instead of closing the dialog.
  dlg.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    dlg.querySelector('#viewer-list button[data-id]')?.click();
  });
  $('#viewer-neutral').addEventListener('click', () => { dlg.close(); setViewer(null); });
  $('#viewer-list').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-id]');
    if (!b) return;
    dlg.close();
    setViewer(b.dataset.id);
    if (pickerJump) selectPerson(b.dataset.id, { openDrawer: false });
  });
  // Closing without choosing counts as "browse neutrally" so the question isn't asked again.
  dlg.addEventListener('close', () => { if (!store.get('localStorage', KEYS.viewer)) store.set('localStorage', KEYS.viewer, 'neutral'); });
}

/* ═════════════════════════ Generated profile summary ═════════════════════════
   A short biography built from the graph (birth order, parents, siblings, spouses, children), led by
   the relationship to whoever is "viewing as". It's computed on the fly and never saved, so the
   notes in family-data.js (and admin exports) stay exactly as written. */
const ORDINAL_WORDS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const ordinalWord = (n) => ORDINAL_WORDS[n - 1] || ORD(n);
const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const numberWord = (n) => NUMBER_WORDS[n] || String(n);

function listJoin(items, max = 5) {
  const shown = items.length > max ? [...items.slice(0, max - 1), `${items.length - max + 1} others`] : items;
  if (shown.length <= 1) return shown.join('');
  if (shown.length === 2) return `${shown[0]} and ${shown[1]}`;
  return `${shown.slice(0, -1).join(', ')}, and ${shown[shown.length - 1]}`;
}

// How to name a relative in a sentence: drop a shared family surname ("Oupa Munashe" for a Muchenga sibling).
function shortName(personId, familyName) {
  const p = P(personId);
  if (isPlaceholder(p)) {
    const kind = p.data.name.replace(/ \(Name Unknown\)$/, '').toLowerCase();
    return `a ${/^\d/.test(kind) ? 'child' : kind.replace(/ \d+$/, '')} whose name isn't recorded`;
  }
  const words = p.data.name.split(' ');
  const rest = words.slice(0, -1).join(' ');
  // Keep the surname when only a title would be left ("Sekuru Chimvuri", not "Sekuru").
  if (/^(Sekuru|Gogo|Mbuya|Mai|Amai|Baba|Tete|Dr)$/i.test(rest)) return p.data.name;
  return words.length > 1 && words[words.length - 1] === familyName ? rest : p.data.name;
}

const nameInSentence = (pid) => (isPlaceholder(P(pid)) ? shortName(pid, '') : P(pid).data.name);

function birthOrderPhrase(p) {
  // Position among full brothers and sisters (children of exactly the same parents), eldest first.
  const ps = p.rels.parents;
  const group = P(ps[0]).rels.children.filter((cid) => {
    const c = P(cid);
    return c.rels.parents.length === ps.length && ps.every((x) => c.rels.parents.includes(x));
  });
  const word = gendered(p, 'son', 'daughter', 'child');
  if (ps.some((x) => BIRTH_ORDER_UNKNOWN.has(x))) return group.length <= 1 ? 'the only child' : `a ${word}`;
  // The only child of this couple (or of a lone recorded parent) who has half-brothers or sisters.
  if (group.length <= 1) return siblingsOf(p).length ? `a ${word}` : 'the only child';
  const rank = group.indexOf(p.id) + 1;
  const youngest = rank === group.length;
  const sameSex = p.data.gender === 'M' || p.data.gender === 'F'
    ? group.filter((cid) => P(cid).data.gender === p.data.gender) : [];
  const sexRank = sameSex.indexOf(p.id) + 1;
  if (rank === 1) return `the firstborn ${word}`;
  const overall = `the ${ordinalWord(rank)}${youngest ? ' and youngest' : ''} child`;
  if (!sexRank) return overall;
  return `${overall} (${sexRank === 1 ? 'firstborn' : ordinalWord(sexRank)} ${word})`;
}

function personSummary(id) {
  const p = P(id);
  const name = p.data.name;
  const family = name.split(' ').pop();
  const clauses = [];
  let sentence;

  if (p.rels.parents.length) {
    const fatherFirst = [...p.rels.parents].sort((x, y) => (P(y).data.gender === 'M') - (P(x).data.gender === 'M'));
    const parents = listJoin(fatherFirst.map(nameInSentence));
    sentence = `${name} is ${birthOrderPhrase(p)} of ${parents}`;
    const sibs = siblingsOf(p);
    const full = sibs.filter((x) => !x.note).map((x) => x.id).sort((x, y) => birthCompare(x, y) ?? 0);
    const half = sibs.filter((x) => x.note).map((x) => x.id).sort((x, y) => birthCompare(x, y) ?? 0);
    if (full.length) clauses.push(`${gendered(p, 'brother', 'sister', 'sibling')} to ${listJoin(full.map((x) => shortName(x, family)))}`);
    if (half.length) clauses.push(`${gendered(p, 'half-brother', 'half-sister', 'half-sibling')} to ${listJoin(half.map((x) => shortName(x, family)))}`);
  } else {
    sentence = `${name}`;
  }

  const spouses = p.rels.spouses.map(nameInSentence);
  const kids = p.rels.children.length;
  const kidsText = kids ? `${numberWord(kids)} ${kids === 1 ? 'child' : 'children'}` : '';
  const countText = (n) => `${numberWord(n)} ${n === 1 ? 'child' : 'children'}`;
  // With more than one partner, say which children belong to which ("John Mudzingwa (seven children) and Philemon Mudzingwa").
  const withEach = p.rels.spouses.map((sid, i) => {
    const n = p.rels.children.filter((cid) => P(cid).rels.parents.includes(sid)).length;
    return `${spouses[i]}${n ? ` (${countText(n)})` : ''}`;
  });
  // Children whose other parent isn't one of the recorded partners (Tapiwa, Stanley Ngwadzai's son before
  // Diana Muchenga) are named separately, so they aren't counted as the partner's children.
  const solo = spouses.length ? p.rels.children.filter((cid) => !p.rels.spouses.some((sid) => P(cid).rels.parents.includes(sid))) : [];
  const soloText = solo.length ? `${gendered(p, 'father', 'mother', 'parent')} of ${listJoin(solo.map(nameInSentence))} from another relationship` : '';
  const partnered = spouses.length > 1 || solo.length;
  if (partnered) {
    clauses.push(`married to ${listJoin(withEach)}`);
  } else if (spouses.length) clauses.push(`married to ${listJoin(spouses)}${kids ? ` with ${kidsText}` : ''}`);
  else if (kids) clauses.push(`${gendered(p, 'father', 'mother', 'parent')} of ${kidsText}`);
  if (soloText) clauses.push(soloText);

  if (!p.rels.parents.length) {
    // Founders and people who married into the family have no birth-order clause.
    const founder = FOUNDERS.find((f) => f.ids.includes(id));
    const line = neutralLine(id);
    const marriedInto = line.key === 'married' ? line.long.replace(/^Married into the /, '').replace(/ Lines?$/, '') : '';
    const withKids = kids ? `, with ${kidsText}` : '';
    let text;
    if (founder) text = `${name} is a founding ancestor of the ${founder.line} family${clauses.length ? `, ${clauses.join(', ')}` : ''}`;
    else if (marriedInto && spouses.length) text = `${name} married into the ${marriedInto} family as the ${gendered(p, 'husband', 'wife', 'spouse')} of ${partnered ? listJoin(withEach) : `${listJoin(spouses)}${withKids}`}${soloText ? `, and is the ${soloText}` : ''}`;
    else if (clauses.length) text = `${name} is ${clauses.join(', and ')}`;
    else text = `${name} is recorded in ${p.data.branch || 'the family tree'}`;
    return { lead: summaryLead(id), text: `${text}.` };
  }
  let text = sentence;
  if (clauses.length === 1) text += `, and ${clauses[0]}`;
  else if (clauses.length > 1) text += `, ${clauses.slice(0, -1).join(', ')}, and ${clauses[clauses.length - 1]}`;
  return { lead: summaryLead(id), text: `${text}.` };
}

function summaryLead(id) {
  if (!viewerId) return '';
  if (id === viewerId) return 'This is you';
  const r = relationshipTo(id);
  if (r.en === 'Not connected') return '';
  if (r.en.startsWith('Connected via')) return `Connected to you via ${r.en.slice('Connected via '.length)}`;
  const en = r.en.replace(/(^|[ -])([A-Z])(?=[a-z])/g, (m, pre, c) => pre + c.toLowerCase()).replace(/^tete/, 'Tete');
  return `Your ${en.replace(/tete's/, "Tete's")}${r.sn ? ` (${r.sn})` : ''}`;
}

/* ═════════════════════════ Drawer ═════════════════════════ */
let drawerExpanded = true;

function initDrawer() {
  const drawer = $('#drawer');
  $('#drawer-close').addEventListener('click', () => hideDrawer());
  $('#drawer-handle').addEventListener('click', () => setExpanded(!drawerExpanded));
  $('#p-rels').addEventListener('click', (e) => {
    const b = e.target.closest('.pill');
    if (b) selectPerson(b.dataset.id, { openDrawer: true });
  });
  $('#copy-link').addEventListener('click', copyLink);
  if (navigator.share) {
    $('#share-link').hidden = false;
    $('#share-link').addEventListener('click', () => {
      const p = P(currentId);
      navigator.share({ title: `${p.data.name} · Family Tree`, text: `${p.data.name} in our family tree`, url: personUrl(currentId) }).catch(() => {});
    });
  }
  let startY = null;
  drawer.addEventListener('touchstart', (e) => {
    if (e.target.closest('.drawer-body')) return;
    startY = e.touches[0].clientY;
  }, { passive: true });
  drawer.addEventListener('touchend', (e) => {
    if (startY === null) return;
    const dy = e.changedTouches[0].clientY - startY;
    startY = null;
    if (dy > 50) (drawerExpanded ? setExpanded(false) : hideDrawer());
    else if (dy < -50) setExpanded(true);
  });
  new ResizeObserver(() => {
    const h = drawer.classList.contains('is-open') ? drawer.getBoundingClientRect().height : 0;
    document.documentElement.style.setProperty('--drawer-h', `${h}px`);
  }).observe(drawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open') && !e.target.closest('input, textarea, dialog')) hideDrawer();
  });
}

function setExpanded(v) {
  drawerExpanded = v;
  const drawer = $('#drawer');
  drawer.classList.toggle('is-expanded', v);
  document.body.classList.toggle('drawer-expanded', v && drawer.classList.contains('is-open'));
  $('#drawer-handle').setAttribute('aria-expanded', String(v));
  $('#drawer-handle').setAttribute('aria-label', v ? 'Collapse details' : 'Expand details');
  requestAnimationFrame(() => centerOnMain());
}

function hideDrawer({ recenter = true } = {}) {
  const drawer = $('#drawer');
  if (!drawer.classList.contains('is-open')) return;
  if (drawer.contains(document.activeElement)) document.activeElement.blur();
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open', 'drawer-expanded');
  if (recenter) centerOnMain();
}

function showDrawer(id) {
  const p = P(id);
  const x = p.data;
  $('#link-fallback').hidden = true;
  $('#p-name').textContent = x.name + (x.deceased ? ' ✝️' : '');
  $('#p-nick').hidden = !x.nickname;
  $('#p-nick').textContent = x.nickname ? `“${x.nickname}”` : '';

  const badges = [];
  if (viewerId) {
    if (id === viewerId) badges.push('<span class="badge b-rel">You</span>');
    else {
      const r = relationshipTo(id);
      badges.push(`<span class="badge b-rel">${esc(r.en)}${r.sn ? ` <span class="sn">· ${esc(r.sn)}</span>` : ''}</span>`);
      const side = getPerspectiveSide(viewerId, id);
      if (side) badges.push(`<span class="badge b-${side}">${SIDE_LABEL[side]}</span>`);
    }
  } else {
    const line = neutralLine(id);
    if (line.long) badges.push(`<span class="badge b-line-${line.key}">${esc(line.long)}</span>`);
  }
  if (x.deceased) badges.push('<span class="badge b-deceased">✝️ Deceased</span>');
  if (isSeparateUnion(id)) badges.push(`<span class="badge b-union" title="${esc(unionNote(id))}">Separate union</span>`);
  if (siblingsOf(p).some((s) => s.note === 'half')) badges.push('<span class="badge b-union">Half-sibling</span>');
  badges.push(`<span class="badge">Gen ${x.generation}</span>`);
  if (x.branch) badges.push(`<span class="badge">${esc(x.branch)}</span>`);
  $('#p-badges').innerHTML = badges.join('');

  const summary = personSummary(id);
  $('#p-summary').innerHTML = (summary.lead ? `<strong class="p-lead">${esc(summary.lead)}</strong> · ` : '') + esc(summary.text);
  $('#p-loc-row').hidden = !x.location;
  $('#p-loc').textContent = x.location;
  $('#p-notes-row').hidden = !x.notes;
  $('#p-notes').textContent = x.notes;

  const multiSpouse = p.rels.spouses.length > 1;
  const pill = (rid, note = '') => {
    const r = P(rid);
    return `<button type="button" class="pill g-${r.data.gender || 'U'}" data-id="${rid}"><span class="dot"></span>${esc(r.data.name)}${r.data.deceased ? ' ✝️' : ''}${note ? ` <small>${esc(note)}</small>` : ''}</button>`;
  };
  const childNote = (cid) => {
    if (!multiSpouse) return '';
    const other = P(cid).rels.parents.find((pid) => pid !== p.id);
    return other ? `with ${firstName(P(other))}` : '';
  };
  const groups = [
    ['Parents', p.rels.parents.map((r) => pill(r))],
    [p.rels.spouses.length > 1 ? 'Spouses' : 'Spouse', p.rels.spouses.map((r) => pill(r))],
    ['Siblings', siblingsOf(p).map((s) => pill(s.id, s.note))],
    ['Children', p.rels.children.map((r) => pill(r, childNote(r)))],
  ];
  $('#p-rels').innerHTML = groups.map(([title, items]) => `<div class="rel-group"><h3>${title}</h3>${
    items.length ? `<div class="pills">${items.join('')}</div>` : '<span class="rel-none">None recorded</span>'}</div>`).join('');

  const showMe = !!viewerId && viewerId !== id;
  $('#link-me-row').hidden = !showMe;
  if (showMe) $('#link-me-text').textContent = `Open the link as ${firstName(P(viewerId))}`;
  $('#admin-actions').hidden = !document.body.classList.contains('admin');

  const drawer = $('#drawer');
  drawer.classList.add('is-open');
  drawer.classList.toggle('is-expanded', drawerExpanded);
  drawer.setAttribute('aria-hidden', 'false');
  drawer.querySelector('.drawer-body').scrollTop = 0;
  document.body.classList.add('drawer-open');
  document.body.classList.toggle('drawer-expanded', drawerExpanded);
  $('#drawer-handle').setAttribute('aria-expanded', String(drawerExpanded));
  $('#drawer-handle').setAttribute('aria-label', drawerExpanded ? 'Collapse details' : 'Expand details');
}

/* ═════════════════════════ Links ═════════════════════════ */
function personUrl(id, withMe = false) {
  const url = new URL(location.origin + location.pathname);
  url.searchParams.set('person', id);
  if (withMe && viewerId) url.searchParams.set('me', viewerId);
  return url.toString();
}

async function copyLink() {
  const url = personUrl(currentId, $('#link-me').checked && !$('#link-me-row').hidden);
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.append(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    if (!ok) {
      const box = $('#link-fallback');
      box.value = url;
      box.hidden = false;
      box.focus();
      box.select();
      toast('Press and hold the link below to copy it');
      return;
    }
  }
  $('#link-fallback').hidden = true;
  toast(`Link to ${firstName(P(currentId))} copied`);
}

/* ═════════════════════════ Controls & export ═════════════════════════ */
function initControls() {
  const zoomBy = (amount) => window.f3.handlers.manualZoom({ amount, svg: chart.svg, transition_time: 250 });
  $('#zoom-in').addEventListener('click', () => zoomBy(1.25));
  $('#zoom-out').addEventListener('click', () => zoomBy(0.8));
  $('#zoom-fit').addEventListener('click', () => chart.updateTree({ tree_position: 'fit', transition_time: TRANSITION_MS }));

  const detailBtn = $('#toggle-detail');
  detailBtn.addEventListener('click', () => {
    detailed = !detailed;
    document.body.classList.toggle('compact', !detailed);
    detailBtn.setAttribute('aria-pressed', String(detailed));
    detailBtn.setAttribute('aria-label', detailed ? 'Switch to compact cards' : 'Switch to detailed cards');
    const L = detailed ? LAYOUT.detailed : LAYOUT.compact;
    chart.setCardXSpacing(L.x).setCardYSpacing(L.y);
    refreshTree();
    centerOnMain();
    toast(detailed ? 'Detailed cards' : 'Compact cards');
  });

  setupMenu($('#export-btn'), $('#export-menu'), (b) => {
    if (b.dataset.export === 'json') exportJson(); else exportGedcom();
  });
}

function setupMenu(btn, menu, onPick, beforeOpen) {
  const setOpen = (open) => { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', () => {
    if (beforeOpen && beforeOpen() === false) return;
    const opening = menu.hidden;
    document.querySelectorAll('.export-menu').forEach((m) => (m.hidden = true));
    setOpen(opening);
  });
  menu.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    setOpen(false);
    onPick(b);
  });
  document.addEventListener('pointerdown', (e) => { if (!menu.contains(e.target) && !btn.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
}

const stamp = () => new Date().toISOString().slice(0, 10);

function download(filename, text, type) {
  const blob = new Blob([text], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function exportJson() {
  download(`muchenga-dyoko-family-tree-${stamp()}.json`, JSON.stringify([...byId.values()], null, 2), 'application/json');
  toast('JSON backup downloaded');
}

// GEDCOM 5.5.1 — imports into Family Echo, Gramps, Ancestry, MyHeritage and most genealogy tools.
function exportGedcom() {
  const people = [...byId.values()];
  const indi = new Map(people.map((p, i) => [p.id, `@I${i + 1}@`]));
  const families = new Map();
  const famFor = (ids) => {
    const key = [...ids].sort().join('+');
    if (!families.has(key)) families.set(key, { parents: [...ids], children: [] });
    return families.get(key);
  };
  for (const p of people) {
    if (p.rels.parents.length) famFor(p.rels.parents).children.push(p.id);
    for (const s of p.rels.spouses) famFor([p.id, s]);
  }
  const famIds = new Map([...families.keys()].map((k, i) => [k, `@F${i + 1}@`]));
  const famc = new Map();
  const fams = new Map();
  for (const [key, f] of families) {
    for (const c of f.children) famc.set(c, [...(famc.get(c) || []), famIds.get(key)]);
    for (const par of f.parents) fams.set(par, [...(fams.get(par) || []), famIds.get(key)]);
  }

  const lines = ['0 HEAD', '1 SOUR MHURI_YEDU_TREE', '2 NAME Mhuri Yedu - Our Family Tree', '1 GEDC', '2 VERS 5.5.1', '2 FORM LINEAGE-LINKED', '1 CHAR UTF-8', `1 DATE ${gedDate(new Date())}`];
  const clean = (s) => String(s).replace(/[\r\n]+/g, ' ').replace(/@/g, '@@');
  const pushText = (level, tag, text) => {
    const chunks = clean(text).match(/.{1,200}/g) || [''];
    lines.push(`${level} ${tag} ${chunks[0]}`);
    for (const c of chunks.slice(1)) lines.push(`${level + 1} CONC ${c}`);
  };
  for (const p of people) {
    const x = p.data;
    lines.push(`0 ${indi.get(p.id)} INDI`);
    lines.push(`1 NAME ${gedName(p)}`);
    if (x.nickname) lines.push(`2 NICK ${clean(x.nickname)}`);
    lines.push(`1 SEX ${x.gender === 'M' || x.gender === 'F' ? x.gender : 'U'}`);
    if (x.deceased) lines.push('1 DEAT Y');
    if (x.location) { lines.push('1 RESI'); pushText(2, 'PLAC', x.location); }
    const line = neutralLine(p.id).long;
    pushText(1, 'NOTE', [x.notes, `${line ? `${line}. ` : ''}Generation ${x.generation}. Branch: ${x.branch}.`].filter(Boolean).join(' '));
    pushText(1, 'REFN', p.id);
    for (const f of famc.get(p.id) || []) lines.push(`1 FAMC ${f}`);
    for (const f of fams.get(p.id) || []) lines.push(`1 FAMS ${f}`);
  }
  for (const [key, f] of families) {
    lines.push(`0 ${famIds.get(key)} FAM`);
    const [a, b] = f.parents.map(P);
    let husb = null;
    let wife = null;
    if (b) { if (a.data.gender === 'F' || b.data.gender === 'M') { husb = b; wife = a; } else { husb = a; wife = b; } }
    else if (a.data.gender === 'F') wife = a; else husb = a;
    if (husb) lines.push(`1 HUSB ${indi.get(husb.id)}`);
    if (wife) lines.push(`1 WIFE ${indi.get(wife.id)}`);
    if (b && a.rels.spouses.includes(b.id)) lines.push('1 MARR Y');
    for (const c of f.children) lines.push(`1 CHIL ${indi.get(c)}`);
  }
  lines.push('0 TRLR');
  download(`muchenga-dyoko-family-tree-${stamp()}.ged`, lines.join('\r\n') + '\r\n', 'text/plain;charset=utf-8');
  toast('GEDCOM file downloaded');
}

function gedName(p) {
  if (isPlaceholder(p)) return p.data.name.replace(/@/g, '@@');
  const name = p.data.name.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const parts = name.split(' ');
  if (parts.length < 2) return name;
  const surname = parts.pop();
  return `${parts.join(' ')} /${surname}/`;
}

function gedDate(d) {
  return `${d.getDate()} ${['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][d.getMonth()]} ${d.getFullYear()}`;
}

/* ═════════════════════════ Admin edit mode ═════════════════════════ */
const isAdmin = () => document.body.classList.contains('admin');

function initAdmin() {
  const btn = $('#admin-btn');
  const dlg = $('#admin-dialog');
  const pin = $('#admin-pin');
  const err = $('#admin-error');
  const updateBtn = () => btn.setAttribute('aria-label', isAdmin() ? 'Admin menu' : 'Admin mode (locked)');
  updateBtn();

  setupMenu(btn, $('#admin-menu'), (b) => {
    const action = b.dataset.admin;
    if (action === 'export') exportDataFile();
    else if (action === 'discard') discardEdits();
    else if (action === 'lock') {
      document.body.classList.remove('admin');
      store.del('sessionStorage', KEYS.admin);
      updateBtn();
      $('#admin-actions').hidden = true;
      toast('Admin mode locked');
    }
  }, () => {
    if (isAdmin()) { renderAdminStatus(); return true; }
    pin.value = '';
    err.hidden = true;
    dlg.showModal();
    pin.focus();
    return false;
  });

  $('#admin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (pin.value !== ADMIN_PIN) { err.hidden = false; pin.select(); return; }
    dlg.close();
    document.body.classList.add('admin');
    store.set('sessionStorage', KEYS.admin, '1');
    updateBtn();
    if ($('#drawer').classList.contains('is-open')) $('#admin-actions').hidden = false;
    toast('Admin mode on — open anyone to edit');
  });

  $('#admin-actions').addEventListener('click', (e) => {
    const b = e.target.closest('[data-edit]');
    if (b) openEditor(b.dataset.edit, currentId);
  });
  $('#edit-form').addEventListener('submit', onEditSubmit);
}

function renderAdminStatus() {
  const n = editCount();
  $('#admin-status').textContent = n
    ? `${n} ${n === 1 ? 'person' : 'people'} changed on this device and not yet published.`
    : 'No unpublished edits on this device.';
  const discard = $('[data-admin="discard"]');
  discard.hidden = !n;
  discard.textContent = 'Discard edits on this device';
  discard.classList.remove('is-armed');
  discardArmedUntil = 0;
}

let editing = null; // { mode, id }
function openEditor(mode, id) {
  const p = P(id);
  editing = { mode, id };
  const f = $('#edit-form');
  f.reset();
  const titles = { edit: `Edit ${p.data.name}`, spouse: `Add a spouse for ${p.data.name}`, child: `Add a child of ${p.data.name}` };
  $('#edit-title').textContent = titles[mode];
  $('#edit-sub').textContent = mode === 'edit' ? '' : mode === 'spouse'
    ? 'Leave the name as "Spouse (Name Unknown)" if you only know they married.'
    : 'Leave the name as "Child (Name Unknown)" if you only know a child exists.';
  $('#f-generation-wrap').hidden = mode !== 'edit';
  $('#f-other-parent-wrap').hidden = mode !== 'child';
  const fill = (k, v) => {
    if (k === 'gender') { // radio group: '' is "Unspecified"
      f.querySelectorAll('input[name="gender"]').forEach((r) => { r.checked = r.value === (v || ''); });
      return;
    }
    const el = f.elements.namedItem(k);
    if (el.type === 'checkbox') el.checked = !!v; else el.value = v ?? '';
  };
  if (mode === 'edit') {
    for (const k of ['name', 'nickname', 'gender', 'deceased', 'generation', 'location', 'branch', 'notes']) fill(k, p.data[k]);
  } else if (mode === 'spouse') {
    fill('name', 'Spouse (Name Unknown)');
    fill('gender', p.data.gender === 'M' ? 'F' : p.data.gender === 'F' ? 'M' : '');
    fill('branch', p.data.branch);
  } else {
    fill('name', 'Child (Name Unknown)');
    fill('gender', '');
    fill('branch', p.data.branch);
    $('#f-other-parent').innerHTML = p.rels.spouses.map((s) => `<option value="${s}">${esc(P(s).data.name)}</option>`).join('')
      + '<option value="">No other parent recorded</option>';
  }
  $('#edit-dialog').showModal();
  if (isDesktop()) f.elements.namedItem('name').focus();
}

function makeId(name, generation) {
  const slug = norm(name).replace(/\(.*?\)/g, '').trim().split(/\s+/)[0].replace(/[^a-z0-9]/g, '') || 'person';
  const base = `g${generation}_${slug}`;
  let id = base;
  for (let i = 2; byId.has(id); i++) id = `${base}_${i}`;
  return id;
}

function onEditSubmit(e) {
  e.preventDefault();
  const f = e.target;
  const val = (k) => f.elements.namedItem(k).value.trim();
  const name = val('name');
  if (!name) { f.elements.namedItem('name').focus(); return; }
  const { mode, id } = editing;
  const p = P(id);
  const fields = { name, nickname: val('nickname'), gender: val('gender') || null, deceased: f.elements.namedItem('deceased').checked, location: val('location'), branch: val('branch'), notes: val('notes') };
  const touched = [];
  let focus = id;

  if (mode === 'edit') {
    Object.assign(p.data, fields, { generation: Number(val('generation')) || p.data.generation });
    touched.push(p);
  } else if (mode === 'spouse') {
    const sp = { id: makeId(name, p.data.generation), data: { ...fields, side: p.data.side, generation: p.data.generation }, rels: { parents: [], spouses: [id], children: [] } };
    p.rels.spouses.push(sp.id);
    byId.set(sp.id, sp);
    touched.push(p, sp);
    focus = sp.id;
  } else {
    const otherId = val('otherParent');
    const other = otherId ? P(otherId) : null;
    const side = other && other.data.side !== p.data.side ? 'both' : p.data.side;
    const parents = [id, ...(other ? [otherId] : [])];
    const child = { id: makeId(name, p.data.generation + 1), data: { ...fields, side, generation: p.data.generation + 1 }, rels: { parents, spouses: [], children: [] } };
    byId.set(child.id, child);
    for (const pid of parents) { P(pid).rels.children.push(child.id); touched.push(P(pid)); }
    touched.push(child);
    focus = child.id;
  }
  saveEdits(touched);
  $('#edit-dialog').close();
  applyDataChange(focus);
  toast(mode === 'edit' ? 'Saved' : `${name} added`);
}

function applyDataChange(focusId) {
  byId = syncGraph([...byId.values()]);
  rebuildDerived();
  chart.updateData(chartData());
  currentId = null; // force a re-render of the focused person
  renderPresets();
  selectPerson(byId.has(focusId) ? focusId : DEFAULT_PERSON_ID, { history: 'replace', openDrawer: true });
}

// Two taps instead of confirm(): some in-app browsers (WhatsApp, embedded views) block native dialogs.
let discardArmedUntil = 0;
function discardEdits() {
  const n = editCount();
  if (!n) return;
  const btn = $('[data-admin="discard"]');
  if (Date.now() > discardArmedUntil) {
    discardArmedUntil = Date.now() + 5000;
    $('#admin-menu').hidden = false;
    $('#admin-btn').setAttribute('aria-expanded', 'true');
    btn.textContent = `Tap again to delete ${n} unpublished ${n === 1 ? 'change' : 'changes'} (can't be undone)`;
    btn.classList.add('is-armed');
    return;
  }
  discardArmedUntil = 0;
  store.del('localStorage', KEYS.edits);
  loadData();
  if (viewerId && !byId.has(viewerId)) { viewerId = null; store.set('localStorage', KEYS.viewer, 'neutral'); renderViewerButton(); }
  chart.updateData(chartData());
  const keep = byId.has(currentId) ? currentId : DEFAULT_PERSON_ID;
  currentId = null;
  renderPresets();
  selectPerson(keep, { history: 'replace', openDrawer: true });
  toast('Local edits discarded');
}

const DATA_FILE_HEADER = `// Unified Muchenga (paternal) + Dyoko/Aswel and Chimvuri (maternal) family dataset.
//
// Schema: { id, data: { name, nickname, gender, deceased, side, generation, branch, location, notes },
//           rels: { parents: [], spouses: [], children: [] } }
//   gender:     "M" | "F" | null (unspecified)
//   side:       "paternal" | "maternal" | "both"
//   generation: 1 = great-grandparents of Oupa Munashe Muchenga (Sekuru Vhorogonya Muchenga / Sekuru Muzungu Dyoko / Sekuru Chimvuri);
//               0 = the one generation above them
//
// Every relationship must be listed on BOTH people (parent <-> child, spouse <-> spouse).
// After editing, run:  node validate.mjs
// See README.md for how to add a person.
`;

function exportDataFile() {
  const fmt = (o) => JSON.stringify(o).replace(/,"/g, ', "').replace(/":/g, '": ');
  const body = [...byId.values()].map((p) => `  {\n    id: ${JSON.stringify(p.id)},\n    data: ${fmt(p.data)},\n    rels: ${fmt(p.rels)}\n  }`).join(',\n');
  const text = `${DATA_FILE_HEADER}\nexport const DEFAULT_PERSON_ID = '${DEFAULT_PERSON_ID}';\n\nexport const familyData = [\n${body}\n];\n`;
  download('family-data.js', text, 'text/javascript;charset=utf-8');
  toast('family-data.js downloaded — replace the file in the project and publish');
}

/* ═════════════════════════ Go ═════════════════════════ */
document.addEventListener('click', (e) => { const b = e.target.closest('dialog [data-close]'); if (b) b.closest('dialog').close(); });
initGate();
