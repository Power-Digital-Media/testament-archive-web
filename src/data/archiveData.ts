export type EpistemicTierId =
  | "VERIFIED"
  | "STRONGLY_SUPPORTED"
  | "DEBATED"
  | "PLAUSIBLE_HYPOTHESIS"
  | "UNKNOWN";

export interface EpistemicTier {
  id: EpistemicTierId;
  label: string;
  shortCode: string;
  definition: string;
  exampleInEp01: string;
  badgeStyle: string;
}

export const EPISTEMIC_TIERS: EpistemicTier[] = [
  {
    id: "VERIFIED",
    label: "Verified Primary / Material",
    shortCode: "TIER I · VERIFIED",
    definition:
      "Directly attested in surviving ancient manuscripts, dated inscriptions, numismatic issues, or peer-reviewed stratigraphic excavations.",
    exampleInEp01:
      "Papyrus 46 (P.Mich.inv. 6238, c. AD 200) preserving 2 Cor 11:32–33; Peace Forest Caiaphas Ossuary (IAA 1990-596); Strabo 14.5.13 on Tarsus.",
    badgeStyle: "border-tier-verified/40 bg-tier-verified/10 text-tier-verified",
  },
  {
    id: "STRONGLY_SUPPORTED",
    label: "Strongly Supported",
    shortCode: "TIER II · STRONGLY SUPPORTED",
    definition:
      "Convergent historical or philological conclusion backed by multiple independent ancient witnesses and broad specialist consensus.",
    exampleInEp01:
      "Dual-naming formula in Acts 13:9 (Saulos ho kai Paulos); portable leatherworking sense of skēnopoios in John Chrysostom (PG 62.622) & Vindolanda tent archaeology.",
    badgeStyle: "border-tier-supported/40 bg-tier-supported/10 text-tier-supported",
  },
  {
    id: "DEBATED",
    label: "Actively Debated",
    shortCode: "TIER III · DEBATED",
    definition:
      "Legitimate scholarly disagreement where primary syntax or comparative evidence permits two or more serious readings—always presented side-by-side.",
    exampleInEp01:
      "Unpunctuated Greek syntax of Acts 22:3 (Jerusalem infancy vs. Tarsian boyhood); literal ballot vs. Koine moral-approval idiom (4 Macc 15:26) in Acts 26:10.",
    badgeStyle: "border-tier-debated/40 bg-tier-debated/10 text-tier-debated",
  },
  {
    id: "PLAUSIBLE_HYPOTHESIS",
    label: "Plausible Hypothesis",
    shortCode: "TIER IV · HYPOTHESIS",
    definition:
      "Historically coherent mechanism consistent with known Roman, Jewish, or provincial law, but lacking direct personal documentation for Saul's family.",
    exampleInEp01:
      "How Saul's ancestors acquired Roman citizenship (Pompeian/Sosian manumission per Philo Legat. 155 vs. Triumviral/Augustan viritane service grant in Cilicia).",
    badgeStyle: "border-tier-hypothesis/40 bg-tier-hypothesis/10 text-tier-hypothesis",
  },
  {
    id: "UNKNOWN",
    label: "Historically Unknown",
    shortCode: "TIER V · [UNKNOWN]",
    definition:
      "Unrecorded in surviving first-century evidence. Explicitly stamped [UNKNOWN] on screen rather than filled with pious legend or speculative drama.",
    exampleInEp01:
      "Names of Saul's parents, his father's occupation, family net worth, exact birth year, pre-conversion marital status, and his Roman praenomen & nomen gentile.",
    badgeStyle: "border-tier-unknown/40 bg-tier-unknown/10 text-tier-unknown",
  },
];

export type VaultCategory =
  | "ALL"
  | "PAPYRI"
  | "EPIGRAPHY_STONE"
  | "NUMISMATICS"
  | "ROMAN_LAW_CRAFT"
  | "RECONSTRUCTION";

export interface VaultArtifact {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<VaultCategory, "ALL">;
  dateLabel: string;
  collection: string;
  accession: string;
  imagePath: string;
  epistemicTier: EpistemicTierId;
  comparativeDisclosure: string | null;
  historicalContext: string;
  episodeUsage: string;
  licenseBadge: string;
  attributionLine: string;
}

export const VAULT_ARTIFACTS: VaultArtifact[] = [
  {
    id: "MS-P46-MICH-6238",
    title: "Papyrus 46 — 2 Corinthians 11:33",
    subtitle: "Earliest Surviving Pauline Codex Leaf Recounting the Damascus Basket Escape",
    category: "PAPYRI",
    dateLabel: "c. AD 175–225",
    collection: "University of Michigan Library Papyrus Collection",
    accession: "P.Mich.inv. 6238 · Fol. 71v (Scribal p. 142; span pp. 141–142)",
    imagePath: "/media/p46-umich-fol71v.webp",
    epistemicTier: "VERIFIED",
    comparativeDisclosure: null,
    historicalContext:
      "Copied within roughly a century and a half of Paul's lifetime, line 1 of scribal page 142 opens directly in Koine Greek: ΕΝ ϹΑΡΓΑΝΗ ΕΧΑΛΑϹΘΗΝ ΔΙΑ ΤΟΥ ΤΕΙΧΟΥϹ ('in a rope basket I was let down through the wall'), anchoring the Aretas IV chronological lock.",
    episodeUsage: "Episode 01 · SEQ H (Beat 23: Two-Stage Aretas IV Backward Chronology)",
    licenseBadge: "Public Domain Verified",
    attributionLine: "University of Michigan Library Papyrus Collection, P.Mich.inv. 6238 (Public Domain).",
  },
  {
    id: "MS-CODEX-VATICANUS-1209-3D",
    title: "Codex Vaticanus (Vat. gr. 1209 · MS B) — 3D Bound Vellum Codex",
    subtitle: "Fourth-Century Three-Column Greek Uncial Vellum Codex Preserving Acts 23:6 ('A Son of Pharisees')",
    category: "PAPYRI",
    dateLabel: "4th Century AD (c. AD 300–350)",
    collection: "Biblioteca Apostolica Vaticana (3D Material Conservation Study)",
    accession: "Vat. gr. 1209 · Gregory-Aland 03 (MS B)",
    imagePath: "/media/codex-vaticanus-3d.webp",
    epistemicTier: "VERIFIED",
    comparativeDisclosure: null,
    historicalContext:
      "Copied on fine nearly square (~27.5 × 27.5 cm) calfskin vellum quires in three 42-line columns of continuous Greek uncials, Codex Vaticanus (alongside P74 and Codex Sinaiticus) preserves the plural genitive υἱὸς Φαρισαίων ('a son of Pharisees') in Acts 23:6—attesting multi-generational Pharisaic devotion in Saul's lineage.",
    episodeUsage: "Episode 01 · SEQ C · Ch. 3 (Beat 07: Ancestral Pharisaic Lineage · 3D Relic Study)",
    licenseBadge: "Public Domain & Studio 3D",
    attributionLine: "Biblioteca Apostolica Vaticana (Vat. gr. 1209, Public Domain Facsimile); 3D bound codex model & PBR GLB by The Testament Archive Studio (Blender 5.2 Cycles AgX).",
  },
  {
    id: "ART-KOSHER-TORAH-SCROLL-AND-QUMRAN-TEFILLIN-3D",
    title: "Sinew-Stitched Kosher Torah Scroll (Shema) & Qumran 4-Chamber Tefillin — 3D Study",
    subtitle: "Second Temple Calfskin Klaf Scroll (Deut 6:4–9) & 4QPhyl-Type Four-Compartment Stitched Leather Phylactery",
    category: "ROMAN_LAW_CRAFT",
    dateLabel: "1st Century AD (Second Temple / Qumran 4QPhyl Material Parallel)",
    collection: "The Testament Archive — 3D Sacred Material Culture Collection",
    accession: "STUDIO-3D-CH04-4QPHYL-SHEMA",
    imagePath: "/media/kosher-torah-scroll-qumran-tefillin-3d.webp",
    epistemicTier: "VERIFIED",
    comparativeDisclosure:
      "3D Material Reconstruction Disclosure: Modeled after excavated 1st-century Qumran Cave 4 four-compartment stitched calfskin head tefillin capsules (4QPhyl) and kosher sinew-stitched (gid) Torah scroll sheets inscribed with unpointed consonantal Hebrew Deuteronomy 6:4–9 (Shema Yisrael).",
    historicalContext:
      "Demonstrates why finished kosher leatherworking (as opposed to raw-carcass tanning, bursi) was not merely compatible with strict Pharisaic purity, but indispensable to devout Second Temple Jewish worship itself.",
    episodeUsage: "Episode 01 · SEQ D · Ch. 4 (Beat 11: Kosher Leathercraft, Torah Scrolls & Tefillin)",
    licenseBadge: "Studio 3D Reconstruction",
    attributionLine: "3D kosher parchment scroll, Hebrew Shema calligraphy & 4QPhyl tefillin GLB by The Testament Archive Studio (Blender 5.2 Cycles AgX).",
  },
  {
    id: "ART-CAIAPHAS-OSSUARY",
    title: "Inscribed Ossuary of High Priest Caiaphas",
    subtitle: "Ornate Second Temple Chalkstone Bone Box Inscribed 'Yehosef bar Qayafa'",
    category: "EPIGRAPHY_STONE",
    dateLabel: "1st Century AD (Pre-AD 70)",
    collection: "Israel Antiquities Authority / Israel Museum, Jerusalem",
    accession: "IAA 1990-596 · CIIP I.1 No. 461",
    imagePath: "/media/caiaphas-ossuary-cc0.jpg",
    epistemicTier: "VERIFIED",
    comparativeDisclosure: null,
    historicalContext:
      "Discovered in a sealed burial cave in Jerusalem's Peace Forest in 1990 (published by Zvi Greenhut & Ronny Reich, 1992). Twice incised in Aramaic 'Yehosef bar Qayafa', linking directly to the high-priestly family of Joseph Caiaphas (AD 18–36).",
    episodeUsage: "Episode 01 · SEQ F & SEQ H (Beats 15 & 21: High-Priestly Jurisdiction)",
    licenseBadge: "CC0 1.0 Public Domain",
    attributionLine: "Israel Museum / IAA 1990-596; photograph released under CC0 1.0 Public Domain.",
  },
  {
    id: "ART-SOREG-WARNING",
    title: "Herodian Temple Soreg Warning Inscription",
    subtitle: "Greek Sanctuary Boundary Slab Warning Foreigners of Capital Exclusion",
    category: "EPIGRAPHY_STONE",
    dateLabel: "c. 20 BC – AD 70 (Herodian Temple)",
    collection: "Israel Museum Display Cast (Original: Istanbul Archaeology Museums Inv. 2419)",
    accession: "OGIS 598 · CIIP I.1 No. 2",
    imagePath: "/media/jerusalem-soreg-warning-ccby.jpg",
    epistemicTier: "VERIFIED",
    comparativeDisclosure:
      "Curatorial Disclosure: Photograph depicts the Israel Museum exhibition replica of the complete limestone block unearthed by Charles Clermont-Ganneau in 1871 (housed in the Istanbul Archaeology Museums, Inv. 2419).",
    historicalContext:
      "Corroborates Flavius Josephus (BJ 5.193–194; 6.124–126) verbatim: forbidding any non-Jew (allogenēs) from passing inside the 1.5-meter stone balustrade surrounding the inner Temple courts under penalty of death.",
    episodeUsage: "Episode 01 · SEQ E (Beat 13: Sacred Space & Boundaries in Pre-70 Jerusalem)",
    licenseBadge: "CC BY 3.0 Verified",
    attributionLine:
      "Photograph © Tamar Hayardeni (תמר הירדני), CC BY 3.0 — Israel Museum replica of Istanbul Archaeology Museums Inv. 2419.",
  },
  {
    id: "ART-BNF-TARSUS-SANDAN",
    title: "Silver Drachm of Tarsus — Monument of Sandan",
    subtitle: "Civic Coinage Depicting Tarsus's Ancient Anatolian Deity Atop a Horned Winged Lion",
    category: "NUMISMATICS",
    dateLabel: "128–123 BC (Hellenistic Tarsus Mint)",
    collection: "Bibliothèque nationale de France, Département des Monnaies, médailles et antiques",
    accession: "BnF Gallica ark:/12148/btv1b8574782r",
    imagePath: "/media/tarsus-sandan-drachm-pd.jpg",
    epistemicTier: "VERIFIED",
    comparativeDisclosure:
      "Chronological Scope: Struck in Tarsus under Alexander II Zabinas (128–123 BC), preceding Saul's 1st-century AD youth while illustrating Tarsus's enduring civic iconography.",
    historicalContext:
      "Demonstrates the deep Near Eastern and Greek syncretism of 'no obscure city' (Acts 21:39), where Anatolian cultic memory, Seleucid royal minting, and Stoic philosophical schools coexisted along the Cydnus.",
    episodeUsage: "Episode 01 · SEQ B (Beat 04: Tarsus Between Mountain Pass & Sea Lagoon)",
    licenseBadge: "Public Domain (BnF Gallica)",
    attributionLine: "Source: Bibliothèque nationale de France, Cabinet des Médailles (ark:/12148/btv1b8574782r).",
  },
  {
    id: "ART-MET-DIPLOMA",
    title: "Engraved Roman Bronze Citizenship Diploma",
    subtitle: "Twin-Leaved Imperial Constitution Granting Civitas Romana to Infantryman Dasmenus",
    category: "ROMAN_LAW_CRAFT",
    dateLabel: "AD 149 (Reign of Antoninus Pius)",
    collection: "The Metropolitan Museum of Art, New York",
    accession: "Met 23.160.32a, b · CIL XVI 97",
    imagePath: "/media/met-roman-diploma-ad149-cc0.jpg",
    epistemicTier: "VERIFIED",
    comparativeDisclosure:
      "Comparative Artifact Disclosure: Engraved in AD 149 (~115 years after Saul's youth) for auxiliary soldier Dasmenus in Pannonia; civilian births by Roman citizens were registered on wax-and-wood professiones rather than military bronze.",
    historicalContext:
      "Illustrates the meticulous Roman statutory archive system behind hereditary civitas Romana as historians weigh Sherwin-White and Hengel against Stegemann and Lentz on Acts 22:28.",
    episodeUsage: "Episode 01 · SEQ C (Beat 09: Citizen of Rome — Evidence & Competing Models)",
    licenseBadge: "CC0 1.0 Open Access",
    attributionLine: "The Metropolitan Museum of Art, Rogers Fund, 1923 (23.160.32a, b) — CC0.",
  },
  {
    id: "ART-YALE-ARETAS-IV",
    title: "Bronze Coin of King Aretas IV Philopatris",
    subtitle: "Nabataean Royal Issue Bearing Aramaic Legend of the Ruler Named in 2 Cor 11:32",
    category: "NUMISMATICS",
    dateLabel: "9 BC – AD 40 (Nabataean Kingdom)",
    collection: "Yale University Art Gallery, Dura-Europos Collection",
    accession: "YUAG Inv. 1938.6000.2092",
    imagePath: "/media/yale-aretas-iv-bronze-cc0.jpg",
    epistemicTier: "VERIFIED",
    comparativeDisclosure: null,
    historicalContext:
      "Numismatic stratigraphy fixes the death of Nabataean King Aretas IV in AD 40—establishing the hard terminus ante quem for Paul's basket escape from Damascus and anchoring the backward count of Galatians 1:17–18.",
    episodeUsage: "Episode 01 · SEQ H (Beat 23: Two-Stage Aretas IV Chronological Lock)",
    licenseBadge: "CC0 1.0 Open Access",
    attributionLine: "Yale University Art Gallery, Dura-Europos Collection, inv. 1938.6000.2092 (CC0).",
  },
  {
    id: "ART-MET-JERUSALEM-OSSUARY",
    title: "Carved Second Temple Jerusalem Limestone Ossuary",
    subtitle: "Chip-Carved Chalkstone Receptacle Reflecting Pre-AD 70 Judean Purity Material Culture",
    category: "EPIGRAPHY_STONE",
    dateLabel: "20 BC – AD 70 (Herodian Jerusalem)",
    collection: "The Metropolitan Museum of Art, New York",
    accession: "Met X.248.11a, b",
    imagePath: "/media/met-jerusalem-ossuary-cc0.jpg",
    epistemicTier: "VERIFIED",
    comparativeDisclosure: null,
    historicalContext:
      "Carved from soft local Jerusalem chalkstone—the same stone favored for household vessels because stone could not contract Levitical ritual impurity under Second Temple halakhic practice.",
    episodeUsage: "Episode 01 · SEQ E (Beat 13: Sacred Space & Purity in Pre-70 Jerusalem)",
    licenseBadge: "CC0 1.0 Open Access",
    attributionLine: "The Metropolitan Museum of Art (X.248.11a, b) — CC0.",
  },
  {
    id: "ART-MET-IRON-BLADE",
    title: "Ancient Mediterranean Tanged Iron Utility Blade",
    subtitle: "Comparative Hand-Forged Artisan Cutting Knife Illustrating Portable Leather Toolkits",
    category: "ROMAN_LAW_CRAFT",
    dateLabel: "4th–3rd Century BC (Mediterranean Ironwork)",
    collection: "The Metropolitan Museum of Art, New York",
    accession: "Met 03.24.13",
    imagePath: "/media/met-iron-artisan-blade-cc0.jpg",
    epistemicTier: "STRONGLY_SUPPORTED",
    comparativeDisclosure:
      "Comparative Artifact Disclosure: Pre-Roman (4th–3rd c. BC) Etruscan/Italic tanged iron knife shown strictly as a material analog for the portable cutting blades carried by ancient Mediterranean leatherworkers.",
    historicalContext:
      "Supports Ronald F. Hock's demonstration that a leather tentmaker (skēnopoios / skytotomos, Chrysostom PG 62.622) carried a compact roll of knives and awls rather than a stationary goat-hair loom.",
    episodeUsage: "Episode 01 · SEQ D (Beat 10: Skēnopoios — Portable Leather vs. Cilicium Looms)",
    licenseBadge: "CC0 1.0 Open Access",
    attributionLine: "The Metropolitan Museum of Art, Rogers Fund, 1903 (03.24.13) — CC0.",
  },
  {
    id: "ART-BNF-ANTIOCHUS-TARSUS",
    title: "Silver Tetradrachm of Antiochus VIII (Tarsus Mint)",
    subtitle: "Obverse Portrait Issue Demonstrating Tarsus's Monetary Weight Along the Cilician Corridor",
    category: "NUMISMATICS",
    dateLabel: "Late 2nd Century BC (Tarsus)",
    collection: "Bibliothèque nationale de France, Cabinet des Médailles",
    accession: "BnF CdM Tarsus Series",
    imagePath: "/media/tarsus-antiochus8-tetradrachm-pd.jpg",
    epistemicTier: "VERIFIED",
    comparativeDisclosure:
      "Chronological Scope: Late Hellenistic silver issue struck at Tarsus prior to Mark Antony's 42/41 BC civitas libera grant.",
    historicalContext:
      "Illustrates Tarsus's role as a premier bullion and commercial hub linking the Cilician Gates down to the Eastern Mediterranean.",
    episodeUsage: "Episode 01 · SEQ B (Beat 04: Commercial Wealth of Tarsus)",
    licenseBadge: "Public Domain Verified",
    attributionLine: "Source: Bibliothèque nationale de France, Cabinet des Médailles (Public Domain).",
  },
  {
    id: "ART-CMA-TUNIC-CLAVI",
    title: "Eastern Mediterranean Woven Tunic Fragment with Clavi",
    subtitle: "Undyed Linen & Purple-Dyed Wool Tapestry Band Illustrating Roman-Era Garment Weaves",
    category: "ROMAN_LAW_CRAFT",
    dateLabel: "Roman Eastern Mediterranean Comparative",
    collection: "Cleveland Museum of Art",
    accession: "CMA 1926.143",
    imagePath: "/media/cma-woven-tunic-clavi-cc0.jpg",
    epistemicTier: "STRONGLY_SUPPORTED",
    comparativeDisclosure:
      "Comparative Textile Reference: Late Roman / Coptic preservation parallel paired with Yigael Yadin's 1st–2nd c. AD Judean Desert Cave of Letters textile corpus for 3D wardrobe calibration.",
    historicalContext:
      "Guides physical loom density, undyed wool/linen sheen, and clavi stripe proportions in our non-anachronistic historical reconstructions.",
    episodeUsage: "Episode 01 · SEQ C (Beat 07) & 3D Wardrobe Material Calibration",
    licenseBadge: "CC0 1.0 Open Access",
    attributionLine: "Cleveland Museum of Art, Gift of J. H. Wade, 1926.143 (CC0).",
  },
  {
    id: "REC-UE57-LIGHTING-STUDY",
    title: "Unreal Engine 5.7 Eastern Mediterranean Character Study",
    subtitle: "Controlled Lumen Optical & Cave-of-Letters Textile Calibration (Non-Portrait Reconstruction)",
    category: "RECONSTRUCTION",
    dateLabel: "Studio R&D · Milestone 02",
    collection: "The Testament Archive — Digital Reconstruction Studio",
    accession: "STUDIO-UE57-M02-VAL",
    imagePath: "/media/ue57-reconstruction-lighting-study.jpg",
    epistemicTier: "PLAUSIBLE_HYPOTHESIS",
    comparativeDisclosure:
      "Mandatory Reconstruction Disclosure: No 1st-century portrait of Saul survives (Acts of Paul and Thecla 3 is late-2nd-c. physiognomic convention). All Episode 01 3D inserts use non-dialogue atmospheric framing and carry explicit '3D Historical Reconstruction' badges.",
    historicalContext:
      "Demonstrates our restrained documentary philosophy: 3D environments and hands-only craft inserts serve strictly to visualize excavated street grids, lighting, and tent-seam mechanics—never invented melodrama.",
    episodeUsage: "Studio Methodology & Episode 01 Reconstruction Safeguards",
    licenseBadge: "Studio Original Owned",
    attributionLine: "Original 3D Historical Reconstruction Study — The Testament Archive / Power Digital Media LLC.",
  },
];

export interface EpisodeMovement {
  code: string;
  timecode: string;
  title: string;
  historicalWindow: string;
  summary: string;
  keySources: string[];
  epistemicFocus: EpistemicTierId;
}

export const EPISODE_01_MOVEMENTS: EpisodeMovement[] = [
  {
    code: "SEQ A",
    timecode: "00:00 – 02:55",
    title: "The Man on the Basalt Road & The Dual-Name Myth",
    historicalWindow: "c. AD 31/32–35/36 Threshold",
    summary:
      "Freezes one breath before noon south of Damascus to dismantle the popular conversion name-change myth via Acts 13:9 (Saulos de, ho kai Paulos) and establish our five-tier evidentiary contract.",
    keySources: ["Acts 9:1–2", "Acts 13:9 (ὁ καί / qui et)", "Galatians 1:13–17"],
    epistemicFocus: "STRONGLY_SUPPORTED",
  },
  {
    code: "SEQ B",
    timecode: "02:55 – 07:45",
    title: "The World of Cilicia: 'No Obscure City'",
    historicalWindow: "67 BC – c. AD 15",
    summary:
      "Maps Tarsus between the Cilician Gates and Rhegma lagoon (Strabo 14.5.13), separates Roman Syria-Cilicia provincial administration (Tacitus, Suetonius) from Galatians 1:21 travel geography, and descends 4.5m to Cumhuriyet Alanı's excavated basalt street.",
    keySources: ["Strabo 14.5.12–15", "Tacitus Ann. 2.78–80", "Zoroğlu (1995)", "Philo Legat. 281"],
    epistemicFocus: "VERIFIED",
  },
  {
    code: "SEQ C",
    timecode: "07:45 – 12:55",
    title: "A Jewish Family in Rome's World & The [UNKNOWN] Ledger",
    historicalWindow: "Ancestry & Civic Law",
    summary:
      "Pairs Saul's Benjaminite self-testimony (Phil 3:5) with six explicit [UNKNOWN] stamps on unrecorded family lore, bounds Acts 23:16 to its exact text, and weighs Sherwin-White vs. Lentz on hereditary Roman citizenship.",
    keySources: ["Philippians 3:5", "Acts 22:28; 23:16", "2 Cor 11:25", "Philo Legat. 155", "Josephus AJ 14.228"],
    epistemicFocus: "DEBATED",
  },
  {
    code: "SEQ D",
    timecode: "12:55 – 17:30",
    title: "The Tentmaker Question: Hands, Hides & Holiness",
    historicalWindow: "Artisan Economy & Purity Law",
    summary:
      "Tests skēnopoios (Acts 18:3) across Antiochene Greek patristic witnesses (Chrysostom PG 62.622 skytotomos / skēnorrapheion), ~75-skin Vindolanda Roman leather tents, and Pliny's cilicium, separating impure raw-hide tanning (bursi) from clean kosher leathercraft.",
    keySources: ["Acts 18:3; 1 Thess 2:9", "Chrysostom PG 62.622", "Leviticus 11:32–40", "m. Kelim 26:5 (c. AD 200)"],
    epistemicFocus: "STRONGLY_SUPPORTED",
  },
  {
    code: "SEQ E",
    timecode: "17:30 – 22:25",
    title: "Jerusalem & The Torah: At the Feet of Gamaliel",
    historicalWindow: "c. AD 15 – 30",
    summary:
      "Demonstrates the unpunctuated Greek comma debate on Acts 22:3, examines pre-AD 70 Jerusalem miqva'ot and the Temple Soreg inscription, and stratifies Gamaliel's 1st-c. akribeia (Josephus Vita 190–191) from c. AD 200 Mishnaic traditions and Phinehas-modeled zeal.",
    keySources: ["Acts 22:3; 5:34–39", "Josephus Vita 190–191 & BJ 6.124", "OGIS 598", "Galatians 1:14"],
    epistemicFocus: "DEBATED",
  },
  {
    code: "SEQ F",
    timecode: "22:25 – 26:35",
    title: "The Crucified Claimant & The Scandal of Deuteronomy 21:23",
    historicalWindow: "c. AD 30 – 33",
    summary:
      "Establishes Jesus' execution under Pilate and Caiaphas (Tacitus Ann. 15.44; IAA 1990-596), the earliest Jerusalem resurrection creed (1 Cor 15:3–7), and its collision with Deuteronomy 21:23 (11QT 64; Gal 3:13) alongside Paula Fredriksen's synagogue-order counterpoint.",
    keySources: ["Tacitus Ann. 15.44", "1 Cor 15:3–7", "Deut 21:23 / 11QT 64", "Galatians 3:13"],
    epistemicFocus: "VERIFIED",
  },
  {
    code: "SEQ G",
    timecode: "26:35 – 31:15",
    title: "Stephen, The Freedmen's Stone & Forensic Persecution Audit",
    historicalWindow: "c. AD 31/32 – 35",
    summary:
      "Connects Acts 6:9 to Jerusalem's pre-AD 70 Theodotos Vettenus Synagogue Inscription (CIIP I.1 #9), qualifies Mishnah Sanhedrin (c. AD 200), separates Saul's recorded house-to-house arrests from myth, and dissects katēnegka psēphon (Acts 26:10 vs. 4 Macc 15:26).",
    keySources: ["Acts 6:9–8:3; 26:10", "CIIP I.1 #9 (IAA S-842)", "4 Maccabees 15:26", "Galatians 1:13"],
    epistemicFocus: "VERIFIED",
  },
  {
    code: "SEQ H",
    timecode: "31:15 – 34:30",
    title: "Letters to Damascus & The Two-Stage Aretas Chronology",
    historicalWindow: "c. AD 31/32 – 35/36 (Hard Stop Before Acts 9:3)",
    summary:
      "Weighs High-Priestly jurisdiction in Roman Syria (Josephus AJ 14.192–195 vs. Fredriksen), maps both Galilee and Jordan Rift highways, counts backward from Aretas IV (< AD 40 on P46) across Galatians 1:17–18, and cuts to black one breath before Acts 9:3.",
    keySources: ["Acts 9:1–2", "Josephus AJ 14.192–195", "2 Cor 11:32–33 (P46)", "Galatians 1:17–18"],
    epistemicFocus: "STRONGLY_SUPPORTED",
  },
];

export const SEASON_01_SLATE = [
  {
    ep: "Episode 01",
    status: "In Production · Script & Research Locked",
    title: "Before Paul: The Making of Saul of Tarsus",
    scope:
      "Cilician geography, Roman civic status, ancient leather tentmaking, Gamaliel's Jerusalem Torah circle, the Theodotos inscription, and the road toward Damascus—ending strictly before Acts 9:3.",
    href: "/episodes/before-paul/",
  },
  {
    ep: "Episode 02",
    status: "Research Indexed · Season 1 Slate",
    title: "The Damascus Road & The Missing Years: Arabia, Aretas & Tarsus",
    scope:
      "Damascus Straight Street, Nabataean Arabia under King Aretas IV (Hegra & Petra epigraphy), the basket escape of 2 Corinthians 11:32–33, and the quiet decade in Syria and Cilicia (Galatians 1:17–24).",
    href: "/episodes/the-missing-years/",
  },
  {
    ep: "Episode 03",
    status: "In Active Research & Development · Season 1 Slate",
    title: "Antioch & The Galatian Uplands: Crossing the Gentile Threshold",
    scope:
      "Syrian Antioch's urban crucible, the Sergius Paulus inscriptions of Cyprus and Pisidian Antioch, and the fierce circumcision crisis leading to the Jerusalem Council.",
    href: "/episodes/#season-slate",
  },
  {
    ep: "Episode 04",
    status: "In Active Research & Development · Season 1 Slate",
    title: "Aegean Magistracies: Philippi, Gallio's Delphi Stone & Ephesus",
    scope:
      "Roman colony law at Philippi, Thessalonica's politarchs inscription, Proconsul Gallio's AD 51–52 Delphi rescript, and the Artemis economy of Ephesus.",
    href: "/episodes/#season-slate",
  },
];
