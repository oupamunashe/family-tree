// Checks family-data.js for broken or one-way relationships and duplicate people.
// Usage:  node validate.mjs
import { readFileSync } from 'node:fs';

// family-data.js is an ES module written for the browser; load it as one without needing a package.json.
const source = readFileSync(process.argv[2] || new URL('./family-data.js', import.meta.url), 'utf8');
const { familyData, DEFAULT_PERSON_ID } = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(source));

const errors = [];
const warnings = [];
const byId = new Map();

for (const p of familyData) {
  if (!p.id || typeof p.id !== 'string') errors.push(`Person without a valid id: ${JSON.stringify(p.data?.name)}`);
  if (byId.has(p.id)) errors.push(`Duplicate id: ${p.id}`);
  byId.set(p.id, p);
  const d = p.data || {};
  if (!d.name) errors.push(`${p.id}: missing name`);
  if (!['M', 'F', null].includes(d.gender)) errors.push(`${p.id}: gender must be "M", "F" or null (unspecified)`);
  if (!['paternal', 'maternal', 'both'].includes(d.side)) errors.push(`${p.id}: side must be paternal, maternal or both`);
  if (!Number.isInteger(d.generation)) errors.push(`${p.id}: generation must be a whole number`);
  if (typeof d.deceased !== 'boolean') errors.push(`${p.id}: deceased must be true or false`);
  for (const k of ['parents', 'spouses', 'children']) {
    if (!Array.isArray(p.rels?.[k])) errors.push(`${p.id}: rels.${k} must be an array`);
    else if (new Set(p.rels[k]).size !== p.rels[k].length) errors.push(`${p.id}: rels.${k} lists someone twice`);
  }
}

const inverse = { parents: 'children', children: 'parents', spouses: 'spouses' };
for (const p of familyData) {
  for (const [k, back] of Object.entries(inverse)) {
    for (const otherId of p.rels?.[k] || []) {
      const other = byId.get(otherId);
      if (!other) { errors.push(`${p.id}: rels.${k} points to unknown id "${otherId}"`); continue; }
      if (otherId === p.id) errors.push(`${p.id}: lists themself in rels.${k}`);
      if (!other.rels[back].includes(p.id)) errors.push(`${p.id} lists ${otherId} in rels.${k}, but ${otherId} does not list ${p.id} in rels.${back}`);
    }
  }
  if (p.rels.parents.length > 2) errors.push(`${p.id}: has more than two parents`);
  for (const parentId of p.rels.parents) {
    const parent = byId.get(parentId);
    if (parent && parent.data.generation >= p.data.generation) warnings.push(`${p.id}: generation ${p.data.generation} is not below parent ${parentId} (generation ${parent.data.generation})`);
  }
}

// Same name appearing twice: fine for placeholders and known namesakes, otherwise worth a look.
const isPlaceholder = (n) => /\(Name Unknown\)$/.test(n);
const byName = new Map();
for (const p of familyData) {
  const key = p.data.name.trim().toLowerCase();
  if (isPlaceholder(p.data.name)) continue;
  byName.set(key, [...(byName.get(key) || []), p.id]);
}
for (const [name, ids] of byName) if (ids.length > 1) warnings.push(`Name "${name}" is used by ${ids.length} people (${ids.join(', ')}). Fine if they are different relatives.`);

// The maternal/paternal bridge must be a single connected family.
const bridge = ['g3_mary', 'g3_godfrey', 'g4_diana', 'g4_obsolom', 'g4_oupa', 'g4_olinda', 'g4_stanley', 'g4_paida'];
for (const id of bridge) if (!byId.has(id)) errors.push(`Bridge person missing: ${id}`);
const mary = byId.get('g3_mary');
if (mary && !mary.rels.spouses.includes('g3_godfrey')) errors.push('Mary Dyoko must be married to Godfrey Muchenga');
if (mary && !mary.rels.parents.includes('g2_aswel')) errors.push('Mary Dyoko must link up to Aswel Malunga');
const cephas = byId.get('g3_cephas');
if (cephas && cephas.rels.parents.includes('g2_aswel')) errors.push('Cephas Kadango is Jane Chimvuri\'s son from an earlier union, not Aswel Malunga\'s');
const godfrey = byId.get('g3_godfrey');
if (godfrey && !godfrey.rels.parents.includes('g2_clever')) errors.push('Godfrey Muchenga must link up to Clever Muchenga');
for (const name of ['Mary Dyoko', 'Godfrey Muchenga', 'Oupa Munashe Muchenga', 'Diana Muchenga', 'Obsolom Muchenga', 'Olinda Ropafadzo Muchenga']) {
  const n = familyData.filter((p) => p.data.name === name).length;
  if (n !== 1) errors.push(`"${name}" should appear exactly once, found ${n}`);
}
// The Chimvuri lineage joins through the one existing Jane Chimvuri record.
for (const name of ['Jane Chimvuri', 'Sekuru Chimvuri', 'Gogo Kutsenga', 'Aswel Malunga', 'Cephas Kadango', 'Stanley Pasipanodya Ngwadzai', 'Diana Muchenga', 'Tapiwa Dean Ngwadzai', 'Ruvimbo Molita Ngwadzai', 'Charles Ngwadzai', 'Roelin Ngwadzai', 'Charles Tonderai Matara', 'Janet Duma']) {
  const n = familyData.filter((p) => p.data.name === name).length;
  if (n !== 1) errors.push(`"${name}" should appear exactly once, found ${n}`);
}
const jane = byId.get('g2_jane');
if (jane && !(jane.rels.parents.includes('g1_chimvuri') && jane.rels.parents.includes('g1_kutsenga'))) errors.push('Jane Chimvuri must link up to Sekuru Chimvuri and Gogo Kutsenga');
if (byId.get('g1_chimvuri')?.rels.children.indexOf('g2_jane') !== 2) errors.push('Jane Chimvuri must be the 3rd child listed for Sekuru Chimvuri');
const loveness = byId.get('g2_loveness');
if (loveness && loveness.rels.children.some((c) => byId.get(c)?.rels.parents.includes('g2_philemon_mudzingwa'))) errors.push('Loveness Chimvuri had no children with Philemon Mudzingwa; her children are John Mudzingwa\'s');
// Matara bridge: Stanley Ngwadzai is the 2nd child of Charles Tonderai Matara and Janet Duma. His four children:
// Tapiwa (an earlier union, Stanley only) and three with Diana Muchenga. The prior-union children link to one parent only.
const stanley = byId.get('g4_stanley');
if (stanley) {
  if (!(stanley.rels.parents.includes('g3_charles_matara') && stanley.rels.parents.includes('g3_janet_duma'))) errors.push('Stanley Ngwadzai must link up to Charles Tonderai Matara and Janet Duma');
  if (byId.get('g3_charles_matara')?.rels.children.indexOf('g4_stanley') !== 1) errors.push('Stanley Ngwadzai must be the 2nd child listed for Charles Tonderai Matara');
  if (stanley.rels.children.length !== 4) errors.push('Stanley Ngwadzai should have 4 children (Tapiwa plus three with Diana Muchenga)');
}
for (const [kid, parent] of [['g5_tapiwa', 'g4_stanley'], ['g5_marshall_zvai', 'g4_tambudzai_zvai'], ['g5_munashe_zvai', 'g4_tambudzai_zvai'], ['g5_delight_matara', 'g4_chipo_matara']]) {
  const k = byId.get(kid);
  if (k && (k.rels.parents.length !== 1 || k.rels.parents[0] !== parent)) errors.push(`${k.data.name} is from an earlier union and must link only to ${byId.get(parent)?.data.name}`);
}
// Chimvuri and Chimbani are separate families: no Chimbani may be recorded as a Chimvuri by blood.
// (Marrying a Chimvuri descendant is fine: Paida Chimbani Moyo is Oupa's wife.)
const chimvuri = new Set();
const down = (id) => { if (chimvuri.has(id) || !byId.has(id)) return; chimvuri.add(id); byId.get(id).rels.children.forEach(down); };
['g0_chimvuri_father', 'g1_kutsenga', 'g1_chinyenye'].forEach(down);
for (const p of familyData.filter((x) => /chimbani/i.test(x.data.name))) {
  if (chimvuri.has(p.id) || p.rels.parents.some((id) => chimvuri.has(id))) errors.push(`${p.data.name} (Chimbani) is recorded as a Chimvuri descendant; they are separate families`);
}

if (!byId.has(DEFAULT_PERSON_ID)) errors.push(`DEFAULT_PERSON_ID "${DEFAULT_PERSON_ID}" does not exist`);

// Who is reachable from the default person?
const seen = new Set([DEFAULT_PERSON_ID]);
const queue = [DEFAULT_PERSON_ID];
while (queue.length) {
  const p = byId.get(queue.shift());
  if (!p) continue;
  for (const id of [...p.rels.parents, ...p.rels.spouses, ...p.rels.children]) if (!seen.has(id) && byId.has(id)) { seen.add(id); queue.push(id); }
}
const unreachable = familyData.filter((p) => !seen.has(p.id));
if (unreachable.length) warnings.push(`${unreachable.length} people are not connected to ${DEFAULT_PERSON_ID}: ${unreachable.map((p) => p.data.name).join(', ')}`);

const counts = familyData.reduce((a, p) => ((a[p.data.side] = (a[p.data.side] || 0) + 1), a), {});
console.log(`People: ${familyData.length}  (paternal ${counts.paternal || 0}, maternal ${counts.maternal || 0}, both ${counts.both || 0})`);
console.log(`Reachable from ${DEFAULT_PERSON_ID}: ${seen.size}`);
for (const w of warnings) console.log('WARN  ' + w);
for (const e of errors) console.log('ERROR ' + e);
console.log(errors.length ? `\n${errors.length} error(s).` : '\nOK: no errors.');
process.exit(errors.length ? 1 : 0);
