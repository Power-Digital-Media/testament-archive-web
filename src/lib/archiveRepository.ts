import bundleData from "@/generated/canonicalArchiveBundle.json";

export type ConfidenceTierId =
  | "VERIFIED"
  | "STRONGLY_SUPPORTED"
  | "DEBATED"
  | "PLAUSIBLE_HYPOTHESIS"
  | "UNKNOWN";

export type EpistemicCategoryId =
  | "EXPLICIT_BIBLICAL_STATEMENT"
  | "PRIMARY_HISTORICAL_EVIDENCE"
  | "ARCHAEOLOGICAL_EVIDENCE"
  | "SCHOLARLY_INTERPRETATION"
  | "THEOLOGICAL_CONCLUSION"
  | "DOCUMENTARY_RECONSTRUCTION";

export interface Model3DAsset {
  id: string;
  slug: string;
  title: string;
  representationOrigin: string;
  mandatoryDisclosure: string;
  webglGlbUrl: string | null;
  unrealObjectPath: string | null;
  posterUrl: string | null;
  posterWidth?: number | null;
  posterHeight?: number | null;
  triangles: number | null;
  textureMaxResolution: string;
  basisNotes: string;
  reconstructedParts: string;
  allowBrowserWebgl: boolean;
  allowUnrealPackaged: boolean;
  licenseVersion: string;
  attributionCredit: string;
}

export interface MuseumExhibitPlacementRef {
  exhibitId: string;
  exhibitionId: string;
  exhibitionSlug: string;
  galleryId: string;
  galleryNumber: number;
  galleryTitle: string;
  slotAnchorTag: string;
  mountType: string;
  rakingLightDefaultDeg: number;
  museumDeepLink: string;
}

export interface CanonicalStudySection {
  kicker: string;
  heading: string;
  paragraphs: string[];
}

export interface CanonicalLexicalNote {
  termOriginal: string;
  transliteration: string;
  gloss: string;
  analysis: string;
}

export interface CanonicalPrimaryWitnessParallel {
  sourceLabel: string;
  dateAndLanguage: string;
  originalText: string | null;
  englishTranslation: string;
  studyNote: string;
}

export interface CanonicalStudyDossier {
  studySections: CanonicalStudySection[];
  lexicalNotes: CanonicalLexicalNote[];
  primaryWitnesses: CanonicalPrimaryWitnessParallel[];
  bibliography: string[];
  curatorialFaqs: { question: string; answer: string }[];
  extendedOriginalExcerpt?: string | null;
  extendedEnglishExcerpt?: string | null;
}

export interface CanonicalArtifact {
  id: string;
  recordKind: "ARTIFACT" | "MANUSCRIPT";
  slug: string;
  legacyIds: string[];
  artifactClass: string;
  title: string;
  holdingInstitution: string;
  accession: string;
  institutionalUrl: string;
  discoveryProvenance: string;
  placeId: string | null;
  periodId: string | null;
  dateDisplay: string;
  yearStartAstro: number | null;
  yearEndAstro: number | null;
  datePrecision: string;
  materialAndDimensions: string;
  dimensionsMm: Record<string, number>;
  originalLanguage: string;
  inscriptionOrObjectText: string;
  scholarlyTranslation: string;
  excavatorAndCampaign: string | null;
  historicalSignificance: string;
  whatItDemonstrates: string;
  whatItDoesNotDemonstrate: string;
  objectAuthenticityClass: string;
  authenticityDisclosure: string;
  comparativeContextNote: string | null;
  epistemicCategory: EpistemicCategoryId;
  confidenceLevel: ConfidenceTierId;
  verificationStatus: string;
  primarySourceId: string | null;
  imageUrl: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  imageSha256: string | null;
  imageWithheldNotice: string | null;
  licenseBadge: string;
  attributionCredit: string;
  models3d: Model3DAsset[];
  passageLinks: { passageId: string; note: string }[];
  personLinks: { personId: string; role: string }[];
  relatedClaimIds: string[];
  episodeIds: string[];
  museumExhibit: MuseumExhibitPlacementRef | null;
  studyDossier?: CanonicalStudyDossier | null;
}

export interface CanonicalClaim {
  id: string;
  slug: string;
  department: string;
  subject: string;
  claimStatement: string;
  epistemicCategory: EpistemicCategoryId;
  sourceClassification: string;
  publicationSummary: string;
  historicalPeriodOrDate: string;
  supportingEvidence: string[];
  contradictoryEvidence: string[];
  scholarlyDisagreements: string;
  historicalLimitations: string;
  confidenceLevel: ConfidenceTierId;
  evidenceScope: string;
  verificationStatus: string;
  sourceCitations: {
    sourceId: string;
    role: string;
    locator: string;
    excerpt: string | null;
  }[];
  artifactIds: string[];
  relatedClaims: { claimId: string; relationType: string }[];
  studyDossier?: CanonicalStudyDossier | null;
}

export interface CanonicalPerson {
  id: string;
  slug: string;
  canonicalName: string;
  alternativeNames: string[];
  personCategory: string;
  rolesAndTitles: string[];
  periodId: string | null;
  lifespanDisplay: string;
  yearBirthAstro: number | null;
  yearDeathOrFloruitAstro: number | null;
  datePrecision: string;
  originPlaceId: string | null;
  historicalBiography: string;
  biblicalPortraitSummary: string | null;
  extrabiblicalAttestation: string;
  physicalLikenessDisclaimer: string;
  explicitUnknowns: string[];
  epistemicCategory: EpistemicCategoryId;
  confidenceLevel: ConfidenceTierId;
  placeLinks: { placeId: string; role: string; note: string }[];
  sourceLinks: { sourceId: string; locator: string; role: string }[];
  passageLinks: { passageId: string; role: string }[];
  claimIds: string[];
  artifactIds: string[];
  eventIds: string[];
  studyDossier?: CanonicalStudyDossier | null;
}

export interface CanonicalPlace {
  id: string;
  slug: string;
  ancientName: string;
  modernName: string;
  modernCountry: string;
  province1stC: string;
  placeType: string;
  pleiadesId: string | null;
  pleiadesUri: string | null;
  latitude: number;
  longitude: number;
  coordinateConfidence: ConfidenceTierId;
  archaeologicalSummary: string;
  chronologicalChanges: string;
  routeUncertainty: string;
  historicalNotes: string;
  verificationStatus: string;
  studyDossier?: CanonicalStudyDossier | null;
}

export interface CanonicalEvent {
  id: string;
  slug: string;
  title: string;
  periodId: string | null;
  dateDisplay: string;
  yearStartAstro: number;
  yearEndAstro: number;
  datePrecision: string;
  chronologicalAnchorBasis: string;
  eventSummary: string;
  historicalContext: string;
  chronologicalUncertainties: string;
  epistemicCategory: EpistemicCategoryId;
  confidenceLevel: ConfidenceTierId;
  participants: { personId: string; role: string }[];
  places: { placeId: string; certainty: string }[];
  sources: { sourceId: string; locator: string; role: string }[];
  passageIds: string[];
  claimIds: string[];
  artifactIds: string[];
  studyDossier?: CanonicalStudyDossier | null;
}

export interface CanonicalPassage {
  id: string;
  slug: string;
  reference: string;
  testament: string;
  bookName: string;
  bookOrder: number;
  chapterStart: number;
  verseStart: number;
  chapterEnd: number;
  verseEnd: number;
  originalLanguage: string;
  originalText: string;
  englishTranslation: string;
  translationEdition: string;
  literaryContext: string;
  philologicalNotes: string;
  dispensationalContext: string;
  interactiveWidgetKey: string | null;
  primarySourceId: string | null;
}

export interface CanonicalTopic {
  id: string;
  slug: string;
  title: string;
  topicDomain: string;
  epistemicCategory: EpistemicCategoryId;
  confidenceLevel: ConfidenceTierId;
  thesisSummary: string;
  scripturalFoundation: string;
  historicalContext: string;
  dispensationalDistinctions: string;
  scholarlyDebates: string;
  passages: { passageId: string; role: string }[];
  claims: { claimId: string; role: string }[];
  studyDossier?: CanonicalStudyDossier | null;
}

export interface CanonicalSource {
  id: string;
  slug: string;
  department: string;
  epistemicCategory: EpistemicCategoryId;
  sourceKind: string;
  title: string;
  authorOrInstitution: string;
  locator: string;
  originalLanguage: string;
  editionOrPublication: string;
  translationUsed: string | null;
  compositionDate: string;
  provenance: string;
  accessibleUrl: string | null;
  originalExcerpt: string | null;
  englishExcerpt: string | null;
  historicalSignificance: string;
  historicalLimitations: string;
  citationVerificationState: string;
  corpusIdentifier: string | null;
  studyDossier?: CanonicalStudyDossier | null;
}

export interface CanonicalScholar {
  id: string;
  slug: string;
  fullName: string;
  credentials: string;
  affiliation: string;
  specialties: string[];
  relevantSubjects: string[];
  publishedWorksCited: { sourceId: string; role: string }[];
  citationModeDisclosure: string;
}

export interface CanonicalEpisode {
  id: string;
  slug: string;
  seasonNumber: number;
  episodeNumber: number;
  title: string;
  centralQuestion: string;
  narrativePurpose: string;
  status: string;
  chronologicalOutline: unknown;
  outstandingQuestions: string[];
  artifactIds: string[];
  placeIds: string[];
  claimSelections: { claimId: string; chapterCode: string; usageNote: string }[];
}

export interface CanonicalMuseumExhibit {
  exhibitId: string;
  exhibitNumber: number;
  slotAnchorTag: string;
  mountType: string;
  targetRecordId: string;
  targetRecordKind: string;
  targetSlug: string;
  plaqueHeadline: string;
  plaqueCuratorialNote: string;
  holdingInstitution: string;
  accession: string;
  dateDisplay: string;
  originalLanguage: string;
  inscriptionOrObjectText: string;
  scholarlyTranslation: string;
  whatItDemonstrates: string;
  whatItDoesNotDemonstrate: string;
  epistemicCategory: EpistemicCategoryId;
  confidenceLevel: ConfidenceTierId;
  objectAuthenticityClass: string;
  authenticityDisclosure: string;
  licenseBadge: string;
  attributionCredit: string;
  imageUrl: string | null;
  webglModel: Model3DAsset | null;
  unrealSoftMeshPath: string;
  reconstructionDisclosure: string | null;
  rakingLightDefaultDeg: number;
  inspectCameraDistanceCm: number;
  inspectScaleMultiplier: number;
  enableOrbitTilt: boolean;
  enableMagnificationZoom: boolean;
  enableRakingLightSlider: boolean;
  webResearchDossierUrl: string;
  webResearchRelativePath: string;
}

export interface CanonicalMuseumGallery {
  id: string;
  galleryNumber: number;
  title: string;
  curatorialTheme: string;
  periodId: string | null;
  unrealDataLayer: string;
  architecturalShellDisclosure: string;
  lightingTemperatureKelvin: number;
  ambientAudioProfile: string;
  exhibits: CanonicalMuseumExhibit[];
}

export interface CanonicalMuseumExhibition {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  curatorialThesis: string;
  historicalScope: string;
  unrealPersistentMap: string;
  floorplan: {
    wing_code: string;
    galleries_order: string[];
    dimensions_meters: { width: number; length: number };
  };
  relatedEpisodeIds: string[];
  galleries: CanonicalMuseumGallery[];
}

export interface SearchDocument {
  id: string;
  kind: string;
  title: string;
  subtitle: string;
  href: string;
  epistemic: EpistemicCategoryId;
  tier: ConfidenceTierId;
  periodId: string | null;
  dateLabel: string;
  summary: string;
  keywords: string;
  has3d: boolean;
}

export interface CanonicalPeriod {
  id: string;
  slug: string;
  title: string;
  alternativeNames: string[];
  civilizationOrPolity: string;
  dateDisplay: string;
  yearStartAstro: number;
  yearEndAstro: number;
  geographicSphere: string;
  historicalOverview: string;
  archaeologicalMarkers: string;
  biblicalEraCorrelation: string;
}

const BUNDLE = bundleData as unknown as {
  generatedUtc: string;
  asOfDate?: string;
  counts: Record<string, number>;
  periods: CanonicalPeriod[];
  artifacts: CanonicalArtifact[];
  claims: CanonicalClaim[];
  people: CanonicalPerson[];
  places: CanonicalPlace[];
  events: CanonicalEvent[];
  passages: CanonicalPassage[];
  topics: CanonicalTopic[];
  sources: CanonicalSource[];
  scholars: CanonicalScholar[];
  episodes: CanonicalEpisode[];
  museumExhibitions: CanonicalMuseumExhibition[];
  gisAtlas: {
    clearedRomanRoadsItinere: number[][][];
    hypothesisCorridors: {
      id: string;
      label: string;
      certainty: string;
      coordinates: number[][];
    }[];
    attribution: string;
  };
  searchIndex: SearchDocument[];
};

export const ArchiveRepository = {
  getCounts: () => BUNDLE.counts,
  getGeneratedUtc: () => BUNDLE.generatedUtc,
  getAsOfDate: () => BUNDLE.asOfDate ?? BUNDLE.generatedUtc.slice(0, 10),

  listPeriods: () => BUNDLE.periods,
  getPeriodById: (id: string | null | undefined) =>
    id ? BUNDLE.periods.find((p) => p.id === id) ?? null : null,

  listArtifacts: () => BUNDLE.artifacts,
  listIllustratedArtifacts: () => BUNDLE.artifacts.filter((a) => Boolean(a.imageUrl)),
  getArtifactBySlug: (slug: string) =>
    BUNDLE.artifacts.find((a) => a.slug === slug) ?? null,
  getArtifactById: (id: string) =>
    BUNDLE.artifacts.find((a) => a.id === id || a.legacyIds.includes(id)) ?? null,

  listClaims: () => BUNDLE.claims,
  getClaimBySlug: (slug: string) =>
    BUNDLE.claims.find((c) => c.slug === slug) ?? null,
  getClaimById: (id: string) =>
    BUNDLE.claims.find((c) => c.id === id) ?? null,

  listPeople: () => BUNDLE.people,
  getPersonBySlug: (slug: string) =>
    BUNDLE.people.find((p) => p.slug === slug) ?? null,
  getPersonById: (id: string) =>
    BUNDLE.people.find((p) => p.id === id) ?? null,

  listPlaces: () => BUNDLE.places,
  getPlaceBySlug: (slug: string) =>
    BUNDLE.places.find((p) => p.slug === slug) ?? null,
  getPlaceById: (id: string | null | undefined) =>
    id ? BUNDLE.places.find((p) => p.id === id) ?? null : null,

  listEvents: () => BUNDLE.events,
  getEventBySlug: (slug: string) =>
    BUNDLE.events.find((e) => e.slug === slug) ?? null,
  getEventById: (id: string) =>
    BUNDLE.events.find((e) => e.id === id) ?? null,

  listPassages: () => BUNDLE.passages,
  getPassageById: (id: string) =>
    BUNDLE.passages.find((p) => p.id === id) ?? null,
  getPassageBySlug: (slug: string) =>
    BUNDLE.passages.find((p) => p.slug === slug) ?? null,

  listTopics: () => BUNDLE.topics,
  getTopicBySlug: (slug: string) =>
    BUNDLE.topics.find((t) => t.slug === slug) ?? null,

  listSources: () => BUNDLE.sources,
  getSourceBySlug: (slug: string) =>
    BUNDLE.sources.find((s) => s.slug === slug) ?? null,
  getSourceById: (id: string | null | undefined) =>
    id ? BUNDLE.sources.find((s) => s.id === id) ?? null : null,

  listScholars: () => BUNDLE.scholars,

  listEpisodes: () => BUNDLE.episodes,
  getEpisodeBySlug: (slug: string) =>
    BUNDLE.episodes.find((e) => e.slug === slug) ?? null,
  getEpisodeById: (id: string) =>
    BUNDLE.episodes.find((e) => e.id === id) ?? null,

  listMuseumExhibitions: () => BUNDLE.museumExhibitions,
  getMuseumExhibitionBySlug: (slug: string) =>
    BUNDLE.museumExhibitions.find((m) => m.slug === slug) ?? null,

  getGisAtlas: () => BUNDLE.gisAtlas,
  getSearchIndex: () => BUNDLE.searchIndex,

  getArtifactsForPlace: (placeId: string) =>
    BUNDLE.artifacts.filter((a) => a.placeId === placeId),
  getEventsForPlace: (placeId: string) =>
    BUNDLE.events.filter((e) => e.places.some((p) => p.placeId === placeId)),
  getPeopleForPlace: (placeId: string) =>
    BUNDLE.people.filter(
      (p) => p.originPlaceId === placeId || p.placeLinks.some((pl) => pl.placeId === placeId)
    ),
  getClaimsForSource: (sourceId: string) =>
    BUNDLE.claims.filter((c) => c.sourceCitations.some((sc) => sc.sourceId === sourceId)),
  getArtifactsForSource: (sourceId: string) =>
    BUNDLE.artifacts.filter((a) => a.primarySourceId === sourceId),
};

export function formatAcademicCitations(params: {
  id: string;
  title: string;
  subtitleOrAccession?: string;
  urlPath: string;
}) {
  const fullUrl = `https://testamentarchive.org${params.urlPath}`;
  const year = "2026";
  const sub = params.subtitleOrAccession ? ` (${params.subtitleOrAccession})` : "";
  return {
    sbl: `The Testament Archive, “${params.title}${sub},” Record ${params.id}, ${year}, ${fullUrl}.`,
    chicago: `The Testament Archive. “${params.title}${sub}.” Permanent Archive Record ${params.id}. Last verified December ${year}. ${fullUrl}.`,
    bibtex: `@misc{testamentarchive_${params.id.toLowerCase().replace(/[^a-z0-9]+/g, "_")},\n  author = {{The Testament Archive}},\n  title = {${params.title}${sub}},\n  note = {Permanent Record ID: ${params.id}},\n  year = {${year}},\n  url = {${fullUrl}}\n}`,
  };
}
