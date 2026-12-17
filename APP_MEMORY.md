# APP_MEMORY: Mhuri Yedu · Our Family Tree

The master reference for this app: what each file does, the rules the data must follow, and how to change things without breaking them. It's written for you and for any AI assistant you work with later. If you're an assistant, **read sections 3 and 7 before editing anything.**

*Written 13 December 2026; updated 16 December 2026 when the Chimvuri lineage was added, and 17 December 2026 when Paida's family was added and the tree was renamed. Line numbers are correct as of 16 December and will drift as the code changes. Each one comes with a function or variable name so you can find it again.*

---

## 1. Project overview & deployment pipeline

| | |
|---|---|
| **What it is** | **Mhuri Yedu · Our Family Tree** (renamed from "Muchenga & Dyoko Family Tree" on 17 Dec 2026 so relatives with other surnames, such as the Ngwadzai children, feel it is theirs too; don't name it after one surname). A private, mobile-first family tree for the family WhatsApp group: 409 people over 7 generations (0–6). The paternal side is the **Muchenga** line. The maternal side is the **Dyoko (Aswel)** line and, through Jane Chimvuri, the **Chimvuri** line. |
| **Local folder** | `/Users/NationBuilder/Documents/OUPA FOLDER/PERSONAL/family-tree` |
| **GitHub** | `https://github.com/oupamunashe/family-tree` (remote `origin`, branch `main`). Keep the repository **private**: it holds family names and notes. |
| **Hosting** | Vercel, imported from that GitHub repository. Framework preset **Other**, no build command, no output directory. |
| **Tech** | Plain HTML + CSS + JavaScript ES modules. **No build step, no npm, no package.json.** The tree is drawn by [family-chart](https://github.com/donatso/family-chart) **v0.9.0** and D3 **v7.9.0**, both loaded from the jsDelivr CDN in `index.html`. |

### How a change reaches the family

```
edit files locally ─► node validate.mjs ─► git commit ─► git push origin main ─► Vercel redeploys (about a minute) ─► family refreshes the link
```

1. Edit the files, or export an updated `family-data.js` from Admin mode (section 4).
2. Check the data:
   ```bash
   node validate.mjs
   ```
   It must end with `OK: no errors.`
3. Preview locally (browsers block ES modules opened straight from disk, so open it through a local server):
   ```bash
   python3 -m http.server 8000
   ```
   Then open http://localhost:8000.
4. Commit and push:
   ```bash
   git add index.html styles.css app.js family-data.js README.md APP_MEMORY.md validate.mjs .gitignore
   git commit -m "Describe the change"
   git push origin main
   ```
5. Every push to `main` makes Vercel rebuild automatically. There's nothing to build, so it just re-serves the files. Open the `*.vercel.app` link and refresh to check.

> **Git state on 16 Dec 2026:** GitHub's `main` has three commits made in the browser ("Add files via upload", 16 Dec), each replacing `family-data.js`. The local branch is still at `23aadf1`, so it is **3 commits behind**. The local `family-data.js` already contains the latest upload, plus the Chimvuri lineage. Before the next commit, move the local branch to GitHub's version *without touching the files*:
> ```bash
> git fetch origin
> git reset origin/main
> ```
> Then `git status` shows only the real local changes: Chimvuri data, app/style changes, and the new `APP_MEMORY.md`, `validate.mjs` and `.gitignore`. Commit and push as above. **Uploading through the GitHub website works**, but always copy the uploaded file back into this folder (or run `git pull`) before editing locally, so the two never drift apart.
>
> The Vercel project itself wasn't checked from this computer: confirm in the Vercel dashboard that it's connected to `oupamunashe/family-tree` and deploys `main`.

> **Anything committed is served publicly on the web**, even if the repository is private, because Vercel serves every file in it. `.gitignore` keeps the source documents (`*.csv`, `*.pdf`, `*.docx`) and backup zips (`*.zip`) out of git. Never remove those lines.

---

## 2. File-by-file architecture map

| File | Role | Edit it when… |
|---|---|---|
| `index.html` (211 lines) | The page skeleton. It loads the family-chart CSS, D3, family-chart, then `styles.css` and `app.js`. It holds: the PIN screen (`#pin-gate`); the header (`#viewer-btn` "Viewing as", `#search-input`, `#roots-btn` with `#roots-menu`); the tree container `#FamilyChart`; the **Legend** (`#legend-btn` / `#legend-body`); the floating controls (zoom, fit, compact, export, admin lock `#admin-btn` with `#admin-menu`); the person drawer (`#drawer` with `#p-summary`, `#p-badges`, `#admin-actions`, `#p-rels`, `#copy-link`); and three `<dialog>`s (`#viewer-dialog`, `#admin-dialog`, `#edit-dialog` with the gender radios `name="gender"`). | You need a new button, field or dialog. Keep the element IDs: `app.js` looks them up by ID. |
| `styles.css` (474 lines) | Dark theme. Colour tokens live in `:root` at the top: `--male`, `--female`, `--unknown`, `--paternal`, `--maternal`, `--line-muchenga`, `--line-dyoko`, `--line-chimvuri` (lime), `--union`, `--child-line`, `--separate`. It covers card styles (`.fc-card.g-M / .g-F / .g-U`, side stripes `.s-*` / `.l-*`), line styles (`.link-union`, `.link-child`, `.link-separate`, `.union-marker`), drawer, dialogs, gender selector, legend, and the desktop layout at 900px wide and above. | Changing colours or layout. Change a colour once in `:root` and it updates everywhere. |
| `app.js` (1,705 lines) | All behaviour: PIN gate, data loading and repair, tree drawing, birth-order layout, line colouring, search, Roots menu, "Viewing as", Shona kinship engine, generated summaries, drawer, deep links, JSON/GEDCOM export, Admin edit mode and `family-data.js` export. Section 5 maps it. | Changing how the app behaves. |
| `family-data.js` (2,062 lines) | **The family itself**: `export const DEFAULT_PERSON_ID = 'g4_oupa'` and `export const familyData = [ … 409 people … ]`. It's the only file that changes in normal use. | Adding or correcting people, by hand or with Admin mode → Export. |
| `README.md` | Short user guide: using the tree, editing data, validating, deploying, PINs. | Features change. |
| `validate.mjs` | Data checker: `node validate.mjs` (or `node validate.mjs path/to/file.js` to check an exported file before replacing). Exits with an error on mistakes. It checks: valid fields; duplicate IDs; one-sided links; unknown IDs; more than 2 parents; that Mary is married to Godfrey and is Aswel's daughter; that Godfrey is Clever's son; that Cephas is *not* Aswel's son; that each bridge person appears exactly once (Mary, Godfrey, their four children, Jane, Sekuru Chimvuri, Gogo Kutsenga, Aswel, Cephas); that Jane is Sekuru Chimvuri & Gogo Kutsenga's 3rd child; that Loveness has no children with Philemon; that no Chimbani is recorded as a Chimvuri descendant; and that everyone is reachable from Oupa. | You add a new rule worth enforcing. |
| `.gitignore` | Keeps source documents, zips and `.DS_Store` out of git, and so off the public site. | Rarely. |
| `APP_MEMORY.md` | This guide. | Architecture changes. |

### Raw genealogy source documents (local only, never committed)

| File | What it holds |
|---|---|
| `Comprehensive 4-Generation Extended Family Tree Template V7.docx` | An **empty template** with no names in it. The paternal data came from your written briefs. |
| `Chimvuri _Comprehensive 4-Generation Extended Family Tree Template V8.docx` | The **Chimvuri lineage** (added 16 Dec 2026): Sekuru Chimvuri (Chimupepe) & Gogo Kutsenga's 12 children, his siblings Machipisa and Zhirimita and their families, and the next two generations. Note the **space before the underscore** in the filename. |
| `Dyoko (Aswel) Family  Tree.csv` | Export of the maternal chart: names plus sticky notes. Note the **two spaces** before "Tree" in the filename. |
| `Dyoko (Aswel) Family  Tree (2).pdf` | The maternal chart as one wide image (4323×925). Used to read who is connected to whom. |

Everyone in these charts was entered once into `family-data.js`. If a document and the app disagree, the app's data is the version that was checked and corrected.

---

## 3. Data schema & graph rules (`family-data.js`)

### 3.1 One person

```js
{
  id: "g4_oupa",
  data: {"name": "Oupa Munashe Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": ""},
  rels: {"parents": ["g3_mary", "g3_godfrey"], "spouses": ["g4_paida"], "children": []}
}
```

| Field | Values | Notes |
|---|---|---|
| `id` | unique string | Appears in shared links (`?person=g4_oupa`), so **never rename an ID once links are out.** |
| `name` | text | `"… (Name Unknown)"` at the end marks a placeholder (dashed card, italic). |
| `nickname` | text or `""` | Searchable; shown in quotes. |
| `gender` | `"M"`, `"F"` or **`null`** | `null` = unspecified (grey card). The old `"U"` value is no longer valid. 79 people are `null` today, most of them Chimvuri grandchildren whose sex the source document doesn't give. |
| `deceased` | `true` / `false` | `true` adds ✝️ and desaturates the card. 24 people are marked deceased, including Jane Chimvuri. |
| `side` | `"paternal"`, `"maternal"`, `"both"` | Oupa's point of view. It's used in exports and for new children; the screen works out sides from whoever is "viewing as". Counts: 146 paternal, 195 maternal (all Chimvuri people are maternal), 68 both (includes Paida's and Stanley's families). |
| `generation` | whole number | 1 = Oupa's great-grandparents (Sekuru Vhorogonya Muchenga & Gogo aZhuwana; Sekuru Muzungu Dyoko & Gogo Stanya; Sekuru Chimvuri & Gogo Kutsenga, with Machipisa, Chinyenye, Zhirimita and Chavhungama). 0 = one generation above them (only the Chimvuri siblings' unnamed father). 4 = Oupa's generation. Range 0–6. |
| `branch` | text | Grouping label shown on cards and in search, e.g. `"Clever's Line"`, `"Aswel Malunga's Line"`, `"Godfrey & Mary Muchenga Family"`. |
| `location`, `notes` | text | Free text, searchable. **Notes are your own words**: the app never writes into them. |

The file ends with `export const familyData = [ … ];`. `DEFAULT_PERSON_ID` (`'g4_oupa'`) is who the tree opens on.

### 3.2 ID naming convention (the real one)

**Both lines use the same pattern: `g<generation>_<firstname>`**, plus a suffix when needed to keep it unique. There are *no* `m_…` or `dyoko_…` IDs. Which line someone belongs to comes from `side`, `branch` and their links, not their ID.

| Pattern | Examples |
|---|---|
| plain | `g1_vhorogonya`, `g1_muzungu`, `g1_chimvuri`, `g2_aswel`, `g2_jane`, `g3_godfrey`, `g3_mary`, `g4_oupa` |
| disambiguated by family or parent | `g2_diana_karavina` (Clever's wife) vs `g4_diana` (Oupa's sister); `g4_victor_patricia`; `g5_tinashe_regina`; `g4_noah_kadango`; `g4_dorothy` (Clever's Line) vs `g4_dorothy_mateaus` (Chimvuri) |
| spouse placeholders | `g3_obert_sp`, `g3_adam_sp2`, `g2_chinai_sp`, `g3_manyowa_sp`, `g3_raymond_arumando_sp`, `g3_kaitano_sp`, `g3_maria_sp`. Jane's first partner, **Kadango**, keeps his original ID `g2_jane_partner` |
| unknown children | `g3_serina_dau`, `g4_agnes_dau1`, `g4_agnes_dau2`, `g2_chimvuri_child8`, `g4_ekenia_child5` |
| generation 0 | `g0_chimvuri_father` (the only one) |
| added in Admin mode | `g<gen>_<firstname>` (generated), with `_2`, `_3`… if already taken |

IDs per generation: g0 1 · g1 11 · g2 52 · g3 110 · g4 159 · g5 66 · g6 10.

### 3.3 Rules you must never break

1. **Every link goes on both people.** A parent lists the child in `children` *and* the child lists the parent in `parents`. Spouses list each other. The app quietly repairs one-sided links when it loads and logs `"[family-tree] … one-way links repaired"` in the browser console, but fix them in the file. `validate.mjs` fails on them.

2. **Never duplicate the bridges.** There are two:
   - **Muchenga ↔ Dyoko:** **Mary Dyoko** (`g3_mary`, daughter of Aswel Malunga & Jane Chimvuri) and **Godfrey Muchenga** (`g3_godfrey`, son of Clever Muchenga & Diana Karavina) each exist **once**. So do their children **Diana** (`g4_diana`), **Obsolom** (`g4_obsolom`), **Oupa** (`g4_oupa`) and **Olinda** (`g4_olinda`), all with `side: "both"`.
   - **Dyoko ↔ Chimvuri:** **Jane Chimvuri** (`g2_jane`) exists **once**. She is the 3rd child of Sekuru Chimvuri & Gogo Kutsenga and the wife of Aswel Malunga (section 3.4).

   If a source lists someone under two charts (Mary under Dyoko *and* Muchenga, or Jane under Chimvuri *and* Dyoko), link to the existing ID and never create a second card. The validator checks each bridge name appears exactly once.

3. **Birth order = order inside each parent's `rels.children` array, eldest first.** The app uses this order to:
   - keep every row of brothers and sisters in place whoever is tapped,
   - label "Older Sister" / "Younger Brother",
   - choose Mukoma vs Munin'ina, Babamukuru vs Babamunini, Maiguru vs Mainini,
   - write "third child (second son)" in summaries.

   Both parents' lists should agree. Godfrey and Mary both list `["g4_diana", "g4_obsolom", "g4_oupa", "g4_olinda"]`. **Reordering an array changes everyone's titles**, so only reorder to fix a real birth order.

   **When the order isn't known**, add the parent's ID to `BIRTH_ORDER_UNKNOWN` at the top of `app.js` (line 27). Today that's only `g0_chimvuri_father`: nobody knows whether Sekuru Chimvuri, Machipisa, Zhirimita or the unknown sibling was born first. For those children the app shows both words ("Babamukuru / Babamunini"), no Older/Younger label, and "a son of…" instead of "the second child of…".

4. **Separate unions need their own partner and correct links.** The **first** entry in a person's `spouses` is their **main marriage**. A child is a *separate-union* child (dashed violet line, "Separate union" badge) when either:
   - its two parents aren't each other's first-listed spouse, or
   - it has one recorded parent who is married to someone else.

   Current cases:

   | Person | Main union (first in `spouses`) | Separate union |
   |---|---|---|
   | **Jane Chimvuri** `g2_jane` | Aswel Malunga `g2_aswel` → Eric, Mary, Paradzai, Lucia, Wilson, Jonathan, Eunice | **Kadango** `g2_jane_partner` → **Cephas Kadango** `g3_cephas` (parents `["g2_jane","g2_jane_partner"]`, *not* Aswel) |
   | **Clever Muchenga** `g2_clever` | Diana Karavina → Lady, Godfrey, Betty, Patias, Patricia, Obert | Serina Mbadzo `g2_serina` → Clifford, Semwa, Daughter (Name Unknown) |
   | **Wilson Dyoko** `g3_wilson` | Thokozani Affik → Prudence, Patience | Josephine Yussuf → Tifanny Panashe |
   | **Eunice Dyoko** `g3_eunice` | Adam Paulinho Enveli Simeone (Simon) → Tanaka, Tariro | Bekezela Ngeke → Tadiwanyasha |
   | **Adam (Simon)** `g3_adam` | Eunice → Tanaka, Tariro | Edaline; Spouse (Name Unknown) `g3_adam_sp2` |
   | **Loveness Chimvuri** `g2_loveness` | John Mudzingwa `g2_john_mudzingwa` → all 7 children (Jesse, Lina, Stembi, Dumisani, Prisca, Sbongile, Zandile) | Philemon Mudzingwa `g2_philemon_mudzingwa`, John's brother, married her after John died (kugara nhaka). **No children together**: his own children (including a son named John) are in his notes only. |
   | **Chinyenye** `g1_chinyenye` | Machipisa Chimvuri → Naison, Mai Dadi, Farai, Dudzai, Pera, Kudakwashe | **Causemore Trouble** `g2_causemore`, listed as Machipisa's stepson, is linked to Chinyenye only, so he draws dashed. |

   Single recorded parent who married someone else: Noreen (Cephas), Kiara (Edith), Tapiwa (Stanley), Marshall and Munashe (Tambudzai Zvai), Delight (Chipo Edison Matara), Vanessa (Obsolom), Deria and Luka (Maneya), Causemore (Chinyenye). **Aswel's `children` must list only his seven children with Jane. Jane's must list Cephas first, then those seven.** The validator fails if Cephas is linked to Aswel. To record a new child from another relationship, add that partner as a spouse **after** the main one (section 6a).

   **Both partners' children are drawn under a couple** (added 17 Dec 2026 at the family's request). family-chart on its own only draws a person's *own* children, so tapping Diana Muchenga used to hide Tapiwa, Stanley's son from before their marriage. `showPartnersChildren(id)` (run by `selectPerson` before each redraw) adds each partner's other children to the focused person's children, and to every descendant's below them, **in the chart's copy of the data only**; `family-data.js` and exports are unchanged. They draw with the dashed violet line, and their own families follow below. A child who is already drawn as somebody's real descendant is skipped, so no card appears twice. Examples: Diana → Tapiwa, Lorraine, Adele, Ayla; Rachel Matiye → Delight; Shepherd → Marshall, Munashe; Elizabeth Njanje → Tinashe Dzangare; Diana Karavina ↔ Serina Mbadzo's children with Clever.

5. **At most two parents per person.** Step-relationships come from marriages; never list a step-parent in `parents`.

6. **Keep the file's format.** Three lines per person (`id:` / `data:` / `rels:`), so that Admin-mode exports produce small, readable git changes. An export of unchanged data is byte-for-byte identical to the file. Gender must be `null`, not `"U"` or `""`.

7. **Chimvuri and Chimbani are different families.** Paida Chimbani Moyo (Oupa's wife) and Varaidzo Kagora's mother's Chimbani family are **not** related to the Chimvuri line. Paida marrying Oupa is fine. The validator fails if anyone named Chimbani is recorded as a Chimvuri descendant. Paida's own family is recorded as cards in the branch `Chimbani Moyo Family`: her parents `g3_weddington` (Weddington Chimbani Moyo, son of Sekuru Chimbani) and `g3_vimbai` (Vimbai Chigwida), and her sisters `g4_makanaka` and `g4_chiedza`. The link to Varaidzo lives only in notes (no cards or lines). Sekuru Chimbani is Paida's paternal grandfather (her father's father). Varaidzo's mother was born a Chimbani and is either Sekuru Chimbani's sister or his cousin; the family hasn't confirmed which.

### 3.4 The Chimvuri lineage (added 16 Dec 2026)

Source: `Chimvuri _Comprehensive 4-Generation Extended Family Tree Template V8.docx`. 108 people were added; all are `side: "maternal"`.

**The bridge.** The existing `g2_jane` record was *updated, not copied*: `deceased: true`, `parents: ["g1_chimvuri", "g1_kutsenga"]`, and she is 3rd in their `children`. Her `spouses` (`g2_aswel` first, `g2_jane_partner` second) and her 8 children are unchanged, so Cephas, Eric, Mary, Paradzai, Lucia, Wilson, Jonathan, Eunice and all their descendants exist once.

```
g0_chimvuri_father  Father (Name Unknown)  ── birth order of his children unknown
├─ g1_chimvuri  Sekuru Chimvuri "Chimupepe" ✝ ═ g1_kutsenga Gogo Kutsenga ✝ (sister of Chinyenye)
│    1 g2_amai_mai_dori  Amai va Mai Dori ✝ ═ g2_amai_mai_dori_sp      branch "Amai va Mai Dori's Line"
│        g3_steven_john "Ntsomba" ✝ (4 children)   g3_ekenia "Mai Dori" ═ g3_mateaus (6 children)
│    2 g2_chinai  Chinai Chimvuri "Sekuru Chinai" ✝ ═ g2_chinai_sp      branch "Chinai's Line"
│        g3_manyowa, g3_irene_chimvuri, g3_samuel_chimvuri, g3_matita, g3_grace_chimvuri, g3_chinai_child6
│    3 g2_jane  Jane Chimvuri ✝  ═══ BRIDGE to g2_aswel (Dyoko) ═══
│    4 g2_barbra  Barbra Chimvuri "Gogo Nyakuro" ✝ ═ g2_kasinamunda ✝   branch "Barbra's Line (Kasinamunda)"
│        8 children g3_samson_kasinamunda … g3_rose_kasinamunda; grandchildren Zuze, Chateta, Bote, Chingodza
│    5 g2_selina "Gogo Mai Raphael" ✝ (Guruve)   6 g2_elson "Sekuru Elson"
│    7 g2_loveness "Gogo Mudzingwa" ✝ ═ g2_john_mudzingwa ✝ (7 children) ; ═ g2_philemon_mudzingwa (none)
│    8 g2_chimvuri_child8   9 g2_chimvuri_child9   10 g2_bob "Sekuru Bob 10"   11, 12 g2_chimvuri_child11/12
├─ g1_machipisa  Machipisa Chimvuri ✝ ═ g1_chinyenye Chinyenye ✝         branch "Machipisa's Line"
│    g2_naison, g2_mai_dadi, g2_farai "Gogo Chindove" ═ g2_samuel_chindove ✝ (7 Chindove children),
│    g2_dudzai, g2_pera, g2_kudakwashe ; g2_causemore (Chinyenye's son, stepson to Machipisa)
├─ g1_zhirimita  Zhirimita Chimvuri ✝ ═ g1_chavhungama Chavhungama      branch "Zhirimita's Line"
│    g2_dr_chavhungama, g2_zhirimita_child2 (teacher in Glenview), g2_mai_stella, g2_sekuru_tom,
│    g2_zhirimita_son5 "Sekuru vekuChinhoyi"
└─ g1_chimvuri_sibling  Sibling (Name Unknown)
```

Notes on choices made during the merge (correct them if the family knows better):
- **`g0_chimvuri_father` is a placeholder.** It's needed because brothers and sisters can only be linked through a shared parent. Without it, Machipisa's and Zhirimita's families would be cut off from the tree.
- **Brothers' order is unknown**, so the founders are listed Chimvuri, Machipisa, Zhirimita, unknown, and the app treats that order as unknown (`BIRTH_ORDER_UNKNOWN`).
- **Gogo Kutsenga and Chinyenye** are sisters only in their notes; their parents aren't recorded. Chavhungama's sister Gogo Ferenenga is in his notes only.
- **Loveness is 7th**, following the document's main list. One table in the document calls her "Fifth born".
- **Samuel Chimvuri's children** list ends with an empty "3." in the document; only his two named children were added.
- **Unspecified gender (grey):** people the document gives no ♂/♀ for, unless a title settles it (Mai → female, Sekuru → male). Fix them in Admin mode.
- **In neutral view, Chimvuri is a "minor" founding line** (`minor: true` in `FOUNDERS`). People who are only Chimvuri get the lime **Chimvuri Line** tag. Jane's children with Aswel keep **Dyoko Line**, their father's line, rather than "Dyoko & Chimvuri". Jane herself shows Chimvuri Line.

### 3.5 The Matara / Ngwadzai lineage (added 17 Dec 2026)

Stanley's family, bridged through **one** existing node: **Stanley Pasipanodya Ngwadzai** `g4_stanley` (renamed from "Stanley P. Ngwadzai"), married to **Diana Muchenga** `g4_diana` (Oupa's sister). Neither was duplicated, nor were any of Stanley's four children. Branch text for the new people: `Matara / Ngwadzai Family`; `side: "both"`, like Paida's family. Stanley keeps the Ngwadzai surname although his father is a Matara.

```
g2_teekeshe Sekuru Teekeshe ═ g2_amaphosa Gogo Amaphosa
  └─ g3_janet_duma Janet Duma ═ g3_charles_matara Charles Tonderai Matara ✝ (founder, FOUNDERS key 'matara', minor)
       1. g4_shepherd_matara Shepherd Itai Matara ═ g4_tambudzai_zvai Tambudzai Zvai
            prior union, Tambudzai only: g5_marshall_zvai Marshall (═ g5_marshall_zvai_sp → g6_marshall_zvai_child), g5_munashe_zvai Munashe
            with Shepherd: g5_nicla_matara, g5_hazel_matara, g5_denis_matara ("Dennis" in notes); each ═ <id>_sp → g6_<name>_child
       2. g4_stanley Stanley Pasipanodya Ngwadzai ═ g4_diana Diana Muchenga  (4 children in all)
            prior union, Stanley only: g5_tapiwa Tapiwa Dean Ngwadzai ═ g5_tapiwa_sp Lorraine Muchairi
                 → g6_tapiwa_girl1 Adele Ngwadzai, g6_tapiwa_girl2 Ayla Ngwadzai
            with Diana: g5_ruvimbo, g5_charles, g5_roelin
       3. g4_chipo_matara Chipo Edison Matara (twin of Tendai) ═ g4_rachel_matiye Rachel Matiye
            prior union, Chipo only: g5_delight_matara Delight Matara (═ _sp → g6_delight_matara_child)
            with Rachel: g5_alouis_matara (═ _sp → g6_alouis_matara_child), g5_paidamoyo_matara, g5_wendy_matara
       4. g4_tendai_matara Tendai Matara (twin of Chipo) ═ g4_tendai_matara_sp
            g5_tendai_matara_jnr Tendai Matara (Jnr) (═ _sp → g6_tendai_matara_jnr_child), g5_hazvinei_matara, g5_simbarashe_matara,
            g5_olinda_matara, g5_tendai_matara_child5, g5_tendai_matara_child6
       5. g4_viola_matara Viola Matara ═ g4_viola_matara_sp → g5_viola_matara_child1, g5_viola_matara_child2
       6. g4_allen_matara Allen Matara ═ g4_mazwi_gochera Mazwi Gochera → g5_nyasha_matara, g5_shona_matara, g5_mudiwa_matara Mudiwa Flynn Matara
```

Notes on choices made during the merge (correct them if the family knows better):
- **Mudiwa Flynn Matara** is one person. The source listed "Mudiwa" and "Flynn" as two children; the family corrected this on 17 Dec 2026 and `g5_flynn_matara` was removed. Allen and Mazwi have three children.
- **The twins** (Chipo Edison and Tendai) are linked only by their notes ("Twin with …") and by sitting 3rd and 4th in Charles and Janet's `children`. The app has no twin field.
- **Tapiwa's daughters:** the Dyoko chart listed three unnamed girls, but the family confirmed Tapiwa and Lorraine have **only two**: Adele Ngwadzai and Ayla Ngwadzai. The first two placeholders were renamed; the third (`g6_tapiwa_girl3`) was deleted on 17 Dec 2026. Don't re-add it from the chart.
- **Prior unions** (Marshall, Munashe, Tapiwa, Delight) link to one parent only, so they draw with the dashed violet line and get the **Separate union** / **Half-sibling** badges. `validate.mjs` checks this, plus Stanley's parents, his 2nd place and his 4 children.
- **Summaries** name such children separately: "married to Diana Muchenga (three children), and father of Tapiwa Dean Ngwadzai from another relationship".
- **Roots:** Matara, Ngwadzai, Duma, Zvai, Matiye, Gochera and Muchairi all appear in the **Family names A–Z** dropdown automatically; there is no hand-made Roots entry. Matara points at Charles Tonderai Matara, Ngwadzai at Stanley.
- **Colour:** the Matara line is yellow `--line-matara` in neutral view.

---

## 4. Configuration & security reference

### 4.1 Settings at the top of `app.js`

| Setting | Where | Default | Meaning |
|---|---|---|---|
| `FAMILY_PIN` | `app.js` **line 5** (search `const FAMILY_PIN`) | `'1980'` | PIN to open the tree. |
| `ADMIN_PIN` | `app.js` **line 6** (search `const ADMIN_PIN`) | `'9999'` | PIN to unlock Admin edit mode. **Change it before sharing**: 9999 is easy to guess. |
| `KEYS` | lines 7–12 | | Browser storage keys (below). |
| `LAYOUT` | line 13 | detailed 200×150, compact 140×108 | Card spacing in pixels. Marriage-ring placement uses half the x-spacing. |
| `TRANSITION_MS` | line 14 | `650` | Animation length. |
| `TREE_DEPTH` | line 15 | `6` | Generations shown above and below the focused person. |
| `FOUNDERS` | lines 20–28 | Muchenga = Vhorogonya + aZhuwana; Dyoko = Muzungu + Stanya; Chimvuri = `g0_chimvuri_father` + Sekuru Chimvuri + Gogo Kutsenga (`minor: true`); Chimbani Moyo = Weddington + Vimbai (`minor: true`, indigo `--line-chimbani`, so Oupa and Paida's children stay Muchenga-tagged); Matara = Charles Tonderai Matara + Janet Duma (`minor: true`, yellow `--line-matara`, so Stanley and Diana's children stay Muchenga-tagged) | Drives the neutral "Muchenga / Dyoko / Chimvuri Line" tags. A `minor` line gives way when someone also descends from another founder. |
| `BIRTH_ORDER_UNKNOWN` | line 27 | `g0_chimvuri_father` | Parents whose children's birth order isn't known (rule 3.3.3). |
| `INNER_SURNAMES`, `NAME_TITLES`, `NOT_SURNAMES` | lines 30–39 | `{'Chimbani'}`; titles Sekuru/Gogo/Mbuya/Mai/Amai/Baba/Tete; `{'James'}` | Tune the 🌳 **Roots** menu, which lists **every family name in the tree, A–Z** (the family asked for this so no family is left out; there is no hand-made list of lines any more). `buildSurnameRoots` works the names out: a name's last word is its surname; a word in `INNER_SURNAMES` also counts inside a name ("Weddington Chimbani Moyo" is in Chimbani and Moyo); a title plus one name ("Gogo aZhuwana", "Mai Stella") gives no surname unless that word is a surname elsewhere ("Sekuru Chimvuri"); a married-in man recorded by one name ("Njanje", "Mateaus") is a surname unless listed in `NOT_SURNAMES`. Each name jumps to its eldest member (earliest generation among those whose parents don't share the name, then most descendants); children named after a father's first name ("Clifton Kaitano") start at that father. Labels show only the surname, never a person's name. |

Neither PIN appears in `index.html`. **To change a PIN:** edit the quoted value on line 5 or 6, save, commit, push.

> **Security reality:** both PINs are *privacy gates, not security*. Anyone who opens the page source can read them and the whole family file. They stop casual viewing of forwarded links, nothing more. Don't put anything in the tree you wouldn't want a determined stranger to see.

### 4.2 Browser storage

| Key | Storage | Holds |
|---|---|---|
| `familyTreeUnlocked` | sessionStorage | `'1'` once the family PIN is entered; cleared when the tab closes. |
| `familyTreeAdmin` | sessionStorage | `'1'` while Admin mode is unlocked; cleared when the tab closes or on **Lock admin mode**. |
| `familyTreeViewer` | localStorage | The "Viewing as" person ID, or `'neutral'`. Remembered on that device. |
| `familyTreeEdits.v1` | localStorage | `{ "people": { "<id>": <whole person record>, … } }`: Admin edits not yet published. |

### 4.3 How Admin-mode overrides work

- **Load** (`loadData`, line 117):
  1. Read `familyData`.
  2. Drop any stored edit that's now identical to the published record (it's already live).
  3. Lay the remaining edited records over the published ones.
  4. Run `syncGraph` (line 83) to make every link two-way and strip unknown IDs.
- **Save** (`onEditSubmit`, line 1522): Edit, Add spouse and Add child each store *every record they touch* in full. For example, adding a child saves the child *and* both parents. Then `applyDataChange` (line 1560) re-syncs, redraws, and rebuilds search, titles and menus.
- **Edits stay on that one device and browser.** Nobody else sees them until the file is exported and pushed.
- **Discard edits on this device** (admin menu, **tap twice**) wipes `familyTreeEdits.v1`.

### 4.4 Publishing Admin edits: the exact workflow

1. On the device where you edited: tap 🔓 → **Export updated family-data.js**. The browser downloads `family-data.js`, built by `exportDataFile` at line 1609 using `DATA_FILE_HEADER` at line 1595.
2. Check the downloaded file before using it:
   ```bash
   node validate.mjs ~/Downloads/family-data.js
   ```
3. Replace the project's `family-data.js` with it. Look at the change: `git diff family-data.js` should show only the people you edited.
4. Run `node validate.mjs` once more, then commit and push (section 1).
5. After Vercel redeploys, the editing device's stored edits now match the published file and are dropped automatically next time it loads.

---

## 5. Key features & logic reference (`app.js` map)

| Feature | How it works | Code |
|---|---|---|
| **PIN gate** | Shows `#pin-gate` until `FAMILY_PIN` is typed; remembered for the browser tab. | `initGate` (556) |
| **Data repair** | `cleanRecord` normalises each record (gender → `M`/`F`/`null`). `syncGraph` makes links two-way, removes broken IDs, and logs a summary such as `[family-tree] 409 people · … parent–child links and … marriages verified`. | 70, 83 |
| **Tree drawing** | `f3.createChart` with depth 6, siblings of the focused person shown, cards as HTML from `renderCard`. The chart always gets a **copy** of the data (`chartData()`), because family-chart rewrites what it's given. Tapping a card calls `selectPerson`. | `initChart` (631), `renderCard` (733), `selectPerson` (780) |
| **Birth order layout** | `setSortChildrenFunction(birthCompare)` orders children under each parent. `orderSiblingRow` (a before-redraw hook) re-slots the focused person's whole row, half-siblings included, using `birthRow`. Without these, family-chart moves whoever is tapped to the front. | `birthCompare` (180), `birthRow` (656), `orderSiblingRow` (672) |
| **Line colours** | After each redraw `decorateLinks` classes every connector: **gold** `link-union` (with a pair-of-rings marker placed in the gap beside each spouse), **sky-blue** `link-child`, **dashed violet** `link-separate` (decided by `isSeparateUnion`). **Same person drawn twice:** someone with partners in two places (e.g. Dzangare, married to Elizabeth Njanje and father of Regina Njanje's child Tinashe) appears beside each partner. `renderCard` adds a small grey note, "⇄ Also with …", to each copy (family-chart marks copies with `d.duplicate`). By the family's choice, there is deliberately no connecting line. | `decorateLinks` (694), `isSeparateUnion` (193) |
| **Centring** | `centerOnMain` centres the focused card in the part of the screen the drawer doesn't cover, keeping the zoom level. | 757 |
| **Deep links `?person=<id>`** | `selectPerson` writes `?person=` into the address bar (Back/Forward work). Opening such a link starts on that person with the drawer open. **Copy direct link** gives a clean link; a tick box adds `&me=` when you're viewing as someone. | `personUrl` (1246) |
| **"Viewing as" / `?me=<id>`** | Asked after the PIN unless a choice is saved or the link has `?me=`. Stored in `familyTreeViewer`. **Browse neutrally** sets `'neutral'`. Changing it rerenders cards, the drawer, the Roots menu and the legend. | `openApp` (591), `setViewer` (940), picker (957–997) |
| **Paternal/Maternal muting** | `computeSides`: Paternal = blood relatives through the viewer's father (his ancestors and all their descendants) plus people married into that family; Maternal = the same through the mother. Overlap = "Both sides". A parent with **no recorded ancestors gives no label**, so the app hides rather than guesses. Full siblings are labelled only when both sides are traceable. In neutral mode the cards show founding-line tags from `neutralLine` instead (Muchenga orange, Dyoko cyan, Chimvuri lime). | `computeSides` (254), `getPerspectiveSide` (291), `neutralLine` (233) |
| **Shona kinship (ukama)** | `relationship(viewer, target)` returns `{ en, sn }`, e.g. `Uncle · Sekuru`. Details below. | 304–553 |
| **Generated summaries** | `personSummary` writes the drawer's opening paragraph from the graph: birth order ("second child (firstborn son)"), parents (father first), full siblings, half-siblings, spouses, number of children. With more than one marriage it says which children belong to which ("married to John Mudzingwa (seven children) and Philemon Mudzingwa"). `summaryLead` adds "Your older sister (Hanzvadzi) ·" when viewing as someone. It's computed every time and **never saved**: your `notes` show separately underneath and exports contain only them. | `personSummary` (1052), `summaryLead` (1105) |
| **Search** | Accent-insensitive, across name, nickname, location, branch and notes; ranked by name match first. | `runSearch` (843) |
| **Roots menu** | 🌳 button: My Branch, Paternal/Maternal Roots (`rootVia` climbs the male line), then **Family names A–Z** as one `<select id="surname-select">` dropdown ("Choose a family name (56)" on 17 Dec 2026; the family found the full grid too long). Its `change` handler in `initRoots` closes the menu, jumps, and resets the dropdown. | `renderPresets`, `initRoots`, `buildSurnameRoots`, `rootVia` |
| **Legend** | Bottom-left pill. The side-stripe key changes between viewer mode and neutral mode (Muchenga / Dyoko / Chimvuri / Chimbani Moyo / Matara Line). | `initLegend` (819) |
| **Exports** | **JSON** = full backup of everyone (`exportJson`, 1337). **GEDCOM 5.5.1 `.ged`** (`exportGedcom`, 1343) imports into Family Echo, Gramps, Ancestry and MyHeritage; it uses gender `U` for `null` and includes notes, location, line and branch. **family-data.js** (Admin) as in 4.4. | 1337–1414, 1609 |

### Shona kinship calculator: how titles are chosen

- **Blood relatives.** Find the closest common ancestor, preferring a man, so that chains follow the male line. Count generations up from the viewer (`a`) and from the target (`b`), then:

  | Who | Title |
  |---|---|
  | Father / mother | **Baba / Mai** |
  | Grandparents and above, great-uncles, great-aunts | **Sekuru** (M) / **Mbuya / Gogo** (F) |
  | Children | **Mwanakomana / Mwanasikana** |
  | Grandchildren | **Muzukuru** |
  | Brother or sister, same sex | **Mukoma** (older) / **Munin'ina** (younger) |
  | Brother or sister, opposite sex | **Hanzvadzi** |
  | Father's brother | **Babamukuru** (older than father) / **Babamunini** (younger) |
  | Father's sister | **Tete** |
  | Mother's brother | **Sekuru** |
  | Mother's sister | **Maiguru** (older than mother) / **Mainini** (younger) |
  | Parallel cousins (children of father's brother or mother's sister) | Brother/sister titles; seniority follows the parents' birth order |
  | Mother's brother's children | **Sekuru** (M) / **Mainini** (F) |
  | Father's sister's children | **"Tete's Son/Daughter · Muzukuru"** |
  | Same-sex sibling's child | **Mwana** |
  | Opposite-sex sibling's child | **Muzukuru** |

  English labels avoid "once removed": "Father's Cousin", "Cousin's Daughter", "Grandparent's Cousin". Upward through Jane, Oupa sees Sekuru Chimvuri as "Great-Grandfather · Sekuru", Barbra as "Great-Aunt · Mbuya / Gogo", Machipisa as "Great-Great-Uncle · Sekuru", Naison as "Grandparent's Cousin · Sekuru", Steven John as "Mother's Cousin" and Florence Zuze as "2nd Cousin".
- **Married-in relatives:**

  | Who | Title |
  |---|---|
  | Spouse | **Murume / Mukadzi** |
  | Son's or brother's wife | **Muroora** |
  | Daughter's or sister's husband | **Mukwasha** |
  | Father's brother's wife | **Maiguru / Mainini** |
  | Tete's husband | **Mukwasha** |
  | Mother's brother's wife | **Mbuya** |
  | Mother's sister's husband | **Babamukuru / Babamunini** |

- **A man's in-laws:**

  | Who | Title |
  |---|---|
  | Wife's father | **Tezvara** |
  | Wife's mother | **Ambuya** |
  | Wife's brother | **Tsano** |
  | Wife's sister | **Maiguru / Mainini** (older or younger than his wife) |

- **A woman's in-laws:**

  | Who | Title |
  |---|---|
  | Husband's father | **Tezvara** |
  | Husband's mother | **Vamwene** |
  | Husband's brother | **Babamukuru / Babamunini** |
  | Husband's sister | **Tete** |

- **Deliberately left in English only:** distant cousins outside the male line, anyone whose gender is unknown when the title depends on gender, and "Connected via …" links. Wrong titles are worse than none.
- **Elder/younger** comes from birth order (rule 3.3.3). When it's unknown, both words show ("Mukoma / Munin'ina").
- **To test titles without a browser:** copy `app.js`, remove the `import` line and the final `initGate();`, prepend `family-data.js` (with `export` removed), then call `relationship('g4_oupa', '<id>')` in Node.

---

## 6. Troubleshooting & editing cookbook

### (a) Add a new baby or spouse

**With Admin mode (easiest, no code):**
1. Open the tree → 🔒 (bottom of the right-hand buttons) → admin PIN.
2. Tap the parent → **+ Add child**. Fill the name (or keep `Child (Name Unknown)`), pick **Male / Female / Unspecified**, choose the **other parent** from the parent's spouses, add location/notes → **Save**. The baby goes **last** in the children list, as the youngest.
3. For a spouse: tap the person → **+ Add spouse**. If this is a *second* partner, they're added after the first, so their children will show as a separate union.
4. Publish with section 4.4.

**By hand in `family-data.js`:**
1. Copy an existing person block and give it a new unique `id` (`g5_tendai`).
2. Set `generation` to the parent's generation + 1, and set `side` and `branch` to match the parent. Use `side: "both"` for a child of a Muchenga–Dyoko couple.
3. Child: `parents: ["<father id>", "<mother id>"]`. Then add the child's ID to **the end** of *each* parent's `children` (or in the right birth position).
4. Spouse: add each person's ID to the other's `spouses`. The main marriage goes first.
5. Run `node validate.mjs`, preview locally, commit, push.

### (b) Update a "Name Unknown" placeholder

Placeholders are real records with names like `Spouse (Name Unknown)`, `Daughter (Name Unknown)`, `Child 8 (Name Unknown)`. There are 73 today. A number in the name (`Child 8`) is dropped in summaries ("a child whose name isn't recorded").
- **Admin mode:** tap the dashed card → **Edit person** → type the real name, set gender → Save → export and publish.
- **By hand:** change only `data.name` (and `gender`, `notes`). **Keep the `id`**: links and other people's `rels` point at it. Once the name no longer ends in `(Name Unknown)`, it stops being drawn as a placeholder.

### (c) Change a card's gender colour

- **Admin mode:** Edit person → **Male (blue) / Female (pink) / Unspecified (grey)** → Save. The card recolours straight away, and gendered titles update too (e.g. "Aunt / Uncle" → "Aunt · Tete").
- **By hand:** set `"gender": "M"`, `"F"` or `null` (no quotes around `null`).
- **Change the colours themselves:** `--male` / `--male-bg`, `--female` / `--female-bg`, `--unknown` / `--unknown-bg` in `:root` at the top of `styles.css`.

### (d) Add a new branch

1. Add the head of the branch and their spouse (as in a). Link the head to their parents so the branch hangs off the existing tree. Everyone must be reachable from Oupa, or the validator complains.
2. Give everyone in it the same `branch` text, e.g. `"Tendai's Line"`, and the right `side`.
3. Add children in birth order.
4. 🌳 Roots needs nothing: any new surname appears in **Family names A–Z** by itself. If a name is wrongly listed or missed, adjust `NOT_SURNAMES` or `INNER_SURNAMES` in `app.js`.
5. If it's a whole new founding family (a new generation-1 couple), add them to `FOUNDERS` (line 20) so the neutral "X Line" tag appears. Give it a colour: `--line-<key>` in `styles.css`, plus `.fc-card.l-<key>`, `.badge.b-line-<key>` and a legend swatch, as was done for Chimvuri. Mark it `minor: true` if it joins through a woman who married into another line.
6. Run `node validate.mjs`, preview, commit, push.

### Quick troubleshooting

| Symptom | Likely cause → fix |
|---|---|
| Blank page / "The tree couldn't load" | The CDN (jsDelivr) is unreachable or `family-data.js` has a syntax error. Open the browser console. A missing comma or quote in `family-data.js` stops everything: run `node validate.mjs`. |
| Works online but not when opening `index.html` directly | Browsers block ES modules from `file://`. Use `python3 -m http.server 8000`. |
| Siblings in the wrong order / wrong "older/younger" | The parent's `rels.children` isn't eldest-first, or the two parents' lists disagree. Fix the order in both. |
| A child shows a solid line but should be dashed (or the reverse) | Check that the child's `parents` names the right partner, and that the main partner is **first** in each parent's `spouses`. |
| A relative shows no Paternal/Maternal label | That parent's own parents aren't recorded, so the side can't be traced. Add them, or accept it. |
| The same person appears twice in the tree | Expected when they have partners in two different families who are shown at once. The small "⇄ Also with …" note on each card shows it's one person. Don't add a second record. |
| A Shona title looks wrong | Check gender and birth order first, since most titles depend on them. The rules are in section 5. Adjust `kinTerms` / `spouseOfRelative` / `relativeOfSpouse` in `app.js`. |
| Admin edits vanished | They live in one browser on one device. A different phone or browser, or cleared site data, won't have them. Always export before switching devices. |
| Exported file changed lots of lines | It shouldn't; unchanged data exports byte-for-byte identical. Check you didn't hand-reformat `family-data.js`. |
| Duplicate Mary / Godfrey / Oupa / Jane appears | Someone added a second record instead of linking to `g3_mary` / `g3_godfrey` / `g2_jane`. Delete the duplicate and point its links at the original. The validator flags this. |
| Console shows `one-way links repaired` | A link is listed on one person only. The app copes, but fix the file (rule 3.3.1). |

---

## 7. Instructions for AI assistants editing this app

1. **Read before writing.** Run `node validate.mjs` before and after any data change. Run `node --check app.js` after any code change.
2. **Never** rename IDs, duplicate bridge people (Mary, Godfrey, their children, Jane), reorder `children` arrays without a reason, put a step-parent in `parents`, link Chimbani people into the Chimvuri line, or use `"U"` for gender.
3. **Never** commit the `.csv`, `.pdf`, `.docx` or `.zip` files. Vercel would publish them.
4. family-chart is pinned at **0.9.0**. The app relies on its `setSortChildrenFunction`, `setBeforeUpdate` and `setAfterUpdate` hooks, on the link data shape (`d.spouse`, `d.is_ancestry`, `d.source`, `d.target`, `d.d`), and on tree-node flags (`sibling`, `added`, `data.main`). Re-test the tree, lines and birth order if you upgrade it.
5. Keep the three-line-per-person format in `family-data.js`. `exportDataFile` must keep producing an identical file for unchanged data. If you edit the header comment in `family-data.js`, mirror it in `DATA_FILE_HEADER`.
6. Test on a phone-sized screen (375px wide) as well as desktop. Most of the family will open it from WhatsApp.
