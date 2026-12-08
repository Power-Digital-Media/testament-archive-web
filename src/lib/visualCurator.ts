import {
  ArchiveRepository,
  type CanonicalArtifact,
  type CanonicalClaim,
  type CanonicalEvent,
  type CanonicalPerson,
  type CanonicalPlace,
  type CanonicalSource,
  type CanonicalTopic,
  type SearchDocument,
} from "@/lib/archiveRepository";

export interface CuratedVisualPlate {
  imageUrl: string;
  thumbUrl?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  badge: string;
  accessionOrRef: string;
  artifactSlug?: string;
  /** True when the image is an full-bleed 16:9 3D architectural/diorama scene rather than a cut-out studio object */
  isSceneCover?: boolean;
  /** True when illustrating a person/topic/claim via a linked archaeological witness rather than a direct portrait */
  isContextualWitness?: boolean;
}

const SCENE_COVER_IDS = new Set<string>([
  "ART-REC-3D-ROMAN-BASILICA-LEX-IVLIA",
  "ART-REC-3D-TARSUS-PAVLVS-MONUMENT",
  "ART-REC-3D-HERODIAN-SCRIBAL-DESK-ACTS9",
  "ART-REC-3D-HERODIAN-SOREG-PRECINCT",
  "ART-REC-3D-SYNAGOGUE-MAGDALA-SHAUL",
  "ART-REC-3D-ROMAN-TABULARIUM-HOKAI",
  "ART-REC-3D-SILENT-RECORD-VAULT",
  "ART-REC-3D-PAPHOS-TRIBUNAL-ACTS13",
  "ART-REC-3D-ACTS139-CONSERVATION",
  "ART-UE57-RECONSTRUCTION-STUDY",
]);

export function plateFromArtifact(
  art: CanonicalArtifact | null | undefined,
  overrideBadge?: string,
  isContextualWitness = false
): CuratedVisualPlate | null {
  if (!art || !art.imageUrl) return null;
  const is3dRec =
    art.objectAuthenticityClass === "HISTORICALLY_INFORMED_3D_RECONSTRUCTION" ||
    art.id.startsWith("ART-REC-3D-");
  return {
    imageUrl: art.imageUrl,
    thumbUrl: art.imageUrl.startsWith("/vault-media/plates/")
      ? art.imageUrl.replace("/vault-media/plates/", "/vault-media/thumbs/")
      : undefined,
    width: art.imageWidth ?? 1600,
    height: art.imageHeight ?? 1000,
    alt: `${art.title} (${art.accession})`,
    caption: art.title,
    badge:
      overrideBadge ??
      (is3dRec
        ? "3D Historical Reconstruction"
        : art.recordKind === "MANUSCRIPT"
          ? "Primary Manuscript Plate"
          : "Excavated / Museum Witness"),
    accessionOrRef: art.accession,
    artifactSlug: art.slug,
    isSceneCover: SCENE_COVER_IDS.has(art.id) || art.imageUrl.includes("ue57-"),
    isContextualWitness,
  };
}

function plateById(
  artifactId: string,
  overrideBadge?: string,
  isContextualWitness = true
): CuratedVisualPlate | null {
  return plateFromArtifact(
    ArchiveRepository.getArtifactById(artifactId),
    overrideBadge,
    isContextualWitness
  );
}

const PERSON_SIGNATURE_ARTIFACT: Record<string, { id: string; badge: string }> = {
  "PER-PAUL-OF-TARSUS": {
    id: "ART-REC-3D-TARSUS-PAVLVS-MONUMENT",
    badge: "Tarsus Civic Context · 3D Study",
  },
  "PER-PONTIUS-PILATE": {
    id: "ART-CAESAREA-PILATE-TIBERIEUM-IAA1961",
    badge: "Contemporary Inscription · IAA 1961-529",
  },
  "PER-CAIAPHAS-JOSEPH": {
    id: "ART-JERUSALEM-CAIAPHAS-OSSUARY-IAA1990",
    badge: "Family Tomb Ossuary · IAA 1990-596",
  },
  "PER-ARETAS-IV": {
    id: "ART-NAB-ARETAS-YALE-2092",
    badge: "Royal Nabataean Coinage · YUAG",
  },
  "PER-FLAVIUS-JOSEPHUS": {
    id: "ART-JERUSALEM-TEMPLE-SOREG-OGIS598",
    badge: "Eyewitness Epigraphic Anchor · OGIS 598",
  },
  "PER-STRABO-AMASEIA": {
    id: "ART-BNF-TARSUS-ANTIOCHUS-VIII-OBV",
    badge: "Cilician Civic Mint · BnF Paris",
  },
  "PER-GAMALIEL-ELDER": {
    id: "ART-REC-3D-SYNAGOGUE-MAGDALA-SHAUL",
    badge: "Pre-AD 70 Torah Study Context · 3D",
  },
  "PER-STEPHEN-PROTOMARTYR": {
    id: "ART-REC-3D-HERODIAN-SOREG-PRECINCT",
    badge: "Pre-AD 70 Temple Precinct · 3D Study",
  },
  "PER-JOHN-CHRYSOSTOM": {
    id: "ART-REC-3D-ACTS139-CONSERVATION",
    badge: "Greek Pauline Codex Witness · 3D Study",
  },
};

export function resolvePersonVisual(person: CanonicalPerson): CuratedVisualPlate | null {
  const mapped = PERSON_SIGNATURE_ARTIFACT[person.id];
  if (mapped) {
    const p = plateById(mapped.id, mapped.badge, true);
    if (p) return p;
  }
  for (const aid of person.artifactIds) {
    const p = plateById(aid, "Associated Material Witness", true);
    if (p) return p;
  }
  return null;
}

const PLACE_SIGNATURE_ARTIFACT: Record<string, { id: string; badge: string }> = {
  "GEO-TARSUS-648789": {
    id: "ART-REC-3D-TARSUS-PAVLVS-MONUMENT",
    badge: "Tarsus Colonnaded Agora · 3D Study",
  },
  "GEO-JERUSALEM-687928": {
    id: "ART-JERUSALEM-TEMPLE-SOREG-OGIS598",
    badge: "Herodian Temple Warning · OGIS 598",
  },
  "GEO-CAESAREA-MARITIMA-678401": {
    id: "ART-CAESAREA-PILATE-TIBERIEUM-IAA1961",
    badge: "Caesarea Theater Find · IAA 1961-529",
  },
  "GEO-DAMASCUS-678106": {
    id: "MS-P46-MICH-6238",
    badge: "2 Cor 11:32–33 Damascus Witness · P46",
  },
  "GEO-PETRA-697725": {
    id: "ART-NAB-ARETAS-YALE-2092",
    badge: "Petra Royal Mint · King Aretas IV",
  },
  "GEO-CILICIA-REGION-658440": {
    id: "ART-BNF-TARSUS-TETRADRACHM-SANDAN",
    badge: "Cilician Silver Mint · Sandan Monument",
  },
};

export function resolvePlaceVisual(place: CanonicalPlace): CuratedVisualPlate | null {
  const mapped = PLACE_SIGNATURE_ARTIFACT[place.id];
  if (mapped) {
    const p = plateById(mapped.id, mapped.badge, true);
    if (p) return p;
  }
  const linked = ArchiveRepository.getArtifactsForPlace(place.id).find((a) => Boolean(a.imageUrl));
  return linked ? plateFromArtifact(linked, undefined, true) : null;
}

const EVENT_SIGNATURE_ARTIFACT: Record<string, { id: string; badge: string }> = {
  "EVT-POMPEY-SETTLEMENT-EAST-63BC": {
    id: "ART-BNF-TARSUS-ANTIOCHUS-VIII-OBV",
    badge: "Late Seleucid Cilician Mint · BnF",
  },
  "EVT-ANTONY-TARSUS-CIVITAS-LIBERA-41BC": {
    id: "ART-REC-3D-TARSUS-PAVLVS-MONUMENT",
    badge: "Civitas Libera Tarsus · 3D Study",
  },
  "EVT-CAIAPHAS-HIGH-PRIESTHOOD-AD18-36": {
    id: "ART-JERUSALEM-CAIAPHAS-OSSUARY-IAA1990",
    badge: "High-Priestly Ossuary · IAA 1990-596",
  },
  "EVT-MARTYRDOM-OF-STEPHEN-JERUSALEM": {
    id: "ART-REC-3D-HERODIAN-SOREG-PRECINCT",
    badge: "Herodian Temple Balustrade · 3D Study",
  },
  "EVT-SAUL-MARCH-TO-DAMASCUS": {
    id: "ART-REC-3D-HERODIAN-SCRIBAL-DESK-ACTS9",
    badge: "Acts 9 Uncial Scroll & Herodian Lamp · 3D",
  },
  "EVT-DAMASCUS-BASKET-ESCAPE-ARETAS": {
    id: "MS-P46-MICH-6238",
    badge: "Papyrus 46 · 2 Cor 11:32–33",
  },
};

export function resolveEventVisual(ev: CanonicalEvent): CuratedVisualPlate | null {
  const mapped = EVENT_SIGNATURE_ARTIFACT[ev.id];
  if (mapped) {
    const p = plateById(mapped.id, mapped.badge, true);
    if (p) return p;
  }
  for (const aid of ev.artifactIds) {
    const p = plateById(aid, "Chronological Material Anchor", true);
    if (p) return p;
  }
  return null;
}

const TOPIC_SIGNATURE_ARTIFACT: Record<string, { id: string; badge: string }> = {
  "TOP-ACTS-22-3-COMMA-AND-GAMALIEL": {
    id: "ART-REC-3D-HERODIAN-SCRIBAL-DESK-ACTS9",
    badge: "Scriptio Continua Scroll Study · 3D",
  },
  "TOP-DUAL-NAME-SAULOS-HO-KAI-PAULOS": {
    id: "ART-REC-3D-ROMAN-TABULARIUM-HOKAI",
    badge: "Bilingual ὁ καί / qui et Archive · 3D",
  },
  "TOP-ISRAEL-AND-BODY-OF-CHRIST-FRAMEWORK": {
    id: "ART-REC-3D-SYNAGOGUE-MAGDALA-SHAUL",
    badge: "Second Temple Reading Dais · 3D Study",
  },
  "TOP-SKENOPOIOS-LEATHERCRAFT-AND-PURITY": {
    id: "ART-MET-IRON-ARTISAN-KNIFE-03-24-13",
    badge: "Roman Artisan Cutting Blade · Met CC0",
  },
};

export function resolveTopicVisual(topic: CanonicalTopic): CuratedVisualPlate | null {
  const mapped = TOPIC_SIGNATURE_ARTIFACT[topic.id];
  if (mapped) {
    return plateById(mapped.id, mapped.badge, true);
  }
  return null;
}

export function resolveClaimVisual(claim: CanonicalClaim): CuratedVisualPlate | null {
  for (const aid of claim.artifactIds) {
    const p = plateById(aid, "Linked Evidentiary Plate", true);
    if (p) return p;
  }
  const hay = `${claim.id} ${claim.subject} ${claim.claimStatement}`.toLowerCase();
  if (hay.includes("pilate") || hay.includes("praefectus")) {
    return plateById("ART-CAESAREA-PILATE-TIBERIEUM-IAA1961", "Epigraphic Witness · IAA 1961-529", true);
  }
  if (hay.includes("caiaphas") || hay.includes("high priest")) {
    return plateById("ART-JERUSALEM-CAIAPHAS-OSSUARY-IAA1990", "Archaeological Witness · IAA 1990-596", true);
  }
  if (hay.includes("soreg") || hay.includes("temple warning")) {
    return plateById("ART-JERUSALEM-TEMPLE-SOREG-OGIS598", "Epigraphic Witness · OGIS 598", true);
  }
  if (hay.includes("theodotos") || hay.includes("synagogue") || hay.includes("magdala")) {
    return plateById("ART-REC-3D-SYNAGOGUE-MAGDALA-SHAUL", "Pre-AD 70 Synagogue Study · 3D", true);
  }
  if (hay.includes("aretas") || hay.includes("nabataea") || hay.includes("basket")) {
    return plateById("MS-P46-MICH-6238", "Primary Papyrus Witness · P46", true);
  }
  if (hay.includes("citizenship") || hay.includes("lex julia") || hay.includes("provocatio") || hay.includes("diploma")) {
    return plateById("ART-REC-3D-ROMAN-BASILICA-LEX-IVLIA", "Roman Civic Law · 3D Study", true);
  }
  if (hay.includes("dual") || hay.includes("saulos") || hay.includes("paulos") || hay.includes("cognomen") || hay.includes("sergius")) {
    return plateById("ART-REC-3D-ROMAN-TABULARIUM-HOKAI", "Roman Onomastic Study · 3D", true);
  }
  if (hay.includes("skenopoios") || hay.includes("tent") || hay.includes("leather") || hay.includes("artisan")) {
    return plateById("ART-MET-IRON-ARTISAN-KNIFE-03-24-13", "Artisan Implement Parallel · Met CC0", true);
  }
  if (hay.includes("gamaliel") || hay.includes("22:3") || hay.includes("akribeia") || hay.includes("rabbinic") || hay.includes("mishnah")) {
    return plateById("ART-REC-3D-HERODIAN-SCRIBAL-DESK-ACTS9", "First-Century Scribal Study · 3D", true);
  }
  if (hay.includes("tarsus") || hay.includes("cilicia") || hay.includes("sandan")) {
    return plateById("ART-BNF-TARSUS-TETRADRACHM-SANDAN", "Tarsus Numismatic Witness · BnF", true);
  }
  if (hay.includes("unknown") || hay.includes("likeness") || hay.includes("thecla") || hay.includes("silent")) {
    return plateById("ART-REC-3D-SILENT-RECORD-VAULT", "Tier V Silent Record · 3D Study", true);
  }
  return null;
}

export function resolveSourceVisual(source: CanonicalSource): CuratedVisualPlate | null {
  const directArt = ArchiveRepository.listArtifacts().find(
    (a) => a.primarySourceId === source.id && Boolean(a.imageUrl)
  );
  if (directArt) {
    return plateFromArtifact(directArt, "Cataloged Object Plate", true);
  }
  const hay = `${source.id} ${source.title} ${source.locator}`.toLowerCase();
  if (hay.includes("pilate") || hay.includes("1277")) {
    return plateById("ART-CAESAREA-PILATE-TIBERIEUM-IAA1961", "IAA 1961-529 Plate", true);
  }
  if (hay.includes("caiaphas") || hay.includes("461")) {
    return plateById("ART-JERUSALEM-CAIAPHAS-OSSUARY-IAA1990", "IAA 1990-596 Plate", true);
  }
  if (hay.includes("soreg") || hay.includes("ogis 598")) {
    return plateById("ART-JERUSALEM-TEMPLE-SOREG-OGIS598", "OGIS 598 Plate", true);
  }
  if (hay.includes("p46") || hay.includes("6238")) {
    return plateById("MS-P46-MICH-6238", "P.Mich.inv. 6238 Plate", true);
  }
  if (hay.includes("sergius") || hay.includes("paphos") || hay.includes("31545")) {
    return plateById("ART-REC-3D-PAPHOS-TRIBUNAL-ACTS13", "Proconsular Study · 3D", true);
  }
  if (hay.includes("vitruvius") || hay.includes("lex julia") || hay.includes("sherwin-white")) {
    return plateById("ART-REC-3D-ROMAN-BASILICA-LEX-IVLIA", "Vitruvian Basilica · 3D", true);
  }
  return null;
}

export function resolveSearchDocVisual(doc: SearchDocument): CuratedVisualPlate | null {
  if (doc.kind === "ARTIFACT" || doc.kind === "MANUSCRIPT") {
    return plateFromArtifact(ArchiveRepository.getArtifactById(doc.id));
  }
  if (doc.kind === "PERSON") {
    const p = ArchiveRepository.listPeople().find((x) => x.id === doc.id);
    return p ? resolvePersonVisual(p) : null;
  }
  if (doc.kind === "PLACE") {
    const pl = ArchiveRepository.listPlaces().find((x) => x.id === doc.id);
    return pl ? resolvePlaceVisual(pl) : null;
  }
  if (doc.kind === "EVENT") {
    const ev = ArchiveRepository.getEventById(doc.id);
    return ev ? resolveEventVisual(ev) : null;
  }
  if (doc.kind === "TOPIC") {
    const tp = ArchiveRepository.listTopics().find((x) => x.id === doc.id);
    return tp ? resolveTopicVisual(tp) : null;
  }
  if (doc.kind === "RESEARCH_CLAIM") {
    const cl = ArchiveRepository.getClaimById(doc.id);
    return cl ? resolveClaimVisual(cl) : null;
  }
  if (doc.kind === "SOURCE") {
    const sr = ArchiveRepository.getSourceById(doc.id);
    return sr ? resolveSourceVisual(sr) : null;
  }
  return null;
}

/** Curated 6-plate Bento showcase for the Homepage so visitors immediately see crown-jewel inscriptions, coins, ossuaries, and 4K 3D scenes */
export function getCuratedHomeShowcaseArtifacts(): CanonicalArtifact[] {
  const priorityIds = [
    "ART-CAESAREA-PILATE-TIBERIEUM-IAA1961",
    "ART-JERUSALEM-CAIAPHAS-OSSUARY-IAA1990",
    "ART-REC-3D-HERODIAN-SCRIBAL-DESK-ACTS9",
    "ART-BNF-TARSUS-TETRADRACHM-SANDAN",
    "ART-REC-3D-ROMAN-BASILICA-LEX-IVLIA",
    "ART-JERUSALEM-TEMPLE-SOREG-OGIS598",
    "ART-REC-3D-PAPHOS-TRIBUNAL-ACTS13",
    "ART-MET-ROMAN-MILITARY-DIPLOMA-23-160-32",
  ];
  const resolved = priorityIds
    .map((id) => ArchiveRepository.getArtifactById(id))
    .filter((a): a is CanonicalArtifact => Boolean(a && a.imageUrl));
  return resolved.length >= 6
    ? resolved
    : ArchiveRepository.listIllustratedArtifacts().slice(0, 8);
}

export function resolveArtifactPlateUrl(
  idOrSlug: string,
  fallbackUrl = "/media/p46-umich-fol71v.webp"
): string {
  const byId = ArchiveRepository.getArtifactById(idOrSlug);
  if (byId?.imageUrl) return byId.imageUrl;
  const bySlug = ArchiveRepository.getArtifactBySlug(idOrSlug);
  if (bySlug?.imageUrl) return bySlug.imageUrl;
  return fallbackUrl;
}

export function resolveArtifactThumbUrl(
  idOrSlug: string,
  fallbackUrl = "/media/thumb-p46-320.webp"
): string {
  const full = resolveArtifactPlateUrl(idOrSlug, fallbackUrl);
  return full.startsWith("/vault-media/plates/")
    ? full.replace("/vault-media/plates/", "/vault-media/thumbs/")
    : full;
}

export const EPISODE_SLATE_VISUALS: Record<string, { imageUrl: string; caption: string }> = {
  "Episode 01": {
    imageUrl: resolveArtifactThumbUrl("ART-REC-3D-HERODIAN-SCRIBAL-DESK-ACTS9"),
    caption: "Herodian Oil Lamp & Uncial Scroll Study (Ep. 01)",
  },
  "Episode 02": {
    imageUrl: resolveArtifactThumbUrl("MS-P46-MICH-6238"),
    caption: "Papyrus 46 — 2 Cor 11:32–33 Damascus Escape",
  },
  "Episode 03": {
    imageUrl: resolveArtifactThumbUrl("ART-REC-3D-PAPHOS-TRIBUNAL-ACTS13"),
    caption: "Paphos Proconsular Tribunal & Sergius Paulus Study",
  },
  "Episode 04": {
    imageUrl: resolveArtifactThumbUrl("ART-REC-3D-ROMAN-BASILICA-LEX-IVLIA"),
    caption: "Roman Civic Basilica & Lex Julia Provocatio",
  },
};
