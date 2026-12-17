# Mhuri Yedu · Our Family Tree

A mobile-first family tree for the family WhatsApp group. Plain HTML, CSS and JavaScript: there is no build step. The tree is drawn with [family-chart](https://github.com/donatso/family-chart), loaded from a CDN.

| File | What it is |
|---|---|
| `index.html` | The page: PIN screen, header (Viewing as, search, Roots), tree, legend, person drawer |
| `styles.css` | Dark mobile styling |
| `app.js` | Tree, search, deep links, drawer, "Viewing as", admin editing, export. Both PINs are set at the top |
| `family-data.js` | **Everyone in the family** (409 people, generations 0–6). Edit it directly or through Admin mode |
| `validate.mjs` | Checks `family-data.js` for mistakes |

## Updating the family

There are two ways to update the family: in the app with **Admin mode** (no coding), or by editing `family-data.js` by hand.

### In the app: Admin mode

1. Tap the 🔒 button (bottom of the floating buttons) and enter the admin PIN (default `9999`).
2. Open anyone. The drawer now has **Edit person**, **+ Add spouse** and **+ Add child**. You can change names, nicknames, gender (**Male**, **Female** or **Unspecified**), deceased, location, branch and notes. The card colour updates as soon as you save. When adding a child, pick the other parent from the person's spouses.
3. Edits save immediately, but **only on that phone or computer** (in the browser's storage). Nobody else sees them yet.
4. To publish: open the admin menu (🔓) and choose **Export updated family-data.js**. Replace the project's `family-data.js` with the downloaded file, run `node validate.mjs`, and push to GitHub. Vercel redeploys and everyone sees the changes.
5. Once the published file contains your edits, the app drops the matching local copies by itself. **Discard edits on this device** (tap twice) throws away anything you haven't published.

Admin mode turns off when the tab closes, or with **Lock admin mode** in the admin menu.

### By hand

Each person in `family-data.js` looks like this:

```js
{
  id: "g4_oupa",
  data: {"name": "Oupa Munashe Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": ""},
  rels: {"parents": ["g3_mary", "g3_godfrey"], "spouses": ["g4_paida"], "children": []}
}
```

- **id**: a short unique code. The convention is `g<generation>_<firstname>`. It appears in shared links (`?person=g4_oupa`), so don't change it once links are out.
- **gender**: `"M"`, `"F"` or `null` (unspecified, shown grey). **deceased**: `true` adds a ✝️.
- **side**: `"paternal"` (Muchenga), `"maternal"` (Dyoko/Aswel and Chimvuri) or `"both"` (Godfrey and Mary's family). This is Oupa's point of view and goes into exports. The app itself works out each person's side from whoever is "viewing as" (see below), so you don't need to keep it perfect.
- **generation**: 1 = Oupa's great-grandparents (Sekuru Vhorogonya Muchenga, Sekuru Muzungu Dyoko, Sekuru Chimvuri), 4 = Oupa's generation. 0 is used once, for the unnamed father of Sekuru Chimvuri and his brother and sisters.
- **location / notes / nickname**: free text. All of it is searchable.

**List children eldest first.** The order of each parent's `children` is treated as birth order. The tree keeps every row of brothers and sisters in that order whoever is tapped. It also drives "older sister" / "younger brother", the elder/younger Shona titles (Mukoma vs Munin'ina, Babamukuru vs Babamunini, Maiguru vs Mainini), and "second child (firstborn son)" in the profile summary. A child added in Admin mode goes at the end, as the youngest. If nobody knows the order (as with Sekuru Chimvuri and his brother and sisters), add the parent's id to `BIRTH_ORDER_UNKNOWN` in `app.js`, and the app won't guess who is older.

**Children from a different relationship**: if a child's other parent isn't the person's main partner, add that partner as a spouse too (use `"First Partner (Name Unknown)"` if you don't know the name), listed *after* the main marriage. The tree treats the first spouse in `spouses` as the main marriage. Children of any other union, or of one recorded parent who is married to someone else, get a dashed violet line and a "Separate union" badge. Jane Chimvuri's first partner, the father of Cephas Kadango, is set up this way. A child from before a marriage (Tapiwa, Stanley Ngwadzai's son; Marshall and Munashe, Tambudzai Zvai's sons; Delight Matara) is linked to that one parent only, which gives the same dashed line. Either way, tapping the *other* partner (e.g. Diana Muchenga) still shows those children under the couple, so every half-brother and half-sister is visible from both sides. If both of someone's partners are on screen at once (Dzangare with Elizabeth Njanje and with Regina Njanje), the tree draws them beside each partner. A small "⇄ Also with …" note on each card shows it's one person.

**Every relationship goes on both people.** If you add a child, put the child's id in each parent's `children` *and* the parents' ids in the child's `parents`. Spouses list each other.

After editing, run (needs [Node.js](https://nodejs.org)):

```bash
node validate.mjs
```

It reports missing or one-sided links, unknown ids and duplicate names. The app also repairs one-sided links when it loads, but fix them in the file anyway.

To test locally, serve the folder (opening `index.html` straight from disk won't work, because browsers block modules from `file://`):

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploying to Vercel

1. Put this folder in a GitHub repository. Keep the repository **private**, since it holds family names and notes.
2. At [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Framework preset: **Other**. Leave the build command and output directory empty. Deploy.
4. Share the `*.vercel.app` link in the WhatsApp group, along with the PIN.

Every push to GitHub redeploys automatically. The included `.gitignore` keeps the source documents (`.csv`, `.pdf`, `.docx`) out of the repository. Anything that does go in the repository gets served publicly.

## The PINs

The family PIN is `1980` and the admin PIN is `9999`. To change them, edit `FAMILY_PIN` and `ADMIN_PIN` at the top of `app.js`. Once someone unlocks the tree, it stays open until they close the browser tab. **Change the admin PIN before sharing the link**, because the default is easy to guess.

Admin edits never reach other people on their own: they only go live when someone exports the file and pushes it. So a relative who guesses the admin PIN can only change their own copy.

The PINs only stop casual viewing of forwarded links. It is not real security: anyone who opens the page source can read the PIN and the family data. Don't put anything in the tree you wouldn't want a determined stranger to see.

## Using the tree

- **Viewing as**: after the PIN, the app asks who's looking. Pick yourself, and every card shows how that person is related to *you*, in plain English with the Shona kinship title: "Father · Baba", "Aunt · Tete", "Uncle · Sekuru", "Cousin · Mainini", "Tete's Son · Muzukuru", "Brother-in-law · Mukwasha", "Mother-in-law · Vamwene". Cards also show a **Paternal**/**Maternal** label when the app can trace which parent they come through. Labels are left off rather than guessed when a parent's family isn't recorded. The Shona titles follow the usual classificatory rules: your father's brothers are babamukuru/babamunini, your mother's sisters are maiguru/mainini and their children count as brothers and sisters, your mother's brother's line is sekuru, and your tete's children are vazukuru. Same-sex siblings are mukoma/munin'ina and opposite-sex siblings hanzvadzi. Birth order isn't recorded, so elder/younger pairs are shown together. Titles that depend on gender only appear once both genders are known, and distant cousins outside the male line get the English label only. Choose **Browse neutrally** for no "me": cards show each person's founding line instead ("Muchenga Line", "Dyoko Line", "Married into the Muchenga Line"). Change it any time with the button at the top left. The choice is remembered on that device.
- **`?me=`**: add `&me=<id>` to a link to open the tree already viewing as that person, e.g. `?person=g3_lady&me=g4_oupa`. When you're viewing as someone, the drawer has a tick box to include this in copied links. It's off by default, so shared links stay neutral.
- **Profile summary**: every drawer opens with a short generated biography: birth order, parents, brothers and sisters, spouse and children, led by how they're related to you ("Your older sister (Hanzvadzi) · Diana Muchenga is the firstborn daughter of…"). Your own notes from `family-data.js` appear underneath it. The summary is worked out on the fly and never saved, so exports contain only what you wrote.
- **Tap a person** to centre the tree on them and open their details. Tap names in the drawer to jump to parents, spouses, siblings or children.
- **Copy direct link** gives a URL that opens the tree on that person, ready to paste into WhatsApp.
- **Search** matches names, nicknames, places and notes (try "Zambia" or "Akim").
- **Roots** (the 🌳 button beside the search bar) has a **Choose a family name** dropdown listing every family name in the tree, A–Z (Affik, Akim, Alphas … Muchenga … Ngwadzai … Zuze). Picking a name jumps to that family's eldest recorded member. The list is worked out from people's names, so a new surname appears on its own when someone is added. When you're viewing as someone, it also shows "My Branch" and that person's Paternal/Maternal Roots at the top. The tree shows up to six generations above and below whoever is in focus.
- **Lines**: gold lines with a pair of rings join partners; solid blue lines lead to children of the main marriage; dashed violet lines lead to children of a separate union (half-siblings). Tap **Legend** (bottom left) for a key to the card colours (blue male, pink female, grey unspecified) and line styles.
- **Floating buttons** (right): zoom in/out, fit everything, switch between compact and detailed cards, and export. A blue dot on a card means that person has more relatives off-screen.
- **Export** downloads a JSON backup or a GEDCOM `.ged` file, which Family Echo, Gramps, Ancestry and MyHeritage can import.
