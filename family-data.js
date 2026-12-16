// Unified Muchenga (paternal) + Dyoko/Aswel (maternal) family dataset.
//
// Schema: { id, data: { name, nickname, gender, deceased, side, generation, branch, location, notes },
//           rels: { parents: [], spouses: [], children: [] } }
//   gender:     "M" | "F" | null (unspecified)
//   side:       "paternal" | "maternal" | "both"
//   generation: 1 = great-grandparents of Oupa Munashe Muchenga (Sekuru Muzungu Dyoko / Vhorogonya Muchenga)
//
// Every relationship must be listed on BOTH people (parent <-> child, spouse <-> spouse).
// After editing, run:  node validate.mjs
// See README.md for how to add a person.

export const DEFAULT_PERSON_ID = 'g4_oupa';

export const familyData = [
  {
    id: "g1_vhorogonya",
    data: {"name": "Vhorogonya Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 1, "branch": "Muchenga Roots", "location": "", "notes": "Patriarch of the Muchenga (paternal) lineage."},
    rels: {"parents": [], "spouses": ["g1_azhuwana"], "children": ["g2_clever", "g2_sabina", "g2_maneya", "g2_sakina", "g2_poda"]}
  },
  {
    id: "g1_azhuwana",
    data: {"name": "aZhuwana", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 1, "branch": "Muchenga Roots", "location": "", "notes": "Matriarch of the Muchenga (paternal) lineage, wife of Vhorogonya Muchenga."},
    rels: {"parents": [], "spouses": ["g1_vhorogonya"], "children": ["g2_clever", "g2_sabina", "g2_maneya", "g2_sakina", "g2_poda"]}
  },
  {
    id: "g2_clever",
    data: {"name": "Clever Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 2, "branch": "Clever's Line", "location": "", "notes": "Married Diana Karavina and Serina Mbadzo."},
    rels: {"parents": ["g1_vhorogonya", "g1_azhuwana"], "spouses": ["g2_diana_karavina", "g2_serina"], "children": ["g3_lady", "g3_godfrey", "g3_betty", "g3_patias", "g3_patricia", "g3_obert", "g3_clifford", "g3_semwa", "g3_serina_dau"]}
  },
  {
    id: "g2_sabina",
    data: {"name": "Sabina Muchenga", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 2, "branch": "Sabina's Line", "location": "", "notes": "Married Matemba (MaTeacher)."},
    rels: {"parents": ["g1_vhorogonya", "g1_azhuwana"], "spouses": ["g2_matemba"], "children": ["g3_mai_sosana", "g3_moland", "g3_alick", "g3_agnes_matemba", "g3_simon_matemba"]}
  },
  {
    id: "g2_maneya",
    data: {"name": "Maneya Muchenga", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 2, "branch": "Maneya's Line", "location": "", "notes": "Married Jongwe Arubino. Mother of Deria and Luka from an earlier relationship (Jongwe Arubino's stepchildren)."},
    rels: {"parents": ["g1_vhorogonya", "g1_azhuwana"], "spouses": ["g2_jongwe_arubino"], "children": ["g3_catherine", "g3_deria", "g3_luka"]}
  },
  {
    id: "g2_sakina",
    data: {"name": "Sakina Muchenga", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 2, "branch": "Sakina's Line", "location": "", "notes": "Married Arumando of Bindura."},
    rels: {"parents": ["g1_vhorogonya", "g1_azhuwana"], "spouses": ["g2_arumando"], "children": ["g3_frensa", "g3_raymond_arumando", "g3_kaitano", "g3_maria"]}
  },
  {
    id: "g2_poda",
    data: {"name": "Poda Muchenga", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 2, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_vhorogonya", "g1_azhuwana"], "spouses": [], "children": ["g3_rodias", "g3_winnie", "g3_hwanetsa", "g3_yeukai"]}
  },
  {
    id: "g1_muzungu",
    data: {"name": "Sekuru Muzungu Dyoko", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 1, "branch": "Dyoko Roots", "location": "Originally from Zambia; settled in Zimbabwe", "notes": "Originally from Zambia. Had 3 wives, including Gogo Stanya, and 5 brothers. One of his brothers had 3 sons — Dishon Makore, Edgar Makore and Mike Makore — who took their mother's maiden name, Makore, after their father passed on in Zambia and they moved to Zimbabwe."},
    rels: {"parents": [], "spouses": ["g1_stanya"], "children": ["g2_george", "g2_aswel", "g2_ariel", "g2_boy", "g2_mary", "g2_kawocha", "g2_simon"]}
  },
  {
    id: "g1_stanya",
    data: {"name": "Gogo Stanya", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 1, "branch": "Dyoko Roots", "location": "Mozambique (family origin)", "notes": "Her brothers were Chimugwara and Meki, from Mozambique. Meki married and had a son, who had 3 children: Helen (Gogo Herena), Mai Mbofana, and a boy."},
    rels: {"parents": [], "spouses": ["g1_muzungu"], "children": ["g2_george", "g2_aswel", "g2_ariel", "g2_boy", "g2_mary", "g2_kawocha", "g2_simon"]}
  },
  {
    id: "g2_george",
    data: {"name": "George", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "George", "location": "South Africa", "notes": "Got married in South Africa."},
    rels: {"parents": ["g1_muzungu", "g1_stanya"], "spouses": [], "children": []}
  },
  {
    id: "g2_aswel",
    data: {"name": "Aswel Malunga", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_muzungu", "g1_stanya"], "spouses": ["g2_jane"], "children": ["g3_eric", "g3_mary", "g3_paradzai", "g3_lucia", "g3_wilson", "g3_jonathan", "g3_eunice"]}
  },
  {
    id: "g2_ariel",
    data: {"name": "Ariel", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Ariel", "location": "South Africa", "notes": "Got married in South Africa."},
    rels: {"parents": ["g1_muzungu", "g1_stanya"], "spouses": [], "children": []}
  },
  {
    id: "g2_boy",
    data: {"name": "Son (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Dyoko Roots", "location": "", "notes": "Listed as \"Boy\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g1_muzungu", "g1_stanya"], "spouses": [], "children": []}
  },
  {
    id: "g2_mary",
    data: {"name": "Mary", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 2, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": "Daughter of Sekuru Muzungu Dyoko and Gogo Stanya; married Mairos Akim."},
    rels: {"parents": ["g1_muzungu", "g1_stanya"], "spouses": ["g2_mairos"], "children": ["g3_john_akim", "g3_maggie"]}
  },
  {
    id: "g2_kawocha",
    data: {"name": "Kawocha", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Kawocha's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_muzungu", "g1_stanya"], "spouses": ["g2_kawocha_sp"], "children": ["g3_patrick", "g3_knowledge", "g3_mary_k", "g3_kawocha_child1", "g3_kawocha_child2", "g3_kawocha_child3", "g3_kawocha_child4"]}
  },
  {
    id: "g2_simon",
    data: {"name": "Simon", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Simon", "location": "", "notes": ""},
    rels: {"parents": ["g1_muzungu", "g1_stanya"], "spouses": [], "children": []}
  },
  {
    id: "g2_jane",
    data: {"name": "Jane Chimvuri", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 2, "branch": "Aswel Malunga's Line", "location": "", "notes": "Wife of Aswel Malunga."},
    rels: {"parents": [], "spouses": ["g2_aswel", "g2_jane_partner"], "children": ["g3_cephas", "g3_eric", "g3_mary", "g3_paradzai", "g3_lucia", "g3_wilson", "g3_jonathan", "g3_eunice"]}
  },
  {
    id: "g2_jane_partner",
    data: {"name": "First Partner (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Aswel Malunga's Line", "location": "", "notes": "Jane Chimvuri's partner before Aswel Malunga, and father of Cephas Kadango. Cephas's surname suggests he was a Kadango."},
    rels: {"parents": [], "spouses": ["g2_jane"], "children": ["g3_cephas"]}
  },
  {
    id: "g2_mairos",
    data: {"name": "Mairos Akim", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g2_mary"], "children": ["g3_john_akim", "g3_maggie"]}
  },
  {
    id: "g2_kawocha_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 2, "branch": "Kawocha's Line", "location": "", "notes": "Wife of Kawocha. Listed as \"Married\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": [], "spouses": ["g2_kawocha"], "children": ["g3_patrick", "g3_knowledge", "g3_mary_k", "g3_kawocha_child1", "g3_kawocha_child2", "g3_kawocha_child3", "g3_kawocha_child4"]}
  },
  {
    id: "g3_cephas",
    data: {"name": "Cephas Kadango", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": "Son of Jane Chimvuri from a union before her marriage to Aswel Malunga, so a half-brother to Aswel and Jane's seven children."},
    rels: {"parents": ["g2_jane", "g2_jane_partner"], "spouses": ["g3_angela"], "children": ["g4_noah_kadango", "g4_edith", "g4_nyasha", "g4_noreen"]}
  },
  {
    id: "g3_eric",
    data: {"name": "Eric Aswel", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_aswel", "g2_jane"], "spouses": ["g3_nanje"], "children": ["g4_mary_aswel", "g4_george_aswel"]}
  },
  {
    id: "g3_mary",
    data: {"name": "Mary Dyoko", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": "Daughter of Aswel Malunga and Jane Chimvuri; married Godfrey Muchenga — the bridge between the Dyoko (maternal) and Muchenga (paternal) families."},
    rels: {"parents": ["g2_aswel", "g2_jane"], "spouses": ["g3_godfrey"], "children": ["g4_diana", "g4_obsolom", "g4_oupa", "g4_olinda"]}
  },
  {
    id: "g3_paradzai",
    data: {"name": "Paradzai Dyoko", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_aswel", "g2_jane"], "spouses": ["g3_mirriam_kida"], "children": ["g4_joe"]}
  },
  {
    id: "g3_lucia",
    data: {"name": "Lucia Dyoko", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_aswel", "g2_jane"], "spouses": [], "children": []}
  },
  {
    id: "g3_wilson",
    data: {"name": "Wilson Dyoko", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_aswel", "g2_jane"], "spouses": ["g3_thokozani", "g3_josephine"], "children": ["g4_prudence", "g4_patience", "g4_tifanny"]}
  },
  {
    id: "g3_jonathan",
    data: {"name": "Jonathan Dyoko", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_aswel", "g2_jane"], "spouses": ["g3_ruth"], "children": ["g4_gamuchirai"]}
  },
  {
    id: "g3_eunice",
    data: {"name": "Eunice Dyoko", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_aswel", "g2_jane"], "spouses": ["g3_adam", "g3_bekezela"], "children": ["g4_tanaka", "g4_tariro", "g4_tadiwanyasha"]}
  },
  {
    id: "g3_angela",
    data: {"name": "Angela Marere", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g3_cephas"], "children": ["g4_noah_kadango", "g4_edith", "g4_nyasha"]}
  },
  {
    id: "g4_noah_kadango",
    data: {"name": "Noah Kadango", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_cephas", "g3_angela"], "spouses": [], "children": []}
  },
  {
    id: "g4_edith",
    data: {"name": "Edith Kadango", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_cephas", "g3_angela"], "spouses": ["g4_murambiwa"], "children": ["g5_kiara", "g5_edith_girl1", "g5_edith_girl2", "g5_edith_boy1", "g5_edith_boy2"]}
  },
  {
    id: "g4_nyasha",
    data: {"name": "Nyasha Kadango", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_cephas", "g3_angela"], "spouses": [], "children": []}
  },
  {
    id: "g4_noreen",
    data: {"name": "Noreen Kadango", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": "Linked to Cephas Kadango only in the source chart."},
    rels: {"parents": ["g3_cephas"], "spouses": [], "children": []}
  },
  {
    id: "g4_murambiwa",
    data: {"name": "Murambiwa", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g4_edith"], "children": ["g5_edith_girl1", "g5_edith_girl2", "g5_edith_boy1", "g5_edith_boy2"]}
  },
  {
    id: "g5_kiara",
    data: {"name": "Kiara", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": "Linked to Edith Kadango only in the source chart."},
    rels: {"parents": ["g4_edith"], "spouses": [], "children": []}
  },
  {
    id: "g5_edith_girl1",
    data: {"name": "Daughter (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": "Listed as \"Girl\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g4_edith", "g4_murambiwa"], "spouses": [], "children": []}
  },
  {
    id: "g5_edith_girl2",
    data: {"name": "Daughter (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": "Listed as \"Girl\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g4_edith", "g4_murambiwa"], "spouses": [], "children": []}
  },
  {
    id: "g5_edith_boy1",
    data: {"name": "Son (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": "Listed as \"Boy\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g4_edith", "g4_murambiwa"], "spouses": [], "children": []}
  },
  {
    id: "g5_edith_boy2",
    data: {"name": "Son (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": "Listed as \"Boy\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g4_edith", "g4_murambiwa"], "spouses": [], "children": []}
  },
  {
    id: "g3_nanje",
    data: {"name": "Nanje", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": "Wife of Eric Aswel."},
    rels: {"parents": [], "spouses": ["g3_eric"], "children": ["g4_mary_aswel", "g4_george_aswel"]}
  },
  {
    id: "g4_mary_aswel",
    data: {"name": "Mary Aswel", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_eric", "g3_nanje"], "spouses": ["g4_james"], "children": ["g5_jaden", "g5_james_jnr"]}
  },
  {
    id: "g4_george_aswel",
    data: {"name": "George Aswel", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_eric", "g3_nanje"], "spouses": ["g4_george_aswel_sp"], "children": ["g5_george_aswel_boy"]}
  },
  {
    id: "g4_james",
    data: {"name": "James", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": "Husband of Mary Aswel."},
    rels: {"parents": [], "spouses": ["g4_mary_aswel"], "children": ["g5_jaden", "g5_james_jnr"]}
  },
  {
    id: "g5_jaden",
    data: {"name": "Jaden", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_mary_aswel", "g4_james"], "spouses": [], "children": []}
  },
  {
    id: "g5_james_jnr",
    data: {"name": "James Jnr", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_mary_aswel", "g4_james"], "spouses": [], "children": []}
  },
  {
    id: "g4_george_aswel_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": "Wife of George Aswel. Listed as \"Married\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": [], "spouses": ["g4_george_aswel"], "children": ["g5_george_aswel_boy"]}
  },
  {
    id: "g5_george_aswel_boy",
    data: {"name": "Son (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": "Listed as \"Boy\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g4_george_aswel", "g4_george_aswel_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_godfrey",
    data: {"name": "Godfrey Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Son of Clever Muchenga and Diana Karavina; husband of Mary Dyoko — the bridge between the Muchenga (paternal) and Dyoko (maternal) families."},
    rels: {"parents": ["g2_clever", "g2_diana_karavina"], "spouses": ["g3_mary"], "children": ["g4_diana", "g4_obsolom", "g4_oupa", "g4_olinda"]}
  },
  {
    id: "g4_diana",
    data: {"name": "Diana Muchenga", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": ""},
    rels: {"parents": ["g3_mary", "g3_godfrey"], "spouses": ["g4_stanley"], "children": ["g5_ruvimbo", "g5_charles", "g5_roelin"]}
  },
  {
    id: "g4_obsolom",
    data: {"name": "Obsolom Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": ""},
    rels: {"parents": ["g3_mary", "g3_godfrey"], "spouses": ["g4_obsolom_sp"], "children": ["g5_vanessa"]}
  },
  {
    id: "g4_oupa",
    data: {"name": "Oupa Munashe Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": ""},
    rels: {"parents": ["g3_mary", "g3_godfrey"], "spouses": ["g4_paida"], "children": []}
  },
  {
    id: "g4_olinda",
    data: {"name": "Olinda Ropafadzo Muchenga", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": ""},
    rels: {"parents": ["g3_mary", "g3_godfrey"], "spouses": [], "children": []}
  },
  {
    id: "g4_stanley",
    data: {"name": "Stanley P. Ngwadzai", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Husband of Diana Muchenga. Spelled \"Nwadzai\" in the source chart."},
    rels: {"parents": [], "spouses": ["g4_diana"], "children": ["g5_tapiwa", "g5_ruvimbo", "g5_charles", "g5_roelin"]}
  },
  {
    id: "g5_tapiwa",
    data: {"name": "Tapiwa Dean Ngwadzai", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Linked to Stanley P. Ngwadzai only in the source chart (stepson of Diana Muchenga)."},
    rels: {"parents": ["g4_stanley"], "spouses": ["g5_tapiwa_sp"], "children": ["g6_tapiwa_girl1", "g6_tapiwa_girl2", "g6_tapiwa_girl3"]}
  },
  {
    id: "g5_ruvimbo",
    data: {"name": "Ruvimbo Molita Ngwadzai", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_diana", "g4_stanley"], "spouses": [], "children": []}
  },
  {
    id: "g5_charles",
    data: {"name": "Charles Ngwadzai", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_diana", "g4_stanley"], "spouses": [], "children": []}
  },
  {
    id: "g5_roelin",
    data: {"name": "Roelin Ngwadzai", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_diana", "g4_stanley"], "spouses": [], "children": []}
  },
  {
    id: "g5_tapiwa_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Wife of Tapiwa Dean Ngwadzai. Listed as \"Married\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": [], "spouses": ["g5_tapiwa"], "children": ["g6_tapiwa_girl1", "g6_tapiwa_girl2", "g6_tapiwa_girl3"]}
  },
  {
    id: "g6_tapiwa_girl1",
    data: {"name": "Daughter (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 6, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Listed as \"Girl\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g5_tapiwa", "g5_tapiwa_sp"], "spouses": [], "children": []}
  },
  {
    id: "g6_tapiwa_girl2",
    data: {"name": "Daughter (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 6, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Listed as \"Girl\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g5_tapiwa", "g5_tapiwa_sp"], "spouses": [], "children": []}
  },
  {
    id: "g6_tapiwa_girl3",
    data: {"name": "Daughter (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 6, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Listed as \"Girl\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g5_tapiwa", "g5_tapiwa_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_obsolom_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Wife of Obsolom Muchenga. Listed as \"Married\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": [], "spouses": ["g4_obsolom"], "children": []}
  },
  {
    id: "g5_vanessa",
    data: {"name": "Vanessa", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Linked to Obsolom Muchenga only in the source chart."},
    rels: {"parents": ["g4_obsolom"], "spouses": [], "children": ["g6_blessing"]}
  },
  {
    id: "g6_blessing",
    data: {"name": "Blessing Kasowa", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 6, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": ""},
    rels: {"parents": ["g5_vanessa"], "spouses": [], "children": []}
  },
  {
    id: "g4_paida",
    data: {"name": "Paida Chimbani Moyo", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Wife of Oupa Munashe Muchenga."},
    rels: {"parents": [], "spouses": ["g4_oupa"], "children": []}
  },
  {
    id: "g3_mirriam_kida",
    data: {"name": "Mirriam Kida", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g3_paradzai"], "children": ["g4_joe"]}
  },
  {
    id: "g4_joe",
    data: {"name": "Joe Nigel Dyoko", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_paradzai", "g3_mirriam_kida"], "spouses": [], "children": []}
  },
  {
    id: "g3_thokozani",
    data: {"name": "Thokozani Affik", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g3_wilson"], "children": ["g4_prudence", "g4_patience"]}
  },
  {
    id: "g3_josephine",
    data: {"name": "Josephine Yussuf", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g3_wilson"], "children": ["g4_tifanny"]}
  },
  {
    id: "g4_prudence",
    data: {"name": "Prudence Dyoko", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_wilson", "g3_thokozani"], "spouses": ["g4_zvamaita"], "children": ["g5_kelvin", "g5_mallony", "g5_audrey"]}
  },
  {
    id: "g4_patience",
    data: {"name": "Patience Dyoko", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_wilson", "g3_thokozani"], "spouses": [], "children": []}
  },
  {
    id: "g4_tifanny",
    data: {"name": "Tifanny Panashe Dyoko", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_wilson", "g3_josephine"], "spouses": ["g4_chamboko"], "children": ["g5_ryan", "g5_tifanny_boy"]}
  },
  {
    id: "g4_zvamaita",
    data: {"name": "Zvamaita Pindu", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g4_prudence"], "children": ["g5_kelvin", "g5_mallony", "g5_audrey"]}
  },
  {
    id: "g5_kelvin",
    data: {"name": "Kelvin Pindu", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_prudence", "g4_zvamaita"], "spouses": [], "children": []}
  },
  {
    id: "g5_mallony",
    data: {"name": "Mallony Pindu", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_prudence", "g4_zvamaita"], "spouses": [], "children": []}
  },
  {
    id: "g5_audrey",
    data: {"name": "Audrey Pindu", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_prudence", "g4_zvamaita"], "spouses": [], "children": []}
  },
  {
    id: "g4_chamboko",
    data: {"name": "Chamboko", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g4_tifanny"], "children": ["g5_ryan", "g5_tifanny_boy"]}
  },
  {
    id: "g5_ryan",
    data: {"name": "Ryan Chamboko", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_tifanny", "g4_chamboko"], "spouses": [], "children": []}
  },
  {
    id: "g5_tifanny_boy",
    data: {"name": "Son (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": "Listed as \"Boy\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g4_tifanny", "g4_chamboko"], "spouses": [], "children": []}
  },
  {
    id: "g3_ruth",
    data: {"name": "Ruth", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g3_jonathan"], "children": ["g4_gamuchirai"]}
  },
  {
    id: "g4_gamuchirai",
    data: {"name": "Gamuchirai Dyoko", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_jonathan", "g3_ruth"], "spouses": [], "children": []}
  },
  {
    id: "g3_adam",
    data: {"name": "Adam Paulinho Enveli Simeone (Simon)", "nickname": "Simon", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g3_eunice", "g3_edaline", "g3_adam_sp2"], "children": ["g4_tanaka", "g4_tariro", "g4_aldery", "g4_tinashe", "g4_adam_jnr"]}
  },
  {
    id: "g3_bekezela",
    data: {"name": "Bekezela Ngeke", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g3_eunice"], "children": ["g4_tadiwanyasha"]}
  },
  {
    id: "g4_tanaka",
    data: {"name": "Tanaka Trish Simon", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_eunice", "g3_adam"], "spouses": [], "children": []}
  },
  {
    id: "g4_tariro",
    data: {"name": "Tariro Simon", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_eunice", "g3_adam"], "spouses": ["g4_dallen"], "children": ["g5_alliyah"]}
  },
  {
    id: "g4_tadiwanyasha",
    data: {"name": "Tadiwanyasha Ngeke", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_eunice", "g3_bekezela"], "spouses": [], "children": []}
  },
  {
    id: "g4_dallen",
    data: {"name": "Dallen Jari", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": [], "spouses": ["g4_tariro"], "children": ["g5_alliyah"]}
  },
  {
    id: "g5_alliyah",
    data: {"name": "Alliyah Kupakwashe Jari", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 5, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_tariro", "g4_dallen"], "spouses": [], "children": []}
  },
  {
    id: "g3_edaline",
    data: {"name": "Edaline Nota", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": "Wife of Adam Paulinho Enveli Simeone (Simon)."},
    rels: {"parents": [], "spouses": ["g3_adam"], "children": ["g4_aldery", "g4_tinashe"]}
  },
  {
    id: "g3_adam_sp2",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Aswel Malunga's Line", "location": "", "notes": "Wife of Adam Paulinho Enveli Simeone (Simon); a pharmacist. Listed as \"Married (Pharmacist)\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": [], "spouses": ["g3_adam"], "children": ["g4_adam_jnr"]}
  },
  {
    id: "g4_aldery",
    data: {"name": "Aldery", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_adam", "g3_edaline"], "spouses": [], "children": []}
  },
  {
    id: "g4_tinashe",
    data: {"name": "Tinashe", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_adam", "g3_edaline"], "spouses": [], "children": []}
  },
  {
    id: "g4_adam_jnr",
    data: {"name": "Adam Jnr", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Aswel Malunga's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_adam", "g3_adam_sp2"], "spouses": [], "children": []}
  },
  {
    id: "g3_john_akim",
    data: {"name": "John Akim", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_mary", "g2_mairos"], "spouses": ["g3_varaidzo"], "children": ["g4_tendai", "g4_tawanda", "g4_sally", "g4_kudzai", "g4_john_child"]}
  },
  {
    id: "g3_maggie",
    data: {"name": "Maggie Akim", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_mary", "g2_mairos"], "spouses": ["g3_chingwaru"], "children": ["g4_elizabeth", "g4_agnes", "g4_mirriam"]}
  },
  {
    id: "g3_varaidzo",
    data: {"name": "Varaidzo Kagora", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": "Wife of John Akim. Her mother's maiden surname is Chimbani; she is sister to Sekuru Chimbani."},
    rels: {"parents": [], "spouses": ["g3_john_akim"], "children": ["g4_tendai", "g4_tawanda", "g4_sally", "g4_kudzai", "g4_john_child"]}
  },
  {
    id: "g4_tendai",
    data: {"name": "Tendai", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_john_akim", "g3_varaidzo"], "spouses": [], "children": []}
  },
  {
    id: "g4_tawanda",
    data: {"name": "Tawanda", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_john_akim", "g3_varaidzo"], "spouses": [], "children": []}
  },
  {
    id: "g4_sally",
    data: {"name": "Sally", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_john_akim", "g3_varaidzo"], "spouses": [], "children": []}
  },
  {
    id: "g4_kudzai",
    data: {"name": "Kudzai", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_john_akim", "g3_varaidzo"], "spouses": [], "children": []}
  },
  {
    id: "g4_john_child",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": "Listed as \"Boy/Girl\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g3_john_akim", "g3_varaidzo"], "spouses": [], "children": []}
  },
  {
    id: "g3_chingwaru",
    data: {"name": "Chingwaru", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": "Husband of Maggie Akim."},
    rels: {"parents": [], "spouses": ["g3_maggie"], "children": ["g4_elizabeth", "g4_agnes", "g4_mirriam"]}
  },
  {
    id: "g4_elizabeth",
    data: {"name": "Elizabeth", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_maggie", "g3_chingwaru"], "spouses": [], "children": []}
  },
  {
    id: "g4_agnes",
    data: {"name": "Agnes", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_maggie", "g3_chingwaru"], "spouses": [], "children": []}
  },
  {
    id: "g4_mirriam",
    data: {"name": "Mirriam", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_maggie", "g3_chingwaru"], "spouses": [], "children": []}
  },
  {
    id: "g3_patrick",
    data: {"name": "Patrick", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Kawocha's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_kawocha", "g2_kawocha_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_knowledge",
    data: {"name": "Knowledge", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Kawocha's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_kawocha", "g2_kawocha_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_mary_k",
    data: {"name": "Mary", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Kawocha's Line", "location": "", "notes": "Daughter of Kawocha."},
    rels: {"parents": ["g2_kawocha", "g2_kawocha_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_kawocha_child1",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Kawocha's Line", "location": "", "notes": "Listed as \"Boy/Girl\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g2_kawocha", "g2_kawocha_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_kawocha_child2",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Kawocha's Line", "location": "", "notes": "Listed as \"Boy/Girl\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g2_kawocha", "g2_kawocha_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_kawocha_child3",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Kawocha's Line", "location": "", "notes": "Listed as \"Boy/Girl\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g2_kawocha", "g2_kawocha_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_kawocha_child4",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Kawocha's Line", "location": "", "notes": "Listed as \"Boy/Girl\" in the Dyoko (Aswel) family chart."},
    rels: {"parents": ["g2_kawocha", "g2_kawocha_sp"], "spouses": [], "children": []}
  },
  {
    id: "g2_diana_karavina",
    data: {"name": "Diana Karavina", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 2, "branch": "Clever's Line", "location": "", "notes": "First wife of Clever Muchenga."},
    rels: {"parents": [], "spouses": ["g2_clever"], "children": ["g3_lady", "g3_godfrey", "g3_betty", "g3_patias", "g3_patricia", "g3_obert"]}
  },
  {
    id: "g2_serina",
    data: {"name": "Serina Mbadzo", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 2, "branch": "Clever's Line", "location": "", "notes": "Wife of Clever Muchenga."},
    rels: {"parents": [], "spouses": ["g2_clever"], "children": ["g3_clifford", "g3_semwa", "g3_serina_dau"]}
  },
  {
    id: "g3_lady",
    data: {"name": "Lady Muchenga", "nickname": "Tete Mai Gibson", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_clever", "g2_diana_karavina"], "spouses": ["g3_alphas"], "children": ["g4_gibson", "g4_lovemore", "g4_spiwe", "g4_dzawo", "g4_diana_lady", "g4_innos", "g4_sam", "g4_emery"]}
  },
  {
    id: "g3_betty",
    data: {"name": "Betty Muchenga", "nickname": "Tete Mai Misheck", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "Mt Darwin", "notes": ""},
    rels: {"parents": ["g2_clever", "g2_diana_karavina"], "spouses": ["g3_betty_sp"], "children": ["g4_misheck", "g4_zivai", "g4_zviedzo", "g4_viola"]}
  },
  {
    id: "g3_patias",
    data: {"name": "Patias Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_clever", "g2_diana_karavina"], "spouses": ["g3_ronia"], "children": ["g4_christpen", "g4_patricia_lisa"]}
  },
  {
    id: "g3_patricia",
    data: {"name": "Patricia Muchenga", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_clever", "g2_diana_karavina"], "spouses": ["g3_patricia_sp"], "children": ["g4_ashley", "g4_dorothy", "g4_victor_patricia"]}
  },
  {
    id: "g3_obert",
    data: {"name": "Obert Muchenga", "nickname": "Jongwe", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": "A twin."},
    rels: {"parents": ["g2_clever", "g2_diana_karavina"], "spouses": ["g3_obert_sp"], "children": ["g4_elliot"]}
  },
  {
    id: "g3_alphas",
    data: {"name": "Alphas", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "Shamva", "notes": "Husband of Lady Muchenga (Tete Mai Gibson)."},
    rels: {"parents": [], "spouses": ["g3_lady"], "children": ["g4_gibson", "g4_lovemore", "g4_spiwe", "g4_dzawo", "g4_diana_lady", "g4_innos", "g4_sam", "g4_emery"]}
  },
  {
    id: "g4_gibson",
    data: {"name": "Gibson", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_lovemore",
    data: {"name": "Lovemore", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_spiwe",
    data: {"name": "Spiwe", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_dzawo",
    data: {"name": "Dzawo", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_diana_lady",
    data: {"name": "Diana", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": "Daughter of Lady Muchenga and Alphas."},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_innos",
    data: {"name": "Innos", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_sam",
    data: {"name": "Sam", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_emery",
    data: {"name": "Emery", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "Rusape", "notes": "Married in Rusape."},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g3_betty_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "Mozambique", "notes": "Husband of Betty Muchenga (Tete Mai Misheck)."},
    rels: {"parents": [], "spouses": ["g3_betty"], "children": ["g4_misheck", "g4_zivai", "g4_zviedzo", "g4_viola"]}
  },
  {
    id: "g4_misheck",
    data: {"name": "Misheck", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "Mt Darwin", "notes": ""},
    rels: {"parents": ["g3_betty", "g3_betty_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_zivai",
    data: {"name": "Zivai", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "Mt Darwin", "notes": ""},
    rels: {"parents": ["g3_betty", "g3_betty_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_zviedzo",
    data: {"name": "Zviedzo", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "Mt Darwin", "notes": ""},
    rels: {"parents": ["g3_betty", "g3_betty_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_viola",
    data: {"name": "Viola", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "Harare", "notes": ""},
    rels: {"parents": ["g3_betty", "g3_betty_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_ronia",
    data: {"name": "Ronia Madzivachando", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "Mutare", "notes": "Wife of Patias Muchenga."},
    rels: {"parents": [], "spouses": ["g3_patias"], "children": ["g4_christpen", "g4_patricia_lisa"]}
  },
  {
    id: "g4_christpen",
    data: {"name": "Christpen Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_patias", "g3_ronia"], "spouses": [], "children": []}
  },
  {
    id: "g4_patricia_lisa",
    data: {"name": "Patricia Muchenga", "nickname": "Mai Lisa", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "Mutare", "notes": "Daughter of Patias Muchenga and Ronia Madzivachando."},
    rels: {"parents": ["g3_patias", "g3_ronia"], "spouses": ["g4_marange"], "children": ["g5_lisa", "g5_ruvarashe", "g5_junior", "g5_boy"]}
  },
  {
    id: "g4_marange",
    data: {"name": "Marange", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": "Husband of Patricia (Mai Lisa)."},
    rels: {"parents": [], "spouses": ["g4_patricia_lisa"], "children": ["g5_lisa", "g5_ruvarashe", "g5_junior", "g5_boy"]}
  },
  {
    id: "g5_lisa",
    data: {"name": "Lisa Marange", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 5, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_patricia_lisa", "g4_marange"], "spouses": [], "children": []}
  },
  {
    id: "g3_patricia_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "Mt Darwin", "notes": "Husband of Patricia Muchenga."},
    rels: {"parents": [], "spouses": ["g3_patricia"], "children": ["g4_ashley", "g4_dorothy", "g4_victor_patricia"]}
  },
  {
    id: "g4_ashley",
    data: {"name": "Ashley", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "Chimbuwe, Mt Darwin", "notes": ""},
    rels: {"parents": ["g3_patricia", "g3_patricia_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_dorothy",
    data: {"name": "Dorothy", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "Mutorashanga", "notes": ""},
    rels: {"parents": ["g3_patricia", "g3_patricia_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_victor_patricia",
    data: {"name": "Victor", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "Mt Darwin", "notes": "Son of Patricia Muchenga."},
    rels: {"parents": ["g3_patricia", "g3_patricia_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_obert_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": "Wife of Obert Muchenga (Jongwe)."},
    rels: {"parents": [], "spouses": ["g3_obert"], "children": ["g4_elliot"]}
  },
  {
    id: "g4_elliot",
    data: {"name": "Elliot", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_obert", "g3_obert_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_clifford",
    data: {"name": "Clifford Munyame", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_clever", "g2_serina"], "spouses": [], "children": []}
  },
  {
    id: "g3_semwa",
    data: {"name": "Semwa Munyame", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_clever", "g2_serina"], "spouses": [], "children": []}
  },
  {
    id: "g3_serina_dau",
    data: {"name": "Daughter (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": "Daughter of Clever Muchenga and Serina Mbadzo."},
    rels: {"parents": ["g2_clever", "g2_serina"], "spouses": [], "children": []}
  },
  {
    id: "g2_matemba",
    data: {"name": "Matemba", "nickname": "MaTeacher", "gender": "M", "deceased": false, "side": "paternal", "generation": 2, "branch": "Sabina's Line", "location": "", "notes": "Husband of Sabina Muchenga."},
    rels: {"parents": [], "spouses": ["g2_sabina"], "children": ["g3_mai_sosana", "g3_moland", "g3_alick", "g3_agnes_matemba", "g3_simon_matemba"]}
  },
  {
    id: "g3_mai_sosana",
    data: {"name": "Mai Sosana", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_sabina", "g2_matemba"], "spouses": [], "children": ["g4_sosana", "g4_wilson_sosana", "g4_monica", "g4_esther", "g4_mai_enerette"]}
  },
  {
    id: "g3_moland",
    data: {"name": "Moland Matemba", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_sabina", "g2_matemba"], "spouses": [], "children": ["g4_steward", "g4_sabina_moland", "g4_dani", "g4_moland_dau"]}
  },
  {
    id: "g3_alick",
    data: {"name": "Alick Matemba", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_sabina", "g2_matemba"], "spouses": [], "children": ["g4_connie", "g4_mukai", "g4_herod"]}
  },
  {
    id: "g3_agnes_matemba",
    data: {"name": "Agnes Matemba", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_sabina", "g2_matemba"], "spouses": [], "children": ["g4_jealousy", "g4_paul", "g4_agnes_dau1", "g4_agnes_dau2"]}
  },
  {
    id: "g3_simon_matemba",
    data: {"name": "Simon Matemba", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_sabina", "g2_matemba"], "spouses": [], "children": []}
  },
  {
    id: "g4_sosana",
    data: {"name": "Sosana", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_mai_sosana"], "spouses": [], "children": ["g5_nomatter"]}
  },
  {
    id: "g4_wilson_sosana",
    data: {"name": "Wilson", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": "Son of Mai Sosana."},
    rels: {"parents": ["g3_mai_sosana"], "spouses": [], "children": []}
  },
  {
    id: "g4_monica",
    data: {"name": "Monica", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_mai_sosana"], "spouses": [], "children": []}
  },
  {
    id: "g4_esther",
    data: {"name": "Esther", "nickname": "Mai Gopane", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_mai_sosana"], "spouses": [], "children": []}
  },
  {
    id: "g4_mai_enerette",
    data: {"name": "Mai Enerette", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_mai_sosana"], "spouses": [], "children": []}
  },
  {
    id: "g5_nomatter",
    data: {"name": "Nomatter", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_sosana"], "spouses": [], "children": []}
  },
  {
    id: "g4_steward",
    data: {"name": "Steward", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_moland"], "spouses": [], "children": []}
  },
  {
    id: "g4_sabina_moland",
    data: {"name": "Sabina", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": "Daughter of Moland Matemba."},
    rels: {"parents": ["g3_moland"], "spouses": [], "children": []}
  },
  {
    id: "g4_dani",
    data: {"name": "Dani", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": "Teacher at Bradley High School."},
    rels: {"parents": ["g3_moland"], "spouses": [], "children": []}
  },
  {
    id: "g4_moland_dau",
    data: {"name": "Daughter (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": "Daughter of Moland Matemba. Policewoman/chaplain; went to Yugoslavia."},
    rels: {"parents": ["g3_moland"], "spouses": [], "children": []}
  },
  {
    id: "g4_connie",
    data: {"name": "Connie", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_alick"], "spouses": [], "children": []}
  },
  {
    id: "g4_mukai",
    data: {"name": "Mukai", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_alick"], "spouses": [], "children": []}
  },
  {
    id: "g4_herod",
    data: {"name": "Herod", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_alick"], "spouses": [], "children": []}
  },
  {
    id: "g4_jealousy",
    data: {"name": "Jealousy", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_agnes_matemba"], "spouses": [], "children": []}
  },
  {
    id: "g4_paul",
    data: {"name": "Paul", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_agnes_matemba"], "spouses": [], "children": ["g5_agnes_paul"]}
  },
  {
    id: "g4_agnes_dau1",
    data: {"name": "Daughter (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": "Daughter of Agnes Matemba. Listed as \"Daughter 1\"."},
    rels: {"parents": ["g3_agnes_matemba"], "spouses": [], "children": []}
  },
  {
    id: "g4_agnes_dau2",
    data: {"name": "Daughter (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sabina's Line", "location": "", "notes": "Daughter of Agnes Matemba. Listed as \"Daughter 2\"."},
    rels: {"parents": ["g3_agnes_matemba"], "spouses": [], "children": []}
  },
  {
    id: "g5_agnes_paul",
    data: {"name": "Agnes", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 5, "branch": "Sabina's Line", "location": "", "notes": "Daughter of Paul; granddaughter of Agnes Matemba."},
    rels: {"parents": ["g4_paul"], "spouses": [], "children": []}
  },
  {
    id: "g2_jongwe_arubino",
    data: {"name": "Jongwe Arubino", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 2, "branch": "Maneya's Line", "location": "", "notes": "Husband of Maneya Muchenga; stepfather of Deria and Luka."},
    rels: {"parents": [], "spouses": ["g2_maneya"], "children": ["g3_catherine"]}
  },
  {
    id: "g3_catherine",
    data: {"name": "Catherine", "nickname": "Mai Maggie", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_maneya", "g2_jongwe_arubino"], "spouses": ["g3_njanje"], "children": ["g4_margaret", "g4_elizabeth_njanje", "g4_agnes_njanje", "g4_regina", "g4_annatoria", "g4_shaw", "g4_brighton", "g4_brenda", "g4_brilliant", "g4_petronella", "g4_linda"]}
  },
  {
    id: "g3_deria",
    data: {"name": "Deria", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Maneya's Line", "location": "", "notes": "Daughter of Maneya Muchenga; stepdaughter of Jongwe Arubino."},
    rels: {"parents": ["g2_maneya"], "spouses": [], "children": ["g4_eneress"]}
  },
  {
    id: "g3_luka",
    data: {"name": "Luka", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Maneya's Line", "location": "", "notes": "Son of Maneya Muchenga; stepson of Jongwe Arubino."},
    rels: {"parents": ["g2_maneya"], "spouses": [], "children": []}
  },
  {
    id: "g4_eneress",
    data: {"name": "Eneress", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_deria"], "spouses": [], "children": []}
  },
  {
    id: "g3_njanje",
    data: {"name": "Njanje", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Maneya's Line", "location": "", "notes": "Husband of Catherine (Mai Maggie)."},
    rels: {"parents": [], "spouses": ["g3_catherine"], "children": ["g4_margaret", "g4_elizabeth_njanje", "g4_agnes_njanje", "g4_regina", "g4_annatoria", "g4_shaw", "g4_brighton", "g4_brenda", "g4_brilliant", "g4_petronella", "g4_linda"]}
  },
  {
    id: "g4_margaret",
    data: {"name": "Margaret Njanje", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": ["g4_muzaza"], "children": ["g5_victor_muzaza", "g5_valery", "g5_valiant"]}
  },
  {
    id: "g4_elizabeth_njanje",
    data: {"name": "Elizabeth Njanje", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": ["g4_dzangare"], "children": ["g5_prestige", "g5_fidelity", "g5_felix", "g5_tatenda"]}
  },
  {
    id: "g4_agnes_njanje",
    data: {"name": "Agnes Njanje", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": ["g4_mafa"], "children": ["g5_nothando"]}
  },
  {
    id: "g4_regina",
    data: {"name": "Regina Njanje", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": ["g5_tinashe_regina"]}
  },
  {
    id: "g4_annatoria",
    data: {"name": "Annatoria", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": ["g5_talent"]}
  },
  {
    id: "g4_shaw",
    data: {"name": "Shaw", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_brighton",
    data: {"name": "Brighton", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_brenda",
    data: {"name": "Brenda", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_brilliant",
    data: {"name": "Brilliant", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_petronella",
    data: {"name": "Petronella", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_linda",
    data: {"name": "Linda", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_muzaza",
    data: {"name": "Muzaza", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": "Husband of Margaret Njanje."},
    rels: {"parents": [], "spouses": ["g4_margaret"], "children": ["g5_victor_muzaza", "g5_valery", "g5_valiant"]}
  },
  {
    id: "g5_victor_muzaza",
    data: {"name": "Victor", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": "Son of Margaret Njanje and Muzaza."},
    rels: {"parents": ["g4_margaret", "g4_muzaza"], "spouses": [], "children": []}
  },
  {
    id: "g5_valery",
    data: {"name": "Valery", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_margaret", "g4_muzaza"], "spouses": [], "children": []}
  },
  {
    id: "g5_valiant",
    data: {"name": "Valiant", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_margaret", "g4_muzaza"], "spouses": [], "children": []}
  },
  {
    id: "g4_dzangare",
    data: {"name": "Dzangare", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": "Husband of Elizabeth Njanje."},
    rels: {"parents": [], "spouses": ["g4_elizabeth_njanje"], "children": ["g5_prestige", "g5_fidelity", "g5_felix", "g5_tatenda"]}
  },
  {
    id: "g5_prestige",
    data: {"name": "Prestige", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_elizabeth_njanje", "g4_dzangare"], "spouses": [], "children": []}
  },
  {
    id: "g5_fidelity",
    data: {"name": "Fidelity", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_elizabeth_njanje", "g4_dzangare"], "spouses": [], "children": []}
  },
  {
    id: "g5_felix",
    data: {"name": "Felix", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_elizabeth_njanje", "g4_dzangare"], "spouses": [], "children": []}
  },
  {
    id: "g5_tatenda",
    data: {"name": "Tatenda", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_elizabeth_njanje", "g4_dzangare"], "spouses": [], "children": []}
  },
  {
    id: "g4_mafa",
    data: {"name": "Mafa", "nickname": "MaNurse", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": "Husband of Agnes Njanje."},
    rels: {"parents": [], "spouses": ["g4_agnes_njanje"], "children": ["g5_nothando"]}
  },
  {
    id: "g5_nothando",
    data: {"name": "Nothando", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_agnes_njanje", "g4_mafa"], "spouses": [], "children": []}
  },
  {
    id: "g5_tinashe_regina",
    data: {"name": "Tinashe", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": "Child of Regina Njanje."},
    rels: {"parents": ["g4_regina"], "spouses": [], "children": []}
  },
  {
    id: "g5_talent",
    data: {"name": "Talent", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_annatoria"], "spouses": [], "children": []}
  },
  {
    id: "g2_arumando",
    data: {"name": "Arumando", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 2, "branch": "Sakina's Line", "location": "Bindura", "notes": "Husband of Sakina Muchenga."},
    rels: {"parents": [], "spouses": ["g2_sakina"], "children": ["g3_frensa", "g3_raymond_arumando", "g3_kaitano", "g3_maria"]}
  },
  {
    id: "g3_frensa",
    data: {"name": "Frensa Muchenga", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_sakina", "g2_arumando"], "spouses": ["g3_chimbangu"], "children": ["g4_elizabeth_frensa", "g4_patson", "g4_jostina", "g4_lloyd", "g4_pauros", "g4_domingo"]}
  },
  {
    id: "g3_raymond_arumando",
    data: {"name": "Raymond Arumando", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "Bulawayo", "notes": ""},
    rels: {"parents": ["g2_sakina", "g2_arumando"], "spouses": [], "children": ["g4_noncebo", "g4_raymond_jnr"]}
  },
  {
    id: "g3_kaitano",
    data: {"name": "Kaitano Arumando", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_sakina", "g2_arumando"], "spouses": [], "children": ["g4_sakina_kaitano", "g4_clifton", "g4_wilberforce", "g4_faith", "g4_rejoice", "g4_tafadzwa"]}
  },
  {
    id: "g3_maria",
    data: {"name": "Maria", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_sakina", "g2_arumando"], "spouses": [], "children": ["g4_sandra"]}
  },
  {
    id: "g3_chimbangu",
    data: {"name": "Chimbangu", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "Kaitano, Mt Darwin", "notes": "Husband of Frensa Muchenga."},
    rels: {"parents": [], "spouses": ["g3_frensa"], "children": ["g4_elizabeth_frensa", "g4_patson", "g4_jostina", "g4_lloyd", "g4_pauros", "g4_domingo"]}
  },
  {
    id: "g4_elizabeth_frensa",
    data: {"name": "Elizabeth", "nickname": "Mai Goddie", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": "Daughter of Frensa Muchenga and Chimbangu."},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_patson",
    data: {"name": "Patson", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_jostina",
    data: {"name": "Jostina", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_lloyd",
    data: {"name": "Lloyd", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_pauros",
    data: {"name": "Pauros", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_domingo",
    data: {"name": "Domingo", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_noncebo",
    data: {"name": "Noncebo", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_raymond_arumando"], "spouses": [], "children": []}
  },
  {
    id: "g4_raymond_jnr",
    data: {"name": "Raymond", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": "Son of Raymond Arumando."},
    rels: {"parents": ["g3_raymond_arumando"], "spouses": [], "children": []}
  },
  {
    id: "g4_sakina_kaitano",
    data: {"name": "Sakina", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": "Daughter of Kaitano Arumando."},
    rels: {"parents": ["g3_kaitano"], "spouses": [], "children": []}
  },
  {
    id: "g4_clifton",
    data: {"name": "Clifton", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_kaitano"], "spouses": [], "children": []}
  },
  {
    id: "g4_wilberforce",
    data: {"name": "Wilberforce", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_kaitano"], "spouses": [], "children": []}
  },
  {
    id: "g4_faith",
    data: {"name": "Faith", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_kaitano"], "spouses": [], "children": []}
  },
  {
    id: "g4_rejoice",
    data: {"name": "Rejoice", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_kaitano"], "spouses": [], "children": []}
  },
  {
    id: "g4_tafadzwa",
    data: {"name": "Tafadzwa", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_kaitano"], "spouses": [], "children": []}
  },
  {
    id: "g4_sandra",
    data: {"name": "Sandra", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_maria"], "spouses": [], "children": []}
  },
  {
    id: "g3_rodias",
    data: {"name": "Rodias Sukai", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_poda"], "spouses": [], "children": ["g4_fannie", "g4_peter"]}
  },
  {
    id: "g3_winnie",
    data: {"name": "Winnie", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_poda"], "spouses": [], "children": ["g4_brighton_winnie"]}
  },
  {
    id: "g3_hwanetsa",
    data: {"name": "Hwanetsa Esther", "nickname": "Mai Lucia", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_poda"], "spouses": ["g3_kugarika"], "children": ["g4_lucia", "g4_collen", "g4_losan", "g4_fungai"]}
  },
  {
    id: "g3_yeukai",
    data: {"name": "Yeukai", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_poda"], "spouses": [], "children": ["g4_zvisinei"]}
  },
  {
    id: "g4_fannie",
    data: {"name": "Fannie", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_rodias"], "spouses": [], "children": []}
  },
  {
    id: "g4_peter",
    data: {"name": "Peter", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_rodias"], "spouses": [], "children": []}
  },
  {
    id: "g4_brighton_winnie",
    data: {"name": "Brighton", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": "Son of Winnie."},
    rels: {"parents": ["g3_winnie"], "spouses": [], "children": []}
  },
  {
    id: "g3_kugarika",
    data: {"name": "Kugarika", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Poda's Line", "location": "", "notes": "Husband of Hwanetsa Esther (Mai Lucia)."},
    rels: {"parents": [], "spouses": ["g3_hwanetsa"], "children": ["g4_lucia", "g4_collen", "g4_losan", "g4_fungai"]}
  },
  {
    id: "g4_lucia",
    data: {"name": "Lucia", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_hwanetsa", "g3_kugarika"], "spouses": [], "children": []}
  },
  {
    id: "g4_collen",
    data: {"name": "Collen", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_hwanetsa", "g3_kugarika"], "spouses": [], "children": []}
  },
  {
    id: "g4_losan",
    data: {"name": "Losan", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_hwanetsa", "g3_kugarika"], "spouses": [], "children": []}
  },
  {
    id: "g4_fungai",
    data: {"name": "Fungai", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_hwanetsa", "g3_kugarika"], "spouses": [], "children": []}
  },
  {
    id: "g4_zvisinei",
    data: {"name": "Zvisinei", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_yeukai"], "spouses": [], "children": []}
  },
  {
    id: "g5_ruvarashe",
    data: {"name": "Ruvarashe Marange", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 5, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_patricia_lisa", "g4_marange"], "spouses": [], "children": []}
  },
  {
    id: "g5_junior",
    data: {"name": "Junior Marange", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 5, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_patricia_lisa", "g4_marange"], "spouses": [], "children": []}
  },
  {
    id: "g5_boy",
    data: {"name": "Boy", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 5, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_patricia_lisa", "g4_marange"], "spouses": [], "children": []}
  }
];
