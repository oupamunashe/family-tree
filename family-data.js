// Unified Muchenga (paternal) + Dyoko/Aswel and Chimvuri (maternal) family dataset.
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

export const DEFAULT_PERSON_ID = 'g4_oupa';

export const familyData = [
  {
    id: "g1_vhorogonya",
    data: {"name": "Sekuru Vhorogonya Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 1, "branch": "Muchenga Roots", "location": "", "notes": "Patriarch of the Muchenga (paternal) lineage."},
    rels: {"parents": [], "spouses": ["g1_azhuwana"], "children": ["g2_clever", "g2_sabina", "g2_maneya", "g2_sakina", "g2_poda"]}
  },
  {
    id: "g1_azhuwana",
    data: {"name": "Gogo aZhuwana", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 1, "branch": "Muchenga Roots", "location": "", "notes": "Matriarch of the Muchenga (paternal) lineage, wife of Sekuru Vhorogonya Muchenga."},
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
    data: {"name": "Poda Muchenga", "nickname": "", "gender": "M", "deceased": true, "side": "paternal", "generation": 2, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_vhorogonya", "g1_azhuwana"], "spouses": [], "children": ["g3_rodias", "g3_winnie", "g3_hwanetsa", "g3_yeukai"]}
  },
  {
    id: "g1_muzungu",
    data: {"name": "Sekuru Muzungu Dyoko", "nickname": "", "gender": "M", "deceased": true, "side": "maternal", "generation": 1, "branch": "Dyoko Roots", "location": "Originally from Zambia; settled in Zimbabwe", "notes": "Originally from Zambia. Had 3 wives, including Gogo Stanya, and 5 brothers. One of his brothers had 3 sons — Dishon Makore, Edgar Makore and Mike Makore — who took their mother's maiden name, Makore, after their father passed on in Zambia and they moved to Zimbabwe."},
    rels: {"parents": [], "spouses": ["g1_stanya"], "children": ["g2_george", "g2_aswel", "g2_ariel", "g2_boy", "g2_mary", "g2_kawocha", "g2_simon"]}
  },
  {
    id: "g1_stanya",
    data: {"name": "Gogo Stanya", "nickname": "", "gender": "F", "deceased": true, "side": "maternal", "generation": 1, "branch": "Dyoko Roots", "location": "Mozambique (family origin)", "notes": "Her brothers were Chimugwara and Meki, from Mozambique. Meki married and had a son, who had 3 children: Helen (Gogo Herena), Mirriana Rice, Mai Mbofana, and a boy."},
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
    data: {"name": "Jane Chimvuri", "nickname": "", "gender": "F", "deceased": true, "side": "maternal", "generation": 2, "branch": "Aswel Malunga's Line", "location": "", "notes": "Third-born of Sekuru Chimvuri (Chimupepe) and Gogo Kutsenga, and the link between the Chimvuri and Dyoko families. Wife of Aswel Malunga."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": ["g2_aswel", "g2_jane_partner"], "children": ["g3_cephas", "g3_eric", "g3_mary", "g3_paradzai", "g3_lucia", "g3_wilson", "g3_jonathan", "g3_eunice"]}
  },
  {
    id: "g2_jane_partner",
    data: {"name": "Kadango", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Aswel Malunga's Line", "location": "", "notes": "Jane Chimvuri's partner before Aswel Malunga, and father of Cephas Kadango. First name not recorded."},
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
    data: {"name": "Stanley Pasipanodya Ngwadzai", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Second-born of Charles Tonderai Matara and Janet Duma. Husband of Diana Muchenga, with three children; father of Tapiwa Dean Ngwadzai from an earlier union, so four children in all. Spelled \"Nwadzai\" in the source chart."},
    rels: {"parents": ["g3_charles_matara", "g3_janet_duma"], "spouses": ["g4_diana"], "children": ["g5_tapiwa", "g5_ruvimbo", "g5_charles", "g5_roelin"]}
  },
  {
    id: "g5_tapiwa",
    data: {"name": "Tapiwa Dean Ngwadzai", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Stanley P. Ngwadzai's child before marrying Diana Muchenga"},
    rels: {"parents": ["g4_stanley"], "spouses": ["g5_tapiwa_sp"], "children": ["g6_tapiwa_girl1", "g6_tapiwa_girl2"]}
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
    data: {"name": "Lorraine Muchairi", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Wife of Tapiwa Dean Ngwadzai."},
    rels: {"parents": [], "spouses": ["g5_tapiwa"], "children": ["g6_tapiwa_girl1", "g6_tapiwa_girl2"]}
  },
  {
    id: "g6_tapiwa_girl1",
    data: {"name": "Adele Ngwadzai", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 6, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Daughter of Tapiwa Dean Ngwadzai and Lorraine Muchairi."},
    rels: {"parents": ["g5_tapiwa", "g5_tapiwa_sp"], "spouses": [], "children": []}
  },
  {
    id: "g6_tapiwa_girl2",
    data: {"name": "Ayla Ngwadzai", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 6, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Daughter of Tapiwa Dean Ngwadzai and Lorraine Muchairi."},
    rels: {"parents": ["g5_tapiwa", "g5_tapiwa_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_obsolom_sp",
    data: {"name": "Precious Manuwere", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Wife of Obsolom Muchenga. Married in the Muchenga family."},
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
    data: {"name": "Paida Chimbani Moyo", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Godfrey & Mary Muchenga Family", "location": "", "notes": "Wife of Oupa Munashe Muchenga. Paida comes from the Chimbani family: Sekuru Chimbani is her grandfather (her father's father). Varaidzo Kagora, John Akim's wife, is linked to the same family through her mother, who was born a Chimbani. Varaidzo's mother is either Sekuru Chimbani's sister or his cousin; the family hasn't confirmed which."},
    rels: {"parents": ["g3_weddington", "g3_vimbai"], "spouses": ["g4_oupa"], "children": []}
  },
  {
    id: "g3_weddington",
    data: {"name": "Weddington Chimbani Moyo", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 3, "branch": "Chimbani Moyo Family", "location": "", "notes": "Paida's father, and son of Sekuru Chimbani. Husband of Vimbai Chigwida."},
    rels: {"parents": [], "spouses": ["g3_vimbai"], "children": ["g4_paida", "g4_makanaka", "g4_chiedza"]}
  },
  {
    id: "g3_vimbai",
    data: {"name": "Vimbai Chigwida", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 3, "branch": "Chimbani Moyo Family", "location": "", "notes": "Paida's mother. Wife of Weddington Chimbani Moyo."},
    rels: {"parents": [], "spouses": ["g3_weddington"], "children": ["g4_paida", "g4_makanaka", "g4_chiedza"]}
  },
  {
    id: "g4_makanaka",
    data: {"name": "Makanaka Moyo", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Chimbani Moyo Family", "location": "", "notes": "Paida's sister."},
    rels: {"parents": ["g3_weddington", "g3_vimbai"], "spouses": [], "children": []}
  },
  {
    id: "g4_chiedza",
    data: {"name": "Chiedza Moyo", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Chimbani Moyo Family", "location": "", "notes": "Paida's sister."},
    rels: {"parents": ["g3_weddington", "g3_vimbai"], "spouses": [], "children": []}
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
    data: {"name": "Varaidzo Kagora", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Mary & Mairos Akim's Line", "location": "", "notes": "Wife of John Akim. Her mother was born a Chimbani and is either the sister or a cousin of Sekuru Chimbani, Paida Chimbani Moyo's grandfather (her father's father); the family hasn't confirmed which."},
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
    data: {"name": "Gibson Alphas", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_lovemore",
    data: {"name": "Lovemore Alphas", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_spiwe",
    data: {"name": "Spiwe Alphas", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_dzawo",
    data: {"name": "Dzawo Alphas", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_diana_lady",
    data: {"name": "Diana Alphas", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": "Daughter of Lady Muchenga and Alphas."},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_innos",
    data: {"name": "Innos Alphas", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_sam",
    data: {"name": "Sam Alphas", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_lady", "g3_alphas"], "spouses": [], "children": []}
  },
  {
    id: "g4_emery",
    data: {"name": "Emery Alphas", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "Rusape", "notes": "Married in Rusape."},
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
    data: {"name": "Elliot Muchenga", "nickname": "", "gender": "M", "deceased": true, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_obert", "g3_obert_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_clifford",
    data: {"name": "Clifford Munyame", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_clever", "g2_serina"], "spouses": ["g3_clifford_sp"], "children": ["g4_sally_munyame", "g4_brighton_munyame", "g4_sharon_munyame"]}
  },
  {
    id: "g3_semwa",
    data: {"name": "Semwa Munyame", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_clever", "g2_serina"], "spouses": [], "children": []}
  },
  {
    id: "g3_serina_dau",
    data: {"name": "Daughter (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": "Daughter of Clever Muchenga and Serina Mbadzo."},
    rels: {"parents": ["g2_clever", "g2_serina"], "spouses": [], "children": []}
  },
  {
    id: "g3_clifford_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Clever's Line", "location": "", "notes": "Wife of Clifford Munyame."},
    rels: {"parents": [], "spouses": ["g3_clifford"], "children": ["g4_sally_munyame", "g4_brighton_munyame", "g4_sharon_munyame"]}
  },
  {
    id: "g4_sally_munyame",
    data: {"name": "Sally Munyame", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": "Married, with 2 children."},
    rels: {"parents": ["g3_clifford", "g3_clifford_sp"], "spouses": ["g4_sally_munyame_sp"], "children": ["g5_clifford_sally", "g5_sally_son2"]}
  },
  {
    id: "g4_sally_munyame_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": "Husband of Sally Munyame."},
    rels: {"parents": [], "spouses": ["g4_sally_munyame"], "children": ["g5_clifford_sally", "g5_sally_son2"]}
  },
  {
    id: "g5_clifford_sally",
    data: {"name": "Clifford", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 5, "branch": "Clever's Line", "location": "", "notes": "Son of Sally Munyame."},
    rels: {"parents": ["g4_sally_munyame", "g4_sally_munyame_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_sally_son2",
    data: {"name": "Son (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 5, "branch": "Clever's Line", "location": "", "notes": "Son of Sally Munyame."},
    rels: {"parents": ["g4_sally_munyame", "g4_sally_munyame_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_brighton_munyame",
    data: {"name": "Brighton Munyame", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": "Married, with 1 child."},
    rels: {"parents": ["g3_clifford", "g3_clifford_sp"], "spouses": ["g4_brighton_munyame_sp"], "children": ["g5_brighton_child1"]}
  },
  {
    id: "g4_brighton_munyame_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": "Wife of Brighton Munyame."},
    rels: {"parents": [], "spouses": ["g4_brighton_munyame"], "children": ["g5_brighton_child1"]}
  },
  {
    id: "g5_brighton_child1",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Clever's Line", "location": "", "notes": "Child of Brighton Munyame."},
    rels: {"parents": ["g4_brighton_munyame", "g4_brighton_munyame_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_sharon_munyame",
    data: {"name": "Sharon Munyame", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Clever's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_clifford", "g3_clifford_sp"], "spouses": [], "children": []}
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
    data: {"name": "Catherine Arubino", "nickname": "Mai Maggie", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Maneya's Line", "location": "", "notes": ""},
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
    data: {"name": "Njanje", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Maneya's Line", "location": "", "notes": "Husband of Catherine Arubino (Mai Maggie)."},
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
    data: {"name": "Regina Njanje", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": "Mother of Tinashe Dzangare, with Dzangare (her sister Elizabeth's husband)."},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": ["g4_dzangare"], "children": ["g5_tinashe_regina"]}
  },
  {
    id: "g4_annatoria",
    data: {"name": "Annatoria Njanje", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": ["g5_talent"]}
  },
  {
    id: "g4_shaw",
    data: {"name": "Shaw Njanje", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_brighton",
    data: {"name": "Brighton Njanje", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_brenda",
    data: {"name": "Brenda Njanje", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_brilliant",
    data: {"name": "Brilliant Njanje", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_petronella",
    data: {"name": "Petronella Njanje", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_linda",
    data: {"name": "Linda Njanje", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_catherine", "g3_njanje"], "spouses": [], "children": []}
  },
  {
    id: "g4_muzaza",
    data: {"name": "Muzaza", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": "Husband of Margaret Njanje."},
    rels: {"parents": [], "spouses": ["g4_margaret"], "children": ["g5_victor_muzaza", "g5_valery", "g5_valiant"]}
  },
  {
    id: "g5_victor_muzaza",
    data: {"name": "Victor Muzaza", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": "Son of Margaret Njanje and Muzaza."},
    rels: {"parents": ["g4_margaret", "g4_muzaza"], "spouses": [], "children": []}
  },
  {
    id: "g5_valery",
    data: {"name": "Valery Muzaza", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_margaret", "g4_muzaza"], "spouses": [], "children": []}
  },
  {
    id: "g5_valiant",
    data: {"name": "Valiant Muzaza", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_margaret", "g4_muzaza"], "spouses": [], "children": []}
  },
  {
    id: "g4_dzangare",
    data: {"name": "Dzangare", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": "Husband of Elizabeth Njanje. Also father of Tinashe Dzangare, with Regina Njanje."},
    rels: {"parents": [], "spouses": ["g4_elizabeth_njanje", "g4_regina"], "children": ["g5_prestige", "g5_fidelity", "g5_felix", "g5_tatenda", "g5_tinashe_regina"]}
  },
  {
    id: "g5_prestige",
    data: {"name": "Prestige Dzangare", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_elizabeth_njanje", "g4_dzangare"], "spouses": [], "children": []}
  },
  {
    id: "g5_fidelity",
    data: {"name": "Fidelity Dzangare", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_elizabeth_njanje", "g4_dzangare"], "spouses": [], "children": []}
  },
  {
    id: "g5_felix",
    data: {"name": "Felix Dzangare", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_elizabeth_njanje", "g4_dzangare"], "spouses": [], "children": []}
  },
  {
    id: "g5_tatenda",
    data: {"name": "Tatenda Dzangare", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_elizabeth_njanje", "g4_dzangare"], "spouses": [], "children": []}
  },
  {
    id: "g4_mafa",
    data: {"name": "Mafa", "nickname": "MaNurse", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Maneya's Line", "location": "", "notes": "Husband of Agnes Njanje."},
    rels: {"parents": [], "spouses": ["g4_agnes_njanje"], "children": ["g5_nothando"]}
  },
  {
    id: "g5_nothando",
    data: {"name": "Nothando Mafa", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": ""},
    rels: {"parents": ["g4_agnes_njanje", "g4_mafa"], "spouses": [], "children": []}
  },
  {
    id: "g5_tinashe_regina",
    data: {"name": "Tinashe Dzangare", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 5, "branch": "Maneya's Line", "location": "", "notes": "Child of Regina Njanje and Dzangare (Elizabeth Njanje's husband), so a half-sibling to Elizabeth's children."},
    rels: {"parents": ["g4_regina", "g4_dzangare"], "spouses": [], "children": []}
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
    rels: {"parents": ["g2_sakina", "g2_arumando"], "spouses": ["g3_raymond_arumando_sp"], "children": ["g4_noncebo", "g4_raymond_jnr"]}
  },
  {
    id: "g3_raymond_arumando_sp",
    data: {"name": "Wife (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "", "notes": "Wife of Raymond Arumando."},
    rels: {"parents": [], "spouses": ["g3_raymond_arumando"], "children": ["g4_noncebo", "g4_raymond_jnr"]}
  },
  {
    id: "g3_kaitano",
    data: {"name": "Kaitano Arumando", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_sakina", "g2_arumando"], "spouses": ["g3_kaitano_sp"], "children": ["g4_sakina_kaitano", "g4_clifton", "g4_wilberforce", "g4_faith", "g4_rejoice", "g4_tafadzwa"]}
  },
  {
    id: "g3_kaitano_sp",
    data: {"name": "Wife (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "", "notes": "Wife of Kaitano Arumando."},
    rels: {"parents": [], "spouses": ["g3_kaitano"], "children": ["g4_sakina_kaitano", "g4_clifton", "g4_wilberforce", "g4_faith", "g4_rejoice", "g4_tafadzwa"]}
  },
  {
    id: "g3_maria",
    data: {"name": "Maria", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_sakina", "g2_arumando"], "spouses": ["g3_maria_sp"], "children": ["g4_sandra"]}
  },
  {
    id: "g3_maria_sp",
    data: {"name": "Husband (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "", "notes": "Husband of Maria."},
    rels: {"parents": [], "spouses": ["g3_maria"], "children": ["g4_sandra"]}
  },
  {
    id: "g3_chimbangu",
    data: {"name": "Chimbangu", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Sakina's Line", "location": "Kaitano, Mt Darwin", "notes": "Husband of Frensa Muchenga."},
    rels: {"parents": [], "spouses": ["g3_frensa"], "children": ["g4_elizabeth_frensa", "g4_patson", "g4_jostina", "g4_lloyd", "g4_pauros", "g4_domingo"]}
  },
  {
    id: "g4_elizabeth_frensa",
    data: {"name": "Elizabeth Chimbangu", "nickname": "Mai Goddie", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": "Daughter of Frensa Muchenga and Chimbangu."},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_patson",
    data: {"name": "Patson Chimbangu", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_jostina",
    data: {"name": "Jostina Chimbangu", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_lloyd",
    data: {"name": "Lloyd Chimbangu", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_pauros",
    data: {"name": "Pauros Chimbangu", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_domingo",
    data: {"name": "Domingo Chimbangu", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_frensa", "g3_chimbangu"], "spouses": [], "children": []}
  },
  {
    id: "g4_noncebo",
    data: {"name": "Noncebo", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_raymond_arumando", "g3_raymond_arumando_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_raymond_jnr",
    data: {"name": "Raymond", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": "Son of Raymond Arumando."},
    rels: {"parents": ["g3_raymond_arumando", "g3_raymond_arumando_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_sakina_kaitano",
    data: {"name": "Sakina Kaitano", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": "Daughter of Kaitano Arumando."},
    rels: {"parents": ["g3_kaitano", "g3_kaitano_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_clifton",
    data: {"name": "Clifton Kaitano", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_kaitano", "g3_kaitano_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_wilberforce",
    data: {"name": "Wilberforce Kaitano", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_kaitano", "g3_kaitano_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_faith",
    data: {"name": "Faith Kaitano", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_kaitano", "g3_kaitano_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_rejoice",
    data: {"name": "Rejoice Kaitano", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_kaitano", "g3_kaitano_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_tafadzwa",
    data: {"name": "Tafadzwa Kaitano", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_kaitano", "g3_kaitano_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_sandra",
    data: {"name": "Sandra", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Sakina's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_maria", "g3_maria_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_rodias",
    data: {"name": "Rodias Sukai Muchenga", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_poda"], "spouses": [], "children": ["g4_fannie", "g4_peter"]}
  },
  {
    id: "g3_winnie",
    data: {"name": "Winnie Muchenga", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_poda"], "spouses": [], "children": ["g4_brighton_winnie"]}
  },
  {
    id: "g3_hwanetsa",
    data: {"name": "Hwanetsa Esther Muchenga", "nickname": "Mai Lucia", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_poda"], "spouses": ["g3_kugarika"], "children": ["g4_lucia", "g4_collen", "g4_losan", "g4_fungai"]}
  },
  {
    id: "g3_yeukai",
    data: {"name": "Yeukai Muchenga", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 3, "branch": "Poda's Line", "location": "", "notes": ""},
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
    data: {"name": "Kugarika", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 3, "branch": "Poda's Line", "location": "", "notes": "Husband of Hwanetsa Esther Muchenga (Mai Lucia)."},
    rels: {"parents": [], "spouses": ["g3_hwanetsa"], "children": ["g4_lucia", "g4_collen", "g4_losan", "g4_fungai"]}
  },
  {
    id: "g4_lucia",
    data: {"name": "Lucia Kugarika", "nickname": "", "gender": "F", "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_hwanetsa", "g3_kugarika"], "spouses": [], "children": []}
  },
  {
    id: "g4_collen",
    data: {"name": "Collen Kugarika", "nickname": "", "gender": "M", "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_hwanetsa", "g3_kugarika"], "spouses": [], "children": []}
  },
  {
    id: "g4_losan",
    data: {"name": "Losan Kugarika", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_hwanetsa", "g3_kugarika"], "spouses": [], "children": []}
  },
  {
    id: "g4_fungai",
    data: {"name": "Fungai Kugarika", "nickname": "", "gender": null, "deceased": false, "side": "paternal", "generation": 4, "branch": "Poda's Line", "location": "", "notes": ""},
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
  },
  {
    id: "g0_chimvuri_father",
    data: {"name": "Father (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 0, "branch": "Chimvuri Roots", "location": "", "notes": "Father of Sekuru Chimvuri (Chimupepe), Machipisa, Zhirimita and one more child. His name isn't recorded; he is here so the brothers and sisters link together. Their birth order isn't known."},
    rels: {"parents": [], "spouses": [], "children": ["g1_chimvuri", "g1_machipisa", "g1_zhirimita", "g1_chimvuri_sibling"]}
  },
  {
    id: "g1_chimvuri",
    data: {"name": "Sekuru Chimvuri", "nickname": "Chimupepe", "gender": "M", "deceased": true, "side": "maternal", "generation": 1, "branch": "Chimvuri Roots", "location": "", "notes": "Patriarch of the Chimvuri (maternal) lineage and father of Jane Chimvuri. Had 3 siblings including Machipisa, Zhirimita, and another sibling."},
    rels: {"parents": ["g0_chimvuri_father"], "spouses": ["g1_kutsenga"], "children": ["g2_amai_mai_dori", "g2_chinai", "g2_jane", "g2_barbra", "g2_selina", "g2_elson", "g2_loveness", "g2_chimvuri_child8", "g2_chimvuri_child9", "g2_bob", "g2_chimvuri_child11", "g2_chimvuri_child12"]}
  },
  {
    id: "g1_kutsenga",
    data: {"name": "Gogo Kutsenga", "nickname": "", "gender": "F", "deceased": true, "side": "maternal", "generation": 1, "branch": "Chimvuri Roots", "location": "", "notes": "Wife of Sekuru Chimvuri (Chimupepe) and mother of their 12 children. Had a sister, Chinyenye."},
    rels: {"parents": [], "spouses": ["g1_chimvuri"], "children": ["g2_amai_mai_dori", "g2_chinai", "g2_jane", "g2_barbra", "g2_selina", "g2_elson", "g2_loveness", "g2_chimvuri_child8", "g2_chimvuri_child9", "g2_bob", "g2_chimvuri_child11", "g2_chimvuri_child12"]}
  },
  {
    id: "g1_machipisa",
    data: {"name": "Machipisa Chimvuri", "nickname": "", "gender": "M", "deceased": true, "side": "maternal", "generation": 1, "branch": "Machipisa's Line", "location": "", "notes": "Brother of Sekuru Chimvuri (Chimupepe). Married Chinyenye, sister of Gogo Kutsenga."},
    rels: {"parents": ["g0_chimvuri_father"], "spouses": ["g1_chinyenye"], "children": ["g2_naison", "g2_mai_dadi", "g2_farai", "g2_dudzai", "g2_pera", "g2_kudakwashe"]}
  },
  {
    id: "g1_chinyenye",
    data: {"name": "Chinyenye", "nickname": "", "gender": "F", "deceased": true, "side": "maternal", "generation": 1, "branch": "Machipisa's Line", "location": "", "notes": "Gogo Kutsenga's sister and wife of Machipisa Chimvuri."},
    rels: {"parents": [], "spouses": ["g1_machipisa"], "children": ["g2_naison", "g2_mai_dadi", "g2_farai", "g2_dudzai", "g2_pera", "g2_kudakwashe", "g2_causemore"]}
  },
  {
    id: "g1_zhirimita",
    data: {"name": "Zhirimita Chimvuri", "nickname": "", "gender": "F", "deceased": true, "side": "maternal", "generation": 1, "branch": "Zhirimita's Line", "location": "", "notes": "Sister of Sekuru Chimvuri (Chimupepe)."},
    rels: {"parents": ["g0_chimvuri_father"], "spouses": ["g1_chavhungama"], "children": ["g2_dr_chavhungama", "g2_zhirimita_child2", "g2_mai_stella", "g2_sekuru_tom", "g2_zhirimita_son5"]}
  },
  {
    id: "g1_chavhungama",
    data: {"name": "Chavhungama", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 1, "branch": "Zhirimita's Line", "location": "", "notes": "Husband of Zhirimita Chimvuri. Had a sister, Gogo Ferenenga."},
    rels: {"parents": [], "spouses": ["g1_zhirimita"], "children": ["g2_dr_chavhungama", "g2_zhirimita_child2", "g2_mai_stella", "g2_sekuru_tom", "g2_zhirimita_son5"]}
  },
  {
    id: "g1_chimvuri_sibling",
    data: {"name": "Sibling (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 1, "branch": "Chimvuri Roots", "location": "", "notes": "The third sibling of Sekuru Chimvuri (Chimupepe), besides Machipisa and Zhirimita."},
    rels: {"parents": ["g0_chimvuri_father"], "spouses": [], "children": []}
  },
  {
    id: "g2_amai_mai_dori",
    data: {"name": "Amai va Mai Dori", "nickname": "", "gender": "F", "deceased": true, "side": "maternal", "generation": 2, "branch": "Amai va Mai Dori's Line", "location": "", "notes": "Firstborn of Sekuru Chimvuri and Gogo Kutsenga. Her own name isn't recorded; she is known as the mother of Mai Dori (Ekenia)."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": ["g2_amai_mai_dori_sp"], "children": ["g3_steven_john", "g3_ekenia"]}
  },
  {
    id: "g2_amai_mai_dori_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "M", "deceased": true, "side": "maternal", "generation": 2, "branch": "Amai va Mai Dori's Line", "location": "", "notes": "Husband of Amai va Mai Dori."},
    rels: {"parents": [], "spouses": ["g2_amai_mai_dori"], "children": ["g3_steven_john", "g3_ekenia"]}
  },
  {
    id: "g2_chinai",
    data: {"name": "Chinai Chimvuri", "nickname": "Sekuru Chinai", "gender": "M", "deceased": true, "side": "maternal", "generation": 2, "branch": "Chinai's Line", "location": "", "notes": "Second-born of Sekuru Chimvuri and Gogo Kutsenga."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": ["g2_chinai_sp"], "children": ["g3_manyowa", "g3_irene_chimvuri", "g3_samuel_chimvuri", "g3_matita", "g3_grace_chimvuri", "g3_chinai_child6"]}
  },
  {
    id: "g2_chinai_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": true, "side": "maternal", "generation": 2, "branch": "Chinai's Line", "location": "", "notes": "Wife of Chinai Chimvuri (Sekuru Chinai)."},
    rels: {"parents": [], "spouses": ["g2_chinai"], "children": ["g3_manyowa", "g3_irene_chimvuri", "g3_samuel_chimvuri", "g3_matita", "g3_grace_chimvuri", "g3_chinai_child6"]}
  },
  {
    id: "g2_barbra",
    data: {"name": "Barbra Chimvuri", "nickname": "Gogo Nyakuro / Mai Nyakuro", "gender": "F", "deceased": true, "side": "maternal", "generation": 2, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": "Fourth-born of Sekuru Chimvuri and Gogo Kutsenga. She and Kasinamunda had 8 children."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": ["g2_kasinamunda"], "children": ["g3_samson_kasinamunda", "g3_tendai_anna", "g3_olivia_kasinamunda", "g3_revesai", "g3_fungai", "g3_tichaona", "g3_nyakuro_emerson", "g3_rose_kasinamunda"]}
  },
  {
    id: "g2_kasinamunda",
    data: {"name": "Kasinamunda", "nickname": "", "gender": "M", "deceased": true, "side": "maternal", "generation": 2, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": "Husband of Barbra Chimvuri; first name not recorded."},
    rels: {"parents": [], "spouses": ["g2_barbra"], "children": ["g3_samson_kasinamunda", "g3_tendai_anna", "g3_olivia_kasinamunda", "g3_revesai", "g3_fungai", "g3_tichaona", "g3_nyakuro_emerson", "g3_rose_kasinamunda"]}
  },
  {
    id: "g2_selina",
    data: {"name": "Selina Chimvuri", "nickname": "Gogo Mai Raphael", "gender": "F", "deceased": true, "side": "maternal", "generation": 2, "branch": "Chimvuri Roots", "location": "Guruve", "notes": "Fifth-born of Sekuru Chimvuri and Gogo Kutsenga."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": [], "children": []}
  },
  {
    id: "g2_elson",
    data: {"name": "Elson Chimvuri", "nickname": "Sekuru Elson", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Chimvuri Roots", "location": "", "notes": "Sixth-born of Sekuru Chimvuri and Gogo Kutsenga."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": [], "children": []}
  },
  {
    id: "g2_loveness",
    data: {"name": "Loveness Chimvuri", "nickname": "Gogo Mudzingwa", "gender": "F", "deceased": true, "side": "maternal", "generation": 2, "branch": "Loveness's Line (Mudzingwa)", "location": "", "notes": "Seventh-born of Sekuru Chimvuri and Gogo Kutsenga. Married John Mudzingwa, and after John passed away, his brother Philemon Mudzingwa (kugara nhaka). Her seven children are John's."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": ["g2_john_mudzingwa", "g2_philemon_mudzingwa"], "children": ["g3_jesse_mudzingwa", "g3_lina", "g3_stembi", "g3_dumisani", "g3_prisca", "g3_sbongile", "g3_zandile"]}
  },
  {
    id: "g2_john_mudzingwa",
    data: {"name": "John Mudzingwa", "nickname": "", "gender": "M", "deceased": true, "side": "maternal", "generation": 2, "branch": "Loveness's Line (Mudzingwa)", "location": "", "notes": "First husband of Loveness Chimvuri and father of her seven children."},
    rels: {"parents": [], "spouses": ["g2_loveness"], "children": ["g3_jesse_mudzingwa", "g3_lina", "g3_stembi", "g3_dumisani", "g3_prisca", "g3_sbongile", "g3_zandile"]}
  },
  {
    id: "g2_philemon_mudzingwa",
    data: {"name": "Philemon Mudzingwa", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Loveness's Line (Mudzingwa)", "location": "", "notes": "Brother to John Mudzingwa; married Loveness after John passed away; had his own children from a prior relationship including a son named John, and had no children with Loveness"},
    rels: {"parents": [], "spouses": ["g2_loveness"], "children": []}
  },
  {
    id: "g2_chimvuri_child8",
    data: {"name": "Child 8 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 2, "branch": "Chimvuri Roots", "location": "", "notes": "8th-born child of Sekuru Chimvuri and Gogo Kutsenga."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": [], "children": []}
  },
  {
    id: "g2_chimvuri_child9",
    data: {"name": "Child 9 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 2, "branch": "Chimvuri Roots", "location": "", "notes": "9th-born child of Sekuru Chimvuri and Gogo Kutsenga."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": [], "children": []}
  },
  {
    id: "g2_bob",
    data: {"name": "Bob Chimvuri", "nickname": "Sekuru Bob 10", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Chimvuri Roots", "location": "", "notes": "Nicknamed Bob 10 as the 10th born in the family"},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": [], "children": []}
  },
  {
    id: "g2_chimvuri_child11",
    data: {"name": "Child 11 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 2, "branch": "Chimvuri Roots", "location": "", "notes": "11th-born child of Sekuru Chimvuri and Gogo Kutsenga."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": [], "children": []}
  },
  {
    id: "g2_chimvuri_child12",
    data: {"name": "Child 12 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 2, "branch": "Chimvuri Roots", "location": "", "notes": "12th-born child of Sekuru Chimvuri and Gogo Kutsenga."},
    rels: {"parents": ["g1_chimvuri", "g1_kutsenga"], "spouses": [], "children": []}
  },
  {
    id: "g2_naison",
    data: {"name": "Naison Chimvuri", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_machipisa", "g1_chinyenye"], "spouses": [], "children": []}
  },
  {
    id: "g2_mai_dadi",
    data: {"name": "Mai Dadi Chimvuri", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 2, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_machipisa", "g1_chinyenye"], "spouses": [], "children": []}
  },
  {
    id: "g2_farai",
    data: {"name": "Farai Chimvuri", "nickname": "Gogo Chindove", "gender": "F", "deceased": false, "side": "maternal", "generation": 2, "branch": "Machipisa's Line", "location": "", "notes": "Married Samuel Chindove; they had 7 children."},
    rels: {"parents": ["g1_machipisa", "g1_chinyenye"], "spouses": ["g2_samuel_chindove"], "children": ["g3_jimmy_chindove", "g3_stanley_chindove", "g3_sheila_chindove", "g3_albert_chindove", "g3_andrew_chindove", "g3_malvin_chindove", "g3_kareb_chindove"]}
  },
  {
    id: "g2_samuel_chindove",
    data: {"name": "Samuel Chindove", "nickname": "", "gender": "M", "deceased": true, "side": "maternal", "generation": 2, "branch": "Machipisa's Line", "location": "", "notes": "Husband of Farai Chimvuri (Gogo Chindove)."},
    rels: {"parents": [], "spouses": ["g2_farai"], "children": ["g3_jimmy_chindove", "g3_stanley_chindove", "g3_sheila_chindove", "g3_albert_chindove", "g3_andrew_chindove", "g3_malvin_chindove", "g3_kareb_chindove"]}
  },
  {
    id: "g2_dudzai",
    data: {"name": "Dudzai Chimvuri", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 2, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_machipisa", "g1_chinyenye"], "spouses": [], "children": []}
  },
  {
    id: "g2_pera",
    data: {"name": "Pera Chimvuri", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 2, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_machipisa", "g1_chinyenye"], "spouses": [], "children": []}
  },
  {
    id: "g2_kudakwashe",
    data: {"name": "Kudakwashe Chimvuri", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_machipisa", "g1_chinyenye"], "spouses": [], "children": []}
  },
  {
    id: "g2_causemore",
    data: {"name": "Causemore Trouble", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Machipisa's Line", "location": "", "notes": "Stepson. Listed as Machipisa Chimvuri's stepson, so he is linked to Chinyenye only (his surname suggests a different father). If he was Machipisa's son from another relationship, move the link to Machipisa."},
    rels: {"parents": ["g1_chinyenye"], "spouses": [], "children": []}
  },
  {
    id: "g3_jimmy_chindove",
    data: {"name": "Jimmy Chindove", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_farai", "g2_samuel_chindove"], "spouses": [], "children": []}
  },
  {
    id: "g3_stanley_chindove",
    data: {"name": "Stanley Chindove", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_farai", "g2_samuel_chindove"], "spouses": [], "children": []}
  },
  {
    id: "g3_sheila_chindove",
    data: {"name": "Sheila Chindove", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_farai", "g2_samuel_chindove"], "spouses": [], "children": []}
  },
  {
    id: "g3_albert_chindove",
    data: {"name": "Albert Chindove", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_farai", "g2_samuel_chindove"], "spouses": [], "children": []}
  },
  {
    id: "g3_andrew_chindove",
    data: {"name": "Andrew Chindowe", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Machipisa's Line", "location": "", "notes": "Spelled \"Chindowe\" in the family record."},
    rels: {"parents": ["g2_farai", "g2_samuel_chindove"], "spouses": [], "children": []}
  },
  {
    id: "g3_malvin_chindove",
    data: {"name": "Malvin Chindove", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_farai", "g2_samuel_chindove"], "spouses": [], "children": []}
  },
  {
    id: "g3_kareb_chindove",
    data: {"name": "Karen Chindove", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Machipisa's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_farai", "g2_samuel_chindove"], "spouses": [], "children": []}
  },
  {
    id: "g2_dr_chavhungama",
    data: {"name": "Dr Chavhungama", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 2, "branch": "Zhirimita's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_zhirimita", "g1_chavhungama"], "spouses": [], "children": []}
  },
  {
    id: "g2_zhirimita_child2",
    data: {"name": "Child (Name Unknown)", "nickname": "Teacher in Glenview", "gender": null, "deceased": false, "side": "maternal", "generation": 2, "branch": "Zhirimita's Line", "location": "Glenview", "notes": "A teacher in Glenview."},
    rels: {"parents": ["g1_zhirimita", "g1_chavhungama"], "spouses": [], "children": []}
  },
  {
    id: "g2_mai_stella",
    data: {"name": "Mai Stella", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 2, "branch": "Zhirimita's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_zhirimita", "g1_chavhungama"], "spouses": [], "children": []}
  },
  {
    id: "g2_sekuru_tom",
    data: {"name": "Sekuru Tom", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Zhirimita's Line", "location": "", "notes": ""},
    rels: {"parents": ["g1_zhirimita", "g1_chavhungama"], "spouses": [], "children": []}
  },
  {
    id: "g2_zhirimita_son5",
    data: {"name": "Son (Name Unknown)", "nickname": "Sekuru vekuChinhoyi", "gender": "M", "deceased": false, "side": "maternal", "generation": 2, "branch": "Zhirimita's Line", "location": "Chinhoyi", "notes": "Known as Sekuru vekuChinhoyi."},
    rels: {"parents": ["g1_zhirimita", "g1_chavhungama"], "spouses": [], "children": []}
  },
  {
    id: "g3_steven_john",
    data: {"name": "Steven John", "nickname": "Ntsomba", "gender": "M", "deceased": true, "side": "maternal", "generation": 3, "branch": "Amai va Mai Dori's Line", "location": "", "notes": "He and his wife had 4 children."},
    rels: {"parents": ["g2_amai_mai_dori", "g2_amai_mai_dori_sp"], "spouses": ["g3_steven_john_sp"], "children": ["g4_jesse_steven", "g4_steven_john_child2", "g4_steven_john_child3", "g4_steven_john_child4"]}
  },
  {
    id: "g3_steven_john_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Amai va Mai Dori's Line", "location": "", "notes": "Wife of Steven John (Ntsomba)."},
    rels: {"parents": [], "spouses": ["g3_steven_john"], "children": ["g4_jesse_steven", "g4_steven_john_child2", "g4_steven_john_child3", "g4_steven_john_child4"]}
  },
  {
    id: "g3_ekenia",
    data: {"name": "Ekenia", "nickname": "Mai Dori", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Amai va Mai Dori's Line", "location": "", "notes": "Married into the Mateaus family; they had 6 children."},
    rels: {"parents": ["g2_amai_mai_dori", "g2_amai_mai_dori_sp"], "spouses": ["g3_mateaus"], "children": ["g4_dorothy_mateaus", "g4_catherine_mateaus", "g4_gloria", "g4_ekenia_child4", "g4_ekenia_child5", "g4_ekenia_child6"]}
  },
  {
    id: "g3_mateaus",
    data: {"name": "Mateaus", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Amai va Mai Dori's Line", "location": "", "notes": "Ekenia's husband, from the Mateaus family; first name not recorded."},
    rels: {"parents": [], "spouses": ["g3_ekenia"], "children": ["g4_dorothy_mateaus", "g4_catherine_mateaus", "g4_gloria", "g4_ekenia_child4", "g4_ekenia_child5", "g4_ekenia_child6"]}
  },
  {
    id: "g4_jesse_steven",
    data: {"name": "Jesse", "nickname": "Mai MaTwins", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Amai va Mai Dori's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_steven_john", "g3_steven_john_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_steven_john_child2",
    data: {"name": "Child 2 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Amai va Mai Dori's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_steven_john", "g3_steven_john_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_steven_john_child3",
    data: {"name": "Child 3 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Amai va Mai Dori's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_steven_john", "g3_steven_john_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_steven_john_child4",
    data: {"name": "Child 4 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Amai va Mai Dori's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_steven_john", "g3_steven_john_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_dorothy_mateaus",
    data: {"name": "Dorothy", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Amai va Mai Dori's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_ekenia", "g3_mateaus"], "spouses": [], "children": []}
  },
  {
    id: "g4_catherine_mateaus",
    data: {"name": "Catherine", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Amai va Mai Dori's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_ekenia", "g3_mateaus"], "spouses": [], "children": []}
  },
  {
    id: "g4_gloria",
    data: {"name": "Gloria", "nickname": "Mai Chibwe", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Amai va Mai Dori's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_ekenia", "g3_mateaus"], "spouses": [], "children": []}
  },
  {
    id: "g4_ekenia_child4",
    data: {"name": "Child 4 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Amai va Mai Dori's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_ekenia", "g3_mateaus"], "spouses": [], "children": []}
  },
  {
    id: "g4_ekenia_child5",
    data: {"name": "Child 5 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Amai va Mai Dori's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_ekenia", "g3_mateaus"], "spouses": [], "children": []}
  },
  {
    id: "g4_ekenia_child6",
    data: {"name": "Child 6 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Amai va Mai Dori's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_ekenia", "g3_mateaus"], "spouses": [], "children": []}
  },
  {
    id: "g3_manyowa",
    data: {"name": "Manyowa Chimvuri", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_chinai", "g2_chinai_sp"], "spouses": ["g3_manyowa_sp"], "children": ["g4_tawanda_chimvuri", "g4_memory_chimvuri"]}
  },
  {
    id: "g3_manyowa_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Chinai's Line", "location": "", "notes": "Wife of Manyowa Chimvuri."},
    rels: {"parents": [], "spouses": ["g3_manyowa"], "children": ["g4_tawanda_chimvuri", "g4_memory_chimvuri"]}
  },
  {
    id: "g3_irene_chimvuri",
    data: {"name": "Irene Chimvuri", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_chinai", "g2_chinai_sp"], "spouses": ["g3_irene_chimvuri_sp"], "children": ["g4_tsitsi_irene", "g4_tadiwa_irene"]}
  },
  {
    id: "g3_irene_chimvuri_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Chinai's Line", "location": "", "notes": "Husband of Irene Chimvuri."},
    rels: {"parents": [], "spouses": ["g3_irene_chimvuri"], "children": ["g4_tsitsi_irene", "g4_tadiwa_irene"]}
  },
  {
    id: "g3_samuel_chimvuri",
    data: {"name": "Samuel Chimvuri", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_chinai", "g2_chinai_sp"], "spouses": ["g3_samuel_chimvuri_sp"], "children": ["g4_samuel_junior", "g4_irene_samuel"]}
  },
  {
    id: "g3_samuel_chimvuri_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Chinai's Line", "location": "", "notes": "Wife of Samuel Chimvuri."},
    rels: {"parents": [], "spouses": ["g3_samuel_chimvuri"], "children": ["g4_samuel_junior", "g4_irene_samuel"]}
  },
  {
    id: "g3_matita",
    data: {"name": "Matita Chimvuri", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_chinai", "g2_chinai_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_grace_chimvuri",
    data: {"name": "Grace Chimvuri", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_chinai", "g2_chinai_sp"], "spouses": ["g3_grace_chimvuri_sp"], "children": ["g4_aaron"]}
  },
  {
    id: "g3_grace_chimvuri_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Chinai's Line", "location": "", "notes": "Husband of Grace Chimvuri."},
    rels: {"parents": [], "spouses": ["g3_grace_chimvuri"], "children": ["g4_aaron"]}
  },
  {
    id: "g3_chinai_child6",
    data: {"name": "Child 6 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 3, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g2_chinai", "g2_chinai_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_tawanda_chimvuri",
    data: {"name": "Tawanda Chimvuri", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_manyowa", "g3_manyowa_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_memory_chimvuri",
    data: {"name": "Memory Chimvuri", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_manyowa", "g3_manyowa_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_tsitsi_irene",
    data: {"name": "Tsitsi", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_irene_chimvuri", "g3_irene_chimvuri_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_tadiwa_irene",
    data: {"name": "Tadiwa", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_irene_chimvuri", "g3_irene_chimvuri_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_samuel_junior",
    data: {"name": "Samuel Junior Chimvuri", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 4, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_samuel_chimvuri", "g3_samuel_chimvuri_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_irene_samuel",
    data: {"name": "Irene Chimvuri", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_samuel_chimvuri", "g3_samuel_chimvuri_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_aaron",
    data: {"name": "Aaron", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Chinai's Line", "location": "", "notes": ""},
    rels: {"parents": ["g3_grace_chimvuri", "g3_grace_chimvuri_sp"], "spouses": [], "children": []}
  },
  {
    id: "g3_samson_kasinamunda",
    data: {"name": "Samson Kasinamunda", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g2_barbra", "g2_kasinamunda"], "spouses": [], "children": []}
  },
  {
    id: "g3_tendai_anna",
    data: {"name": "Tendai Anna Kasinamunda", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g2_barbra", "g2_kasinamunda"], "spouses": ["g3_zuze"], "children": ["g4_florence_zuze", "g4_jimmy_zuze", "g4_hazvinei_zuze", "g4_stewart_zuze"]}
  },
  {
    id: "g3_zuze",
    data: {"name": "Zuze", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": "Husband of Tendai Anna Kasinamunda; first name not recorded."},
    rels: {"parents": [], "spouses": ["g3_tendai_anna"], "children": ["g4_florence_zuze", "g4_jimmy_zuze", "g4_hazvinei_zuze", "g4_stewart_zuze"]}
  },
  {
    id: "g3_olivia_kasinamunda",
    data: {"name": "Olivia Kasinamunda", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g2_barbra", "g2_kasinamunda"], "spouses": [], "children": []}
  },
  {
    id: "g3_revesai",
    data: {"name": "Revesai Clara Kasinamunda", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": "She and Chateta had 4 children."},
    rels: {"parents": ["g2_barbra", "g2_kasinamunda"], "spouses": ["g3_chateta"], "children": ["g4_edo_kasinamunda", "g4_nkomo_chateta", "g4_karizhe_chateta", "g4_chateta_child4"]}
  },
  {
    id: "g3_chateta",
    data: {"name": "Chateta", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": "Husband of Revesai Clara Kasinamunda; first name not recorded."},
    rels: {"parents": [], "spouses": ["g3_revesai"], "children": ["g4_edo_kasinamunda", "g4_nkomo_chateta", "g4_karizhe_chateta", "g4_chateta_child4"]}
  },
  {
    id: "g3_fungai",
    data: {"name": "Fungai Albertina Kasinamunda", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g2_barbra", "g2_kasinamunda"], "spouses": ["g3_bote"], "children": ["g4_norma_bote", "g4_shaiko_bote", "g4_marshal_bote", "g4_fadzai_bote"]}
  },
  {
    id: "g3_bote",
    data: {"name": "Bote", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": "Husband of Fungai Albertina Kasinamunda; first name not recorded."},
    rels: {"parents": [], "spouses": ["g3_fungai"], "children": ["g4_norma_bote", "g4_shaiko_bote", "g4_marshal_bote", "g4_fadzai_bote"]}
  },
  {
    id: "g3_tichaona",
    data: {"name": "Tichaona Rowson Kasinamunda", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g2_barbra", "g2_kasinamunda"], "spouses": [], "children": []}
  },
  {
    id: "g3_nyakuro_emerson",
    data: {"name": "Nyakuro Emerson Kasinamunda", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g2_barbra", "g2_kasinamunda"], "spouses": [], "children": []}
  },
  {
    id: "g3_rose_kasinamunda",
    data: {"name": "Rose Kasinamunda", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g2_barbra", "g2_kasinamunda"], "spouses": ["g3_chingodza"], "children": ["g4_charles_chari", "g4_oscar_chingodza"]}
  },
  {
    id: "g3_chingodza",
    data: {"name": "Chingodza", "nickname": "", "gender": "M", "deceased": false, "side": "maternal", "generation": 3, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": "Husband of Rose Kasinamunda; first name not recorded."},
    rels: {"parents": [], "spouses": ["g3_rose_kasinamunda"], "children": ["g4_charles_chari", "g4_oscar_chingodza"]}
  },
  {
    id: "g4_florence_zuze",
    data: {"name": "Florence Zuze", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_tendai_anna", "g3_zuze"], "spouses": [], "children": []}
  },
  {
    id: "g4_jimmy_zuze",
    data: {"name": "Jimmy Zuze", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_tendai_anna", "g3_zuze"], "spouses": [], "children": []}
  },
  {
    id: "g4_hazvinei_zuze",
    data: {"name": "Hazvinei Zuze", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_tendai_anna", "g3_zuze"], "spouses": [], "children": []}
  },
  {
    id: "g4_stewart_zuze",
    data: {"name": "Stewart Zuze", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_tendai_anna", "g3_zuze"], "spouses": [], "children": []}
  },
  {
    id: "g4_edo_kasinamunda",
    data: {"name": "Edo Kasinamunda", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": "Uses maternal Kasinamunda surname"},
    rels: {"parents": ["g3_revesai", "g3_chateta"], "spouses": [], "children": []}
  },
  {
    id: "g4_nkomo_chateta",
    data: {"name": "Nkomo Chateta", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_revesai", "g3_chateta"], "spouses": [], "children": []}
  },
  {
    id: "g4_karizhe_chateta",
    data: {"name": "Karizhe Chateta", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_revesai", "g3_chateta"], "spouses": [], "children": []}
  },
  {
    id: "g4_chateta_child4",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": "Fourth child of Revesai Clara Kasinamunda and Chateta."},
    rels: {"parents": ["g3_revesai", "g3_chateta"], "spouses": [], "children": []}
  },
  {
    id: "g4_norma_bote",
    data: {"name": "Norma Bote", "nickname": "Mai Keith", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_fungai", "g3_bote"], "spouses": [], "children": []}
  },
  {
    id: "g4_shaiko_bote",
    data: {"name": "Shaiko Bote", "nickname": "Mai Jaden", "gender": "F", "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_fungai", "g3_bote"], "spouses": [], "children": []}
  },
  {
    id: "g4_marshal_bote",
    data: {"name": "Marshal Bote", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_fungai", "g3_bote"], "spouses": [], "children": []}
  },
  {
    id: "g4_fadzai_bote",
    data: {"name": "Fadzai Bote", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_fungai", "g3_bote"], "spouses": [], "children": []}
  },
  {
    id: "g4_charles_chari",
    data: {"name": "Charles Chari", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_rose_kasinamunda", "g3_chingodza"], "spouses": [], "children": []}
  },
  {
    id: "g4_oscar_chingodza",
    data: {"name": "Oscar", "nickname": "", "gender": null, "deceased": false, "side": "maternal", "generation": 4, "branch": "Barbra's Line (Kasinamunda)", "location": "", "notes": ""},
    rels: {"parents": ["g3_rose_kasinamunda", "g3_chingodza"], "spouses": [], "children": []}
  },
  {
    id: "g3_jesse_mudzingwa",
    data: {"name": "Jesse", "nickname": "", "gender": "F", "deceased": true, "side": "maternal", "generation": 3, "branch": "Loveness's Line (Mudzingwa)", "location": "", "notes": ""},
    rels: {"parents": ["g2_loveness", "g2_john_mudzingwa"], "spouses": [], "children": []}
  },
  {
    id: "g3_lina",
    data: {"name": "Lina", "nickname": "", "gender": "F", "deceased": true, "side": "maternal", "generation": 3, "branch": "Loveness's Line (Mudzingwa)", "location": "", "notes": ""},
    rels: {"parents": ["g2_loveness", "g2_john_mudzingwa"], "spouses": [], "children": []}
  },
  {
    id: "g3_stembi",
    data: {"name": "Stembi", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Loveness's Line (Mudzingwa)", "location": "", "notes": ""},
    rels: {"parents": ["g2_loveness", "g2_john_mudzingwa"], "spouses": [], "children": []}
  },
  {
    id: "g3_dumisani",
    data: {"name": "Dumisani", "nickname": "", "gender": "M", "deceased": true, "side": "maternal", "generation": 3, "branch": "Loveness's Line (Mudzingwa)", "location": "", "notes": ""},
    rels: {"parents": ["g2_loveness", "g2_john_mudzingwa"], "spouses": [], "children": []}
  },
  {
    id: "g3_prisca",
    data: {"name": "Prisca", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Loveness's Line (Mudzingwa)", "location": "", "notes": ""},
    rels: {"parents": ["g2_loveness", "g2_john_mudzingwa"], "spouses": [], "children": []}
  },
  {
    id: "g3_sbongile",
    data: {"name": "Sbongile", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Loveness's Line (Mudzingwa)", "location": "", "notes": ""},
    rels: {"parents": ["g2_loveness", "g2_john_mudzingwa"], "spouses": [], "children": []}
  },
  {
    id: "g3_zandile",
    data: {"name": "Zandile", "nickname": "", "gender": "F", "deceased": false, "side": "maternal", "generation": 3, "branch": "Loveness's Line (Mudzingwa)", "location": "", "notes": ""},
    rels: {"parents": ["g2_loveness", "g2_john_mudzingwa"], "spouses": [], "children": []}
  },
  {
    id: "g2_teekeshe",
    data: {"name": "Sekuru Teekeshe", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 2, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Father of Janet Duma."},
    rels: {"parents": [], "spouses": ["g2_amaphosa"], "children": ["g3_janet_duma"]}
  },
  {
    id: "g2_amaphosa",
    data: {"name": "Gogo Amaphosa", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 2, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Mother of Janet Duma. Wife of Sekuru Teekeshe."},
    rels: {"parents": [], "spouses": ["g2_teekeshe"], "children": ["g3_janet_duma"]}
  },
  {
    id: "g3_charles_matara",
    data: {"name": "Charles Tonderai Matara", "nickname": "", "gender": "M", "deceased": true, "side": "both", "generation": 3, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Founder of the Matara family. Husband of Janet Duma and father of six, including Stanley Pasipanodya Ngwadzai."},
    rels: {"parents": [], "spouses": ["g3_janet_duma"], "children": ["g4_shepherd_matara", "g4_stanley", "g4_chipo_matara", "g4_tendai_matara", "g4_viola_matara", "g4_allen_matara"]}
  },
  {
    id: "g3_janet_duma",
    data: {"name": "Janet Duma", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 3, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Wife of Charles Tonderai Matara. Daughter of Sekuru Teekeshe and Gogo Amaphosa."},
    rels: {"parents": ["g2_teekeshe", "g2_amaphosa"], "spouses": ["g3_charles_matara"], "children": ["g4_shepherd_matara", "g4_stanley", "g4_chipo_matara", "g4_tendai_matara", "g4_viola_matara", "g4_allen_matara"]}
  },
  {
    id: "g4_shepherd_matara",
    data: {"name": "Shepherd Itai Matara", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Firstborn of Charles Tonderai Matara and Janet Duma. Husband of Tambudzai Zvai."},
    rels: {"parents": ["g3_charles_matara", "g3_janet_duma"], "spouses": ["g4_tambudzai_zvai"], "children": ["g5_nicla_matara", "g5_hazel_matara", "g5_denis_matara"]}
  },
  {
    id: "g4_tambudzai_zvai",
    data: {"name": "Tambudzai Zvai", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Wife of Shepherd Itai Matara. Mother of Marshall and Munashe from an earlier union."},
    rels: {"parents": [], "spouses": ["g4_shepherd_matara"], "children": ["g5_marshall_zvai", "g5_munashe_zvai", "g5_nicla_matara", "g5_hazel_matara", "g5_denis_matara"]}
  },
  {
    id: "g5_marshall_zvai",
    data: {"name": "Marshall", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Tambudzai Zvai's child before marrying Shepherd Itai Matara"},
    rels: {"parents": ["g4_tambudzai_zvai"], "spouses": ["g5_marshall_zvai_sp"], "children": ["g6_marshall_zvai_child"]}
  },
  {
    id: "g5_marshall_zvai_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Partner of Marshall."},
    rels: {"parents": [], "spouses": ["g5_marshall_zvai"], "children": ["g6_marshall_zvai_child"]}
  },
  {
    id: "g6_marshall_zvai_child",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 6, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g5_marshall_zvai", "g5_marshall_zvai_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_munashe_zvai",
    data: {"name": "Munashe", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Tambudzai Zvai's child before marrying Shepherd Itai Matara"},
    rels: {"parents": ["g4_tambudzai_zvai"], "spouses": [], "children": []}
  },
  {
    id: "g5_nicla_matara",
    data: {"name": "Nicla Matara", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_shepherd_matara", "g4_tambudzai_zvai"], "spouses": ["g5_nicla_matara_sp"], "children": ["g6_nicla_matara_child"]}
  },
  {
    id: "g5_nicla_matara_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Partner of Nicla Matara."},
    rels: {"parents": [], "spouses": ["g5_nicla_matara"], "children": ["g6_nicla_matara_child"]}
  },
  {
    id: "g6_nicla_matara_child",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 6, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g5_nicla_matara", "g5_nicla_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_hazel_matara",
    data: {"name": "Hazel Matara", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_shepherd_matara", "g4_tambudzai_zvai"], "spouses": ["g5_hazel_matara_sp"], "children": ["g6_hazel_matara_child"]}
  },
  {
    id: "g5_hazel_matara_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Partner of Hazel Matara."},
    rels: {"parents": [], "spouses": ["g5_hazel_matara"], "children": ["g6_hazel_matara_child"]}
  },
  {
    id: "g6_hazel_matara_child",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 6, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g5_hazel_matara", "g5_hazel_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_denis_matara",
    data: {"name": "Denis Matara", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Also spelled Dennis Matara."},
    rels: {"parents": ["g4_shepherd_matara", "g4_tambudzai_zvai"], "spouses": ["g5_denis_matara_sp"], "children": ["g6_denis_matara_child"]}
  },
  {
    id: "g5_denis_matara_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Partner of Denis Matara."},
    rels: {"parents": [], "spouses": ["g5_denis_matara"], "children": ["g6_denis_matara_child"]}
  },
  {
    id: "g6_denis_matara_child",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 6, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g5_denis_matara", "g5_denis_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_chipo_matara",
    data: {"name": "Chipo Edison Matara", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Twin with Tendai Matara"},
    rels: {"parents": ["g3_charles_matara", "g3_janet_duma"], "spouses": ["g4_rachel_matiye"], "children": ["g5_delight_matara", "g5_alouis_matara", "g5_paidamoyo_matara", "g5_wendy_matara"]}
  },
  {
    id: "g4_rachel_matiye",
    data: {"name": "Rachel Matiye", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Wife of Chipo Edison Matara."},
    rels: {"parents": [], "spouses": ["g4_chipo_matara"], "children": ["g5_alouis_matara", "g5_paidamoyo_matara", "g5_wendy_matara"]}
  },
  {
    id: "g5_delight_matara",
    data: {"name": "Delight Matara", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Chipo Edison Matara's child before marrying Rachel Matiye"},
    rels: {"parents": ["g4_chipo_matara"], "spouses": ["g5_delight_matara_sp"], "children": ["g6_delight_matara_child"]}
  },
  {
    id: "g5_delight_matara_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Partner of Delight Matara."},
    rels: {"parents": [], "spouses": ["g5_delight_matara"], "children": ["g6_delight_matara_child"]}
  },
  {
    id: "g6_delight_matara_child",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 6, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g5_delight_matara", "g5_delight_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_alouis_matara",
    data: {"name": "Alouis Matara", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_chipo_matara", "g4_rachel_matiye"], "spouses": ["g5_alouis_matara_sp"], "children": ["g6_alouis_matara_child"]}
  },
  {
    id: "g5_alouis_matara_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Partner of Alouis Matara."},
    rels: {"parents": [], "spouses": ["g5_alouis_matara"], "children": ["g6_alouis_matara_child"]}
  },
  {
    id: "g6_alouis_matara_child",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 6, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g5_alouis_matara", "g5_alouis_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_paidamoyo_matara",
    data: {"name": "Paidamoyo Matara", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_chipo_matara", "g4_rachel_matiye"], "spouses": [], "children": []}
  },
  {
    id: "g5_wendy_matara",
    data: {"name": "Wendy Matara", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_chipo_matara", "g4_rachel_matiye"], "spouses": [], "children": []}
  },
  {
    id: "g4_tendai_matara",
    data: {"name": "Tendai Matara", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Twin with Chipo Edison Matara"},
    rels: {"parents": ["g3_charles_matara", "g3_janet_duma"], "spouses": ["g4_tendai_matara_sp"], "children": ["g5_tendai_matara_jnr", "g5_hazvinei_matara", "g5_simbarashe_matara", "g5_olinda_matara", "g5_tendai_matara_child5", "g5_tendai_matara_child6"]}
  },
  {
    id: "g4_tendai_matara_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Wife of Tendai Matara."},
    rels: {"parents": [], "spouses": ["g4_tendai_matara"], "children": ["g5_tendai_matara_jnr", "g5_hazvinei_matara", "g5_simbarashe_matara", "g5_olinda_matara", "g5_tendai_matara_child5", "g5_tendai_matara_child6"]}
  },
  {
    id: "g5_tendai_matara_jnr",
    data: {"name": "Tendai Matara (Jnr)", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_tendai_matara", "g4_tendai_matara_sp"], "spouses": ["g5_tendai_matara_jnr_sp"], "children": ["g6_tendai_matara_jnr_child"]}
  },
  {
    id: "g5_tendai_matara_jnr_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Partner of Tendai Matara (Jnr)."},
    rels: {"parents": [], "spouses": ["g5_tendai_matara_jnr"], "children": ["g6_tendai_matara_jnr_child"]}
  },
  {
    id: "g6_tendai_matara_jnr_child",
    data: {"name": "Child (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 6, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g5_tendai_matara_jnr", "g5_tendai_matara_jnr_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_hazvinei_matara",
    data: {"name": "Hazvinei Matara", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_tendai_matara", "g4_tendai_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_simbarashe_matara",
    data: {"name": "Simbarashe Matara", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_tendai_matara", "g4_tendai_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_olinda_matara",
    data: {"name": "Olinda Matara", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_tendai_matara", "g4_tendai_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_tendai_matara_child5",
    data: {"name": "Child 5 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_tendai_matara", "g4_tendai_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_tendai_matara_child6",
    data: {"name": "Child 6 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_tendai_matara", "g4_tendai_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_viola_matara",
    data: {"name": "Viola Matara", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g3_charles_matara", "g3_janet_duma"], "spouses": ["g4_viola_matara_sp"], "children": ["g5_viola_matara_child1", "g5_viola_matara_child2"]}
  },
  {
    id: "g4_viola_matara_sp",
    data: {"name": "Spouse (Name Unknown)", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Husband of Viola Matara."},
    rels: {"parents": [], "spouses": ["g4_viola_matara"], "children": ["g5_viola_matara_child1", "g5_viola_matara_child2"]}
  },
  {
    id: "g5_viola_matara_child1",
    data: {"name": "Child 1 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_viola_matara", "g4_viola_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g5_viola_matara_child2",
    data: {"name": "Child 2 (Name Unknown)", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_viola_matara", "g4_viola_matara_sp"], "spouses": [], "children": []}
  },
  {
    id: "g4_allen_matara",
    data: {"name": "Allen Matara", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 4, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g3_charles_matara", "g3_janet_duma"], "spouses": ["g4_mazwi_gochera"], "children": ["g5_nyasha_matara", "g5_shona_matara", "g5_mudiwa_matara", "g5_flynn_matara"]}
  },
  {
    id: "g4_mazwi_gochera",
    data: {"name": "Mazwi Gochera", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 4, "branch": "Matara / Ngwadzai Family", "location": "", "notes": "Wife of Allen Matara."},
    rels: {"parents": [], "spouses": ["g4_allen_matara"], "children": ["g5_nyasha_matara", "g5_shona_matara", "g5_mudiwa_matara", "g5_flynn_matara"]}
  },
  {
    id: "g5_nyasha_matara",
    data: {"name": "Nyasha Matara", "nickname": "", "gender": "F", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_allen_matara", "g4_mazwi_gochera"], "spouses": [], "children": []}
  },
  {
    id: "g5_shona_matara",
    data: {"name": "Shona Matara", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_allen_matara", "g4_mazwi_gochera"], "spouses": [], "children": []}
  },
  {
    id: "g5_mudiwa_matara",
    data: {"name": "Mudiwa Matara", "nickname": "", "gender": "M", "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_allen_matara", "g4_mazwi_gochera"], "spouses": [], "children": []}
  },
  {
    id: "g5_flynn_matara",
    data: {"name": "Flynn Matara", "nickname": "", "gender": null, "deceased": false, "side": "both", "generation": 5, "branch": "Matara / Ngwadzai Family", "location": "", "notes": ""},
    rels: {"parents": ["g4_allen_matara", "g4_mazwi_gochera"], "spouses": [], "children": []}
  }
];
