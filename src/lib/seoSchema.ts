import type { Metadata } from "next";
import type {
  CanonicalArtifact,
  CanonicalClaim,
  CanonicalEvent,
  CanonicalPerson,
  CanonicalPlace,
  CanonicalSource,
  CanonicalStudyDossier,
  CanonicalTopic,
} from "@/lib/archiveRepository";

export const SITE_URL = "https://testamentarchive.org";
export const PDM_URL = "https://powerdigitalmedia.org";
export const OFFICIAL_YOUTUBE_CHANNEL_URL =
  "https://www.youtube.com/@TheTestamentArchive";
export const OFFICIAL_TRAILER_VIDEO_ID = "2aJBiW4cyPA";
export const OFFICIAL_TRAILER_URL = "https://www.youtube.com/watch?v=2aJBiW4cyPA";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/media/og-testament-archive.jpg`;
export const OFFICIAL_LOGO_IMAGE = `${SITE_URL}/brand/testament-archive-logo-1000x1000.png`;
export const PDM_LOGO_IMAGE = `${PDM_URL}/logo-512x512.png`;

export function buildOfficialTrailerVideoNode(): Record<string, unknown> {
  return {
    "@type": "VideoObject",
    "@id": `${SITE_URL}/#official-channel-trailer`,
    name: "The Testament Archive | Explore the Ancient World — Official Channel Trailer",
    description:
      "Official channel and Season 01 introduction trailer for The Testament Archive—an independent historical and biblical archaeology documentary series investigating the ancient world through excavated inscriptions, papyri, numismatics, and primary texts.",
    thumbnailUrl: [
      `https://i.ytimg.com/vi/${OFFICIAL_TRAILER_VIDEO_ID}/hqdefault.jpg`,
      DEFAULT_OG_IMAGE,
    ],
    uploadDate: "2026-12-05T16:53:35-08:00",
    duration: "PT55S",
    embedUrl: `https://www.youtube.com/embed/${OFFICIAL_TRAILER_VIDEO_ID}`,
    contentUrl: OFFICIAL_TRAILER_URL,
    inLanguage: "en-US",
    publisher: { "@id": `${SITE_URL}/#organization` },
    creator: { "@id": `${SITE_URL}/#organization` },
    productionCompany: { "@id": `${PDM_URL}/#organization` },
  };
}

export interface CuratorialFaqItem {
  question: string;
  answer: string;
}

const WIKIDATA_ENTITY_SAME_AS: Record<string, string[]> = {
  // Historical & Biblical Figures
  "PER-PAUL-OF-TARSUS": ["https://www.wikidata.org/wiki/Q9200"],
  "PER-PONTIUS-PILATE": ["https://www.wikidata.org/wiki/Q51679"],
  "PER-CAIAPHAS-JOSEPH": ["https://www.wikidata.org/wiki/Q208568"],
  "PER-GAMALIEL-ELDER": ["https://www.wikidata.org/wiki/Q312316"],
  "PER-ARETAS-IV": ["https://www.wikidata.org/wiki/Q542914"],
  "PER-FLAVIUS-JOSEPHUS": ["https://www.wikidata.org/wiki/Q134461"],
  "PER-STRABO-AMASEIA": ["https://www.wikidata.org/wiki/Q45936"],
  "PER-JOHN-CHRYSOSTOM": ["https://www.wikidata.org/wiki/Q43706"],
  "PER-STEPHEN-PROTOMARTYR": ["https://www.wikidata.org/wiki/Q161794"],
  // Flagship Manuscripts & Excavated Inscriptions
  "MS-P46-MICH-6238": ["https://www.wikidata.org/wiki/Q676349"],
  "ART-CAESAREA-PILATE-TIBERIEUM-IAA1961": ["https://www.wikidata.org/wiki/Q592089"],
  "ART-JERUSALEM-CAIAPHAS-OSSUARY-IAA1990": ["https://www.wikidata.org/wiki/Q1721398"],
  "ART-JERUSALEM-TEMPLE-SOREG-OGIS598": ["https://www.wikidata.org/wiki/Q1434338"],
  "ART-JERUSALEM-THEODOTOS-SYNAGOGUE-CIJ1404": ["https://www.wikidata.org/wiki/Q7782192"],
  "ART-DAMASCUS-VIA-RECTA-ARCH": ["https://www.wikidata.org/wiki/Q1571066"],
  "ART-MET-ROMAN-MILITARY-DIPLOMA-23-160-32": ["https://www.wikidata.org/wiki/Q746368"],
};

export function extractDossierLeadAbstract(
  dossier?: CanonicalStudyDossier | null
): string | undefined {
  return dossier?.studySections?.[0]?.paragraphs?.[0];
}

export function extractDossierKeywords(dossier?: CanonicalStudyDossier | null): string[] {
  if (!dossier) return [];
  const out: string[] = [];
  for (const lx of dossier.lexicalNotes ?? []) {
    if (lx.transliteration) out.push(lx.transliteration);
    if (lx.termOriginal) out.push(lx.termOriginal);
    if (lx.gloss) out.push(lx.gloss);
  }
  for (const wt of (dossier.primaryWitnesses ?? []).slice(0, 3)) {
    if (wt.sourceLabel) out.push(wt.sourceLabel);
  }
  return Array.from(new Set(out)).slice(0, 14);
}

export function formatConciseSeoTitle(rawTitle: string, maxChars: number = 58): string {
  // Strip trailing internal record IDs e.g. "(CLM-HIS-...)" while keeping real dates/shelfmarks
  let cleaned = rawTitle
    .replace(/\s*\((?:CLM|ART|MS|PER|GEO|EVT|TOP|SRC)-[A-Z0-9-]+\)\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length <= maxChars) return cleaned;
  // Prefer clean break on colon/em-dash if first segment is substantive
  const segMatch = cleaned.split(/\s+[—–:]\s+/);
  if (segMatch[0] && segMatch[0].length >= 28 && segMatch[0].length <= maxChars) {
    return segMatch[0].trim();
  }
  return `${cleaned.slice(0, maxChars - 1).replace(/\s+\S*$/, "").trim()}…`;
}

function enrichScholarlyArticleWithMonograph(
  articleNode: Record<string, unknown>,
  pageUrl: string,
  dossier?: CanonicalStudyDossier | null
): void {
  articleNode.publishingPrinciples = `${SITE_URL}/scholars/`;
  articleNode.editor = { "@id": `${PDM_URL}/#damein-donald` };
  if (!dossier || !dossier.studySections || dossier.studySections.length === 0) {
    return;
  }

  let words = 0;
  for (const s of dossier.studySections) {
    words += s.heading.split(/\s+/).length;
    for (const p of s.paragraphs) words += p.split(/\s+/).length;
  }
  for (const l of dossier.lexicalNotes ?? []) {
    words += l.analysis.split(/\s+/).length + 6;
  }
  for (const w of dossier.primaryWitnesses ?? []) {
    words += w.englishTranslation.split(/\s+/).length + w.studyNote.split(/\s+/).length;
  }
  const readMins = Math.max(3, Math.round(words / 210));

  articleNode.wordCount = words;
  articleNode.timeRequired = `PT${readMins}M`;
  articleNode.articleSection = dossier.studySections.map((s) => s.heading);

  const existingCitations = Array.isArray(articleNode.citation)
    ? (articleNode.citation as string[])
    : [];
  const mergedCitations = Array.from(
    new Set([...existingCitations, ...(dossier.bibliography ?? [])])
  );
  if (mergedCitations.length > 0) {
    articleNode.citation = mergedCitations;
  }

  const kwTerms = extractDossierKeywords(dossier);
  if (kwTerms.length > 0) {
    articleNode.keywords = kwTerms.join(", ");
  }

  if ((dossier.lexicalNotes ?? []).length > 0) {
    articleNode.mentions = dossier.lexicalNotes.map((lx) => ({
      "@type": "DefinedTerm",
      name: lx.termOriginal,
      alternateName: lx.transliteration,
      description: `${lx.gloss} — ${lx.analysis.slice(0, 220)}`,
    }));
  }

  const parts: Record<string, unknown>[] = dossier.studySections.map((sec, idx) => ({
    "@type": "WebPageElement",
    "@id": `${pageUrl}#study-sec-${idx + 1}`,
    name: sec.heading,
    url: `${pageUrl}#study-sec-${idx + 1}`,
  }));
  if ((dossier.lexicalNotes ?? []).length > 0) {
    parts.push({
      "@type": "WebPageElement",
      "@id": `${pageUrl}#study-lexical-apparatus`,
      name: "Philological, Epigraphic & Technical Apparatus",
      url: `${pageUrl}#study-lexical-apparatus`,
    });
  }
  if ((dossier.primaryWitnesses ?? []).length > 0) {
    parts.push({
      "@type": "WebPageElement",
      "@id": `${pageUrl}#study-primary-witnesses`,
      name: "Side-by-Side Primary Textual & Scriptural Witnesses",
      url: `${pageUrl}#study-primary-witnesses`,
    });
  }
  if ((dossier.bibliography ?? []).length > 0) {
    parts.push({
      "@type": "WebPageElement",
      "@id": `${pageUrl}#study-bibliography`,
      name: "Critical Editions & Secondary Scholarship Bibliography",
      url: `${pageUrl}#study-bibliography`,
    });
  }
  articleNode.hasPart = parts;
}

const WIKIDATA_AUTHORITY_TOPICS = [
  {
    "@type": "DefinedTerm",
    name: "Biblical archaeology",
    sameAs: "https://www.wikidata.org/wiki/Q794700",
  },
  {
    "@type": "DefinedTerm",
    name: "Second Temple Judaism",
    sameAs: "https://www.wikidata.org/wiki/Q1266810",
  },
  {
    "@type": "DefinedTerm",
    name: "Epigraphy",
    sameAs: "https://www.wikidata.org/wiki/Q181098",
  },
  {
    "@type": "DefinedTerm",
    name: "Papyrology",
    sameAs: "https://www.wikidata.org/wiki/Q757214",
  },
  {
    "@type": "DefinedTerm",
    name: "Numismatics",
    sameAs: "https://www.wikidata.org/wiki/Q631286",
  },
  {
    "@type": "DefinedTerm",
    name: "New Testament textual criticism",
    sameAs: "https://www.wikidata.org/wiki/Q1979144",
  },
  {
    "@type": "DefinedTerm",
    name: "Koine Greek",
    sameAs: "https://www.wikidata.org/wiki/Q107358",
  },
  {
    "@type": "DefinedTerm",
    name: "Roman Near East",
    sameAs: "https://www.wikidata.org/wiki/Q3399982",
  },
];

export function ogCardUrlForPath(canonicalPath: string): string {
  const clean = canonicalPath.replace(/^\/+|\/+$/g, "");
  if (!clean) return `${SITE_URL}/og/home.jpg`;
  return `${SITE_URL}/og/${clean}.jpg`;
}

export function resolveRichMetaDescription(
  primary: string,
  ...fallbacks: Array<string | null | undefined>
): string {
  const candidates = [primary, ...fallbacks]
    .map((c) =>
      (c ?? "")
        .replace(/\s*\((?:CLM|ART|MS|PER|GEO|EVT|TOP|SRC)-[A-Z0-9-]+\)\s*/gi, " ")
        .replace(/\s+/g, " ")
        .trim()
    )
    .filter((c) => c.length > 0);

  const chosen =
    candidates.find((c) => c.length >= 92) ??
    candidates[0] ??
    "Peer-audited primary archaeological, epigraphic, and manuscript research from The Testament Archive.";

  if (chosen.length <= 152) return chosen;
  return `${chosen.slice(0, 149).replace(/\s+\S*$/, "").replace(/[.,;:—–-]+$/, "").trim()}...`;
}

export function buildInstitutionalMetadata({
  title,
  description,
  canonicalPath,
  imageUrl,
  keywords = [],
  ogType = "article",
  noIndex = false,
  recordId,
  fullScholarlyTitle,
  section,
  publishedDate = "2026-12-03",
  modifiedDate = "2026-12-03",
  fallbackDescriptions = [],
}: {
  title: string;
  description: string;
  canonicalPath: string;
  imageUrl?: string | null;
  keywords?: string[];
  ogType?: "website" | "article" | "profile";
  noIndex?: boolean;
  recordId?: string;
  fullScholarlyTitle?: string;
  section?: string;
  publishedDate?: string;
  modifiedDate?: string;
  fallbackDescriptions?: Array<string | null | undefined>;
}): Metadata {
  const normalizedPath = canonicalPath.startsWith("/")
    ? canonicalPath
    : `/${canonicalPath}`;
  const fullUrl = `${SITE_URL}${normalizedPath}`;
  const ogImg = imageUrl
    ? imageUrl.startsWith("http")
      ? imageUrl
      : `${SITE_URL}${imageUrl}`
    : ogCardUrlForPath(normalizedPath);
  const seoTitle = formatConciseSeoTitle(title, 58);
  const cleanDesc = resolveRichMetaDescription(description, ...fallbackDescriptions);
  const fullCitationTitle = (fullScholarlyTitle || title).replace(/\s+/g, " ").trim();

  const mergedKeywords = Array.from(
    new Set([
      "The Testament Archive",
      "biblical archaeology",
      "Second Temple Judaism",
      "New Testament history",
      "primary inscriptions",
      "ancient manuscripts",
      ...keywords.filter(Boolean),
    ])
  );

  const isScholarlyMonograph = Boolean(recordId) || ogType === "article" || ogType === "profile";
  const highwireDatePub = publishedDate.replace(/-/g, "/");
  const highwireDateMod = modifiedDate.replace(/-/g, "/");

  const otherMeta: Record<string, string | string[]> = {
    "DC.title": fullCitationTitle,
    "DC.creator": "The Testament Archive Research Institution",
    "DC.publisher": "The Testament Archive (Power Digital Media LLC)",
    "DC.identifier": recordId || fullUrl,
    "DC.date": modifiedDate,
    "DC.language": "en-US",
    "DC.rights": `${SITE_URL}/scholars/`,
  };

  if (isScholarlyMonograph && !noIndex) {
    otherMeta["citation_title"] = fullCitationTitle;
    otherMeta["citation_author"] = [
      "Donald, Damein",
      "The Testament Archive Research Institution",
    ];
    otherMeta["citation_publication_date"] = highwireDatePub;
    otherMeta["citation_online_date"] = highwireDateMod;
    otherMeta["citation_journal_title"] =
      "The Testament Archive Monograph & Epigraphic Series";
    otherMeta["citation_publisher"] =
      "The Testament Archive (Power Digital Media LLC)";
    otherMeta["citation_technical_report_institution"] = "The Testament Archive";
    if (recordId) {
      otherMeta["citation_technical_report_number"] = recordId;
    }
    otherMeta["citation_public_url"] = fullUrl;
    otherMeta["citation_fulltext_html_url"] = fullUrl;
    otherMeta["citation_language"] = "en";
    otherMeta["citation_keywords"] = mergedKeywords.slice(0, 12).join("; ");
  }

  const sharedImageObj = {
    url: ogImg,
    secureUrl: ogImg,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: `${seoTitle} — The Testament Archive`,
  };

  const openGraphBlock: Metadata["openGraph"] =
    ogType === "article"
      ? {
          title: `${seoTitle} | The Testament Archive`,
          description: cleanDesc,
          url: fullUrl,
          siteName: "The Testament Archive",
          locale: "en_US",
          type: "article",
          publishedTime: `${publishedDate}T00:00:00Z`,
          modifiedTime: `${modifiedDate}T00:00:00Z`,
          section: section || "Biblical & Archaeological Research",
          authors: [`${SITE_URL}/scholars/`],
          tags: mergedKeywords.slice(0, 8),
          images: [sharedImageObj],
        }
      : {
          title: `${seoTitle} | The Testament Archive`,
          description: cleanDesc,
          url: fullUrl,
          siteName: "The Testament Archive",
          locale: "en_US",
          type: ogType,
          images: [sharedImageObj],
        };

  return {
    title: seoTitle,
    description: cleanDesc,
    keywords: mergedKeywords,
    authors: [
      { name: "The Testament Archive Research Institution", url: SITE_URL },
      { name: "Damein Donald", url: `${SITE_URL}/contact/` },
      { name: "Power Digital Media LLC", url: PDM_URL },
    ],
    creator: "The Testament Archive",
    publisher: "The Testament Archive (Power Digital Media LLC)",
    alternates: {
      canonical: fullUrl,
    },
    robots: {
      index: !noIndex,
      follow: true,
      nocache: false,
      googleBot: {
        index: !noIndex,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: openGraphBlock,
    twitter: {
      card: "summary_large_image",
      title: `${seoTitle} | The Testament Archive`,
      description: cleanDesc,
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: `${seoTitle} — The Testament Archive`,
        },
      ],
    },
    other: otherMeta,
  };
}

export function buildBreadcrumbNode(
  crumbs: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

/**
 * Root Institutional Entity Graph (`layout.tsx`):
 * Establishes Google-eligible Organization + ResearchOrganization + ArchiveOrganization,
 * explicit bidirectional parentOrganization/subOrganization entity bridge to Power Digital Media LLC,
 * Virtual Museum department, WebSite (Site Names), DefinedTermSet (5-Tier Epistemic Standard),
 * and CreativeWorkSeries. Uses zero deprecated or restricted Google rich-result types.
 */
export function buildRootInstitutionGraph(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "Corporation"],
        "@id": `${PDM_URL}/#organization`,
        name: "Power Digital Media LLC",
        url: PDM_URL,
        logo: PDM_LOGO_IMAGE,
        telephone: "+1-601-446-2393",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jackson",
          addressRegion: "MS",
          addressCountry: "US",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "executive production & digital infrastructure",
          email: "damein@powerdigitalmedia.org",
          telephone: "+1-601-446-2393",
          url: PDM_URL,
        },
        founder: {
          "@type": "Person",
          "@id": `${PDM_URL}/#damein-donald`,
          name: "Damein Donald",
          jobTitle: "Executive Producer & Lead Infrastructure Architect",
          worksFor: { "@id": `${PDM_URL}/#organization` },
        },
        subOrganization: { "@id": `${SITE_URL}/#organization` },
        sameAs: [PDM_URL],
      },
      {
        "@type": ["Organization", "ResearchOrganization", "ArchiveOrganization"],
        "@id": `${SITE_URL}/#organization`,
        name: "The Testament Archive",
        alternateName: [
          "Testament Archive",
          "The Testament Archive Research Institution",
        ],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: OFFICIAL_LOGO_IMAGE,
          contentUrl: OFFICIAL_LOGO_IMAGE,
          width: 1000,
          height: 1000,
          caption: "The Testament Archive Official Institutional Seal",
        },
        image: OFFICIAL_LOGO_IMAGE,
        description:
          "Independent biblical, historical, and archaeological research institution uniting a five-tier epistemic knowledge base, primary epigraphy and papyrology catalog, Pleiades/Itiner-e GIS atlas, documentary series, and Unreal Engine 5.8 virtual museum.",
        email: "damein@testamentarchive.org",
        publishingPrinciples: `${SITE_URL}/scholars/`,
        correctionsPolicy: `${SITE_URL}/scholars/`,
        parentOrganization: { "@id": `${PDM_URL}/#organization` },
        founder: { "@id": `${PDM_URL}/#damein-donald` },
        department: { "@id": `${SITE_URL}/#virtual-museum` },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "academic & scholarly outreach",
            email: "outreach@testamentarchive.org",
            url: `${SITE_URL}/scholars/`,
          },
          {
            "@type": "ContactPoint",
            contactType: "museum & archival permissions",
            email: "permissions@testamentarchive.org",
            url: `${SITE_URL}/contact/`,
          },
        ],
        knowsAbout: WIKIDATA_AUTHORITY_TOPICS,
        sameAs: [SITE_URL, OFFICIAL_YOUTUBE_CHANNEL_URL, PDM_URL],
      },
      {
        "@type": "Museum",
        "@id": `${SITE_URL}/#virtual-museum`,
        name: "The Testament Archive Virtual Museum",
        url: `${SITE_URL}/museum/`,
        description:
          "First-person Unreal Engine 5.8 and WebGL virtual archaeological museum synchronized directly with The Testament Archive Knowledge Base.",
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "The Testament Archive",
        alternateName: ["Testament Archive", "testamentarchive.org"],
        publisher: { "@id": `${SITE_URL}/#organization` },
        creator: { "@id": `${PDM_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": ["CreativeWorkSeries", "TVSeries"],
        "@id": `${SITE_URL}/#series`,
        name: "The Testament Archive Documentary Series",
        url: `${SITE_URL}/episodes/`,
        sameAs: [OFFICIAL_YOUTUBE_CHANNEL_URL],
        trailer: { "@id": `${SITE_URL}/#official-channel-trailer` },
        producer: { "@id": `${SITE_URL}/#organization` },
        productionCompany: { "@id": `${PDM_URL}/#organization` },
        genre: ["Historical Documentary", "Biblical Archaeology", "Ancient History"],
      },
    ],
  };
}

/**
 * Home & Open Research Dataset Graph (`page.tsx`):
 * Eligible for Google Dataset Search + VideoObject + BreadcrumbList + DefinedTermSet.
 */
export function buildHomeDatasetGraph(asOfDate: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([{ name: "Home", path: "/" }]),
      buildOfficialTrailerVideoNode(),
      {
        "@type": "Dataset",
        "@id": `${SITE_URL}/#dataset`,
        name: "The Testament Archive — Canonical Biblical, Epigraphic & Archaeological Knowledge Graph",
        description:
          "Structured, provenance-audited dataset of ancient Mediterranean and Second Temple Judean inscriptions, papyri, numismatics, prosopography, Pleiades GIS coordinates, and epistemic historical claims.",
        url: `${SITE_URL}/`,
        identifier: "testament-archive-kb-v3.0.1",
        version: "3.0.1",
        isAccessibleForFree: true,
        license: `${SITE_URL}/scholars/`,
        creator: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        producer: { "@id": `${PDM_URL}/#organization` },
        dateModified: asOfDate,
        temporalCoverage: "-0330/0600",
        keywords: [
          "biblical archaeology",
          "Second Temple Judaism",
          "New Testament epigraphy",
          "Papyrus 46",
          "Pontius Pilate inscription",
          "Caiaphas ossuary",
          "Saul of Tarsus",
          "Pleiades ancient geography",
        ],
        distribution: [
          {
            "@type": "DataDownload",
            name: "Schema.org Linked-Data Knowledge Graph (JSON-LD)",
            encodingFormat: "application/ld+json",
            contentUrl: `${SITE_URL}/api-static/ai-citation-graph.json`,
          },
          {
            "@type": "DataDownload",
            name: "Complete Scholarly Markdown Corpus (llms-full.txt)",
            encodingFormat: "text/markdown",
            contentUrl: `${SITE_URL}/llms-full.txt`,
          },
          {
            "@type": "DataDownload",
            name: "Unreal Engine 5.8 Museum Manifest (JSON)",
            encodingFormat: "application/json",
            contentUrl: `${SITE_URL}/api-static/museum_manifest_v1.json`,
          },
        ],
      },
      {
        "@type": "DefinedTermSet",
        "@id": `${SITE_URL}/scholars/#epistemic-taxonomy`,
        name: "The Testament Archive Five-Tier Epistemic Historical Grading Standard",
        url: `${SITE_URL}/scholars/`,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function buildArtifactFaqAndGraph(
  artifact: CanonicalArtifact,
  asOfDate: string
): { faqs: CuratorialFaqItem[]; jsonLd: Record<string, unknown> } {
  const pagePath = `/artifacts/${artifact.slug}/`;
  const defaultFaqs: CuratorialFaqItem[] = [
    {
      question: `What is ${artifact.title} and where is it preserved?`,
      answer: `${artifact.title} (Permanent Record ID: ${artifact.id}; Accession: ${artifact.accession}) is a ${artifact.dateDisplay} ${artifact.artifactClass.toLowerCase().replace(/_/g, " ")} held by ${artifact.holdingInstitution}. Provenance: ${artifact.discoveryProvenance}`,
    },
    {
      question: `What does the original ${artifact.originalLanguage} text or object detail on ${artifact.title} record?`,
      answer: `Original ${artifact.originalLanguage} text/feature: "${artifact.inscriptionOrObjectText}" — Scholarly translation: "${artifact.scholarlyTranslation}"`,
    },
    {
      question: `What does ${artifact.title} historically demonstrate for biblical and ancient research?`,
      answer: `${artifact.whatItDemonstrates} (Classified by The Testament Archive as ${artifact.epistemicCategory.replace(/_/g, " ")}, Evidentiary Tier: ${artifact.confidenceLevel}).`,
    },
    {
      question: `What are the critical evidentiary boundaries—what does ${artifact.title} NOT prove?`,
      answer: artifact.whatItDoesNotDemonstrate,
    },
  ];
  const customFaqs = artifact.studyDossier?.curatorialFaqs;
  const faqs = customFaqs && customFaqs.length > 0 ? customFaqs : defaultFaqs;

  const primary3d = artifact.models3d.find((m) => m.allowBrowserWebgl && m.webglGlbUrl);
  const imgUrl = artifact.imageUrl ? `${SITE_URL}${artifact.imageUrl}` : DEFAULT_OG_IMAGE;

  const entityNode: Record<string, unknown> = {
    "@type": ["ArchiveComponent", "VisualArtwork"],
    "@id": `${SITE_URL}${pagePath}#artifact`,
    identifier: [
      { "@type": "PropertyValue", propertyID: "PermanentRecordID", value: artifact.id },
      { "@type": "PropertyValue", propertyID: "MuseumAccession", value: artifact.accession },
      { "@type": "PropertyValue", propertyID: "EpistemicCategory", value: artifact.epistemicCategory },
      { "@type": "PropertyValue", propertyID: "ConfidenceTier", value: artifact.confidenceLevel },
      { "@type": "PropertyValue", propertyID: "ObjectAuthenticity", value: artifact.objectAuthenticityClass },
    ],
    name: artifact.title,
    description: artifact.whatItDemonstrates,
    url: `${SITE_URL}${pagePath}`,
    image: imgUrl,
    temporalCoverage: artifact.dateDisplay,
    inLanguage: artifact.originalLanguage,
    material: artifact.materialAndDimensions,
    creditText: artifact.attributionCredit || artifact.holdingInstitution,
    holdingArchive: {
      "@type": "ArchiveOrganization",
      name: artifact.holdingInstitution,
      url: artifact.institutionalUrl,
    },
    isPartOf: { "@id": `${SITE_URL}/#dataset` },
    ...(WIKIDATA_ENTITY_SAME_AS[artifact.id]
      ? { sameAs: WIKIDATA_ENTITY_SAME_AS[artifact.id] }
      : {}),
  };
  if (primary3d?.webglGlbUrl) {
    entityNode.subjectOf = {
      "@type": "3DModel",
      name: primary3d.title,
      description: primary3d.mandatoryDisclosure,
      contentUrl: `${SITE_URL}${primary3d.webglGlbUrl}`,
      encodingFormat: "model/gltf-binary",
      encoding: {
        "@type": "MediaObject",
        contentUrl: `${SITE_URL}${primary3d.webglGlbUrl}`,
        encodingFormat: "model/gltf-binary",
      },
    };
  }

  const articleNode: Record<string, unknown> = {
    "@type": ["Article", "ScholarlyArticle"],
    "@id": `${SITE_URL}${pagePath}#dossier`,
    headline: `${artifact.title} — Archaeological & Epigraphic Catalog Dossier`,
    abstract: artifact.whatItDemonstrates,
    description: artifact.whatItDemonstrates,
    image: imgUrl,
    datePublished: asOfDate,
    dateModified: asOfDate,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@id": `${SITE_URL}${pagePath}#artifact` },
    mainEntityOfPage: `${SITE_URL}${pagePath}`,
  };
  enrichScholarlyArticleWithMonograph(
    articleNode,
    `${SITE_URL}${pagePath}`,
    artifact.studyDossier
  );

  return {
    faqs,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbNode([
          { name: "Home", path: "/" },
          { name: "Artifact Vault", path: "/artifacts/" },
          { name: artifact.title, path: pagePath },
        ]),
        entityNode,
        articleNode,
      ],
    },
  };
}

export function buildClaimFaqAndGraph(
  claim: CanonicalClaim,
  citationTitles: string[],
  asOfDate: string
): { faqs: CuratorialFaqItem[]; jsonLd: Record<string, unknown> } {
  const pagePath = `/research/${claim.slug}/`;
  const defaultFaqs: CuratorialFaqItem[] = [
    {
      question: `What does primary historical and biblical evidence show regarding: ${claim.subject}?`,
      answer: `${claim.claimStatement} (Evidentiary Tier: ${claim.confidenceLevel}; Category: ${claim.epistemicCategory.replace(/_/g, " ")}; Record ID: ${claim.id}).`,
    },
    {
      question: `What scholarly disagreements or competing interpretations exist on ${claim.subject}?`,
      answer: claim.scholarlyDisagreements,
    },
    {
      question: `What are the historical limitations and evidentiary boundaries of this research claim?`,
      answer: `${claim.evidenceScope} Limitations: ${claim.historicalLimitations}`,
    },
  ];
  const customFaqs = claim.studyDossier?.curatorialFaqs;
  const faqs = customFaqs && customFaqs.length > 0 ? customFaqs : defaultFaqs;

  const claimArticleNode: Record<string, unknown> = {
    "@type": ["Article", "ScholarlyArticle", "Claim"],
    "@id": `${SITE_URL}${pagePath}#article`,
    identifier: [
      { "@type": "PropertyValue", propertyID: "PermanentRecordID", value: claim.id },
      { "@type": "PropertyValue", propertyID: "EpistemicCategory", value: claim.epistemicCategory },
      { "@type": "PropertyValue", propertyID: "ConfidenceTier", value: claim.confidenceLevel },
    ],
    headline: claim.subject,
    name: claim.subject,
    abstract: claim.claimStatement,
    description: claim.publicationSummary,
    image: DEFAULT_OG_IMAGE,
    datePublished: asOfDate,
    dateModified: asOfDate,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    citation: citationTitles,
    isPartOf: { "@id": `${SITE_URL}/#dataset` },
    mainEntityOfPage: `${SITE_URL}${pagePath}`,
  };
  enrichScholarlyArticleWithMonograph(
    claimArticleNode,
    `${SITE_URL}${pagePath}`,
    claim.studyDossier
  );

  return {
    faqs,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbNode([
          { name: "Home", path: "/" },
          { name: "Research Archive", path: "/research/" },
          { name: claim.subject, path: pagePath },
        ]),
        claimArticleNode,
      ],
    },
  };
}

export function buildPersonFaqAndGraph(
  person: CanonicalPerson,
  asOfDate: string
): { faqs: CuratorialFaqItem[]; jsonLd: Record<string, unknown> } {
  const pagePath = `/people/${person.slug}/`;
  const unknownsText =
    person.explicitUnknowns.length > 0
      ? `The Testament Archive explicitly stamps the following unattested details [UNKNOWN] rather than repeating later speculation: ${person.explicitUnknowns.join("; ")}.`
      : "Surviving primary texts document the figure's attested public office while leaving private undocumented years unassumed.";

  const defaultFaqs: CuratorialFaqItem[] = [
    {
      question: `Who was ${person.canonicalName} in ancient and biblical history?`,
      answer: `${person.canonicalName} (${person.lifespanDisplay}; Record ID: ${person.id}) — ${person.historicalBiography}`,
    },
    {
      question: `What archaeological and extrabiblical primary sources attest to ${person.canonicalName}?`,
      answer: person.extrabiblicalAttestation,
    },
    {
      question: `What biographical details about ${person.canonicalName} remain historically [UNKNOWN]?`,
      answer: unknownsText,
    },
  ];
  const customFaqs = person.studyDossier?.curatorialFaqs;
  const faqs = customFaqs && customFaqs.length > 0 ? customFaqs : defaultFaqs;

  const personArticleNode: Record<string, unknown> = {
    "@type": ["Article", "ScholarlyArticle"],
    "@id": `${SITE_URL}${pagePath}#dossier`,
    headline: `${person.canonicalName} (${person.lifespanDisplay}) — Prosopographical & Biblical Dossier`,
    description: person.historicalBiography,
    image: DEFAULT_OG_IMAGE,
    datePublished: asOfDate,
    dateModified: asOfDate,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@id": `${SITE_URL}${pagePath}#person` },
    mainEntityOfPage: `${SITE_URL}${pagePath}`,
  };
  enrichScholarlyArticleWithMonograph(
    personArticleNode,
    `${SITE_URL}${pagePath}`,
    person.studyDossier
  );

  return {
    faqs,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbNode([
          { name: "Home", path: "/" },
          { name: "Historical & Biblical Figures", path: "/people/" },
          { name: person.canonicalName, path: pagePath },
        ]),
        {
          "@type": "ProfilePage",
          "@id": `${SITE_URL}${pagePath}#profile`,
          name: `${person.canonicalName} — Historical & Prosopographical Dossier`,
          dateModified: asOfDate,
          url: `${SITE_URL}${pagePath}`,
          mainEntity: {
            "@type": "Person",
            "@id": `${SITE_URL}${pagePath}#person`,
            identifier: person.id,
            name: person.canonicalName,
            alternateName: person.alternativeNames,
            jobTitle: person.rolesAndTitles,
            description: person.historicalBiography,
            ...(WIKIDATA_ENTITY_SAME_AS[person.id]
              ? { sameAs: WIKIDATA_ENTITY_SAME_AS[person.id] }
              : {}),
          },
        },
        personArticleNode,
      ],
    },
  };
}

export function buildPlaceFaqAndGraph(
  place: CanonicalPlace,
  asOfDate: string
): { faqs: CuratorialFaqItem[]; jsonLd: Record<string, unknown> } {
  const pagePath = `/places/${place.slug}/`;
  const defaultFaqs: CuratorialFaqItem[] = [
    {
      question: `Where was ancient ${place.ancientName} (${place.modernName}) located in the first century?`,
      answer: `${place.ancientName} (modern ${place.modernName}, ${place.modernCountry}; Record ID: ${place.id}) lay within ${place.province1stC} at coordinates ${place.latitude.toFixed(4)}°N, ${place.longitude.toFixed(4)}°E${place.pleiadesId ? ` (Pleiades Gazetteer ID: ${place.pleiadesId})` : ""}.`,
    },
    {
      question: `What have archaeological excavations uncovered at ${place.ancientName}?`,
      answer: place.archaeologicalSummary,
    },
    {
      question: `What chronological strata and route uncertainties apply to ${place.ancientName}?`,
      answer: `${place.chronologicalChanges} Route & border precision: ${place.routeUncertainty}`,
    },
  ];
  const customFaqs = place.studyDossier?.curatorialFaqs;
  const faqs = customFaqs && customFaqs.length > 0 ? customFaqs : defaultFaqs;

  const placeNode: Record<string, unknown> = {
    "@type": ["Place", "LandmarksOrHistoricalBuildings"],
    "@id": `${SITE_URL}${pagePath}#place`,
    identifier: place.id,
    name: `${place.ancientName} (${place.modernName})`,
    description: place.archaeologicalSummary,
    url: `${SITE_URL}${pagePath}`,
    geo: {
      "@type": "GeoCoordinates",
      latitude: place.latitude,
      longitude: place.longitude,
    },
  };
  if (place.pleiadesUri) {
    placeNode.sameAs = [place.pleiadesUri];
  }

  const placeArticleNode: Record<string, unknown> = {
    "@type": ["Article", "ScholarlyArticle"],
    "@id": `${SITE_URL}${pagePath}#dossier`,
    headline: `${place.ancientName} (${place.modernName}) — Archaeological & Historical Gazetteer`,
    description: place.archaeologicalSummary,
    image: DEFAULT_OG_IMAGE,
    datePublished: asOfDate,
    dateModified: asOfDate,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@id": `${SITE_URL}${pagePath}#place` },
    spatialCoverage: { "@id": `${SITE_URL}${pagePath}#place` },
    mainEntityOfPage: `${SITE_URL}${pagePath}`,
  };
  enrichScholarlyArticleWithMonograph(
    placeArticleNode,
    `${SITE_URL}${pagePath}`,
    place.studyDossier
  );

  return {
    faqs,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbNode([
          { name: "Home", path: "/" },
          { name: "Archaeological Locations", path: "/places/" },
          { name: place.ancientName, path: pagePath },
        ]),
        placeNode,
        placeArticleNode,
      ],
    },
  };
}

export function buildEventFaqAndGraph(
  event: CanonicalEvent,
  asOfDate: string
): { faqs: CuratorialFaqItem[]; jsonLd: Record<string, unknown> } {
  const pagePath = `/events/${event.slug}/`;
  const defaultFaqs: CuratorialFaqItem[] = [
    {
      question: `How do historians and archaeologists date "${event.title}"?`,
      answer: `Dated to ${event.dateDisplay} (Precision: ${event.datePrecision}; Record ID: ${event.id}). Chronological anchor basis: ${event.chronologicalAnchorBasis}`,
    },
    {
      question: `What happened during ${event.title} and why is it historically significant?`,
      answer: `${event.eventSummary} ${event.historicalContext}`,
    },
    {
      question: `What chronological uncertainties remain regarding ${event.title}?`,
      answer: event.chronologicalUncertainties,
    },
  ];
  const customFaqs = event.studyDossier?.curatorialFaqs;
  const faqs = customFaqs && customFaqs.length > 0 ? customFaqs : defaultFaqs;

  const eventArticleNode: Record<string, unknown> = {
    "@type": ["Article", "ScholarlyArticle"],
    "@id": `${SITE_URL}${pagePath}#event-dossier`,
    identifier: [
      { "@type": "PropertyValue", propertyID: "PermanentRecordID", value: event.id },
      { "@type": "PropertyValue", propertyID: "DatePrecision", value: event.datePrecision },
      { "@type": "PropertyValue", propertyID: "ConfidenceTier", value: event.confidenceLevel },
    ],
    headline: `${event.title} (${event.dateDisplay})`,
    name: `${event.title} (${event.dateDisplay})`,
    abstract: event.eventSummary,
    description: event.eventSummary,
    temporalCoverage: event.dateDisplay,
    image: DEFAULT_OG_IMAGE,
    datePublished: asOfDate,
    dateModified: asOfDate,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}${pagePath}`,
  };
  enrichScholarlyArticleWithMonograph(
    eventArticleNode,
    `${SITE_URL}${pagePath}`,
    event.studyDossier
  );

  return {
    faqs,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbNode([
          { name: "Home", path: "/" },
          { name: "Chronological Events", path: "/events/" },
          { name: event.title, path: pagePath },
        ]),
        eventArticleNode,
      ],
    },
  };
}

export function buildTopicFaqAndGraph(
  topic: CanonicalTopic,
  asOfDate: string
): { faqs: CuratorialFaqItem[]; jsonLd: Record<string, unknown> } {
  const pagePath = `/topics/${topic.slug}/`;
  const defaultFaqs: CuratorialFaqItem[] = [
    {
      question: `What is the central biblical and philological thesis of "${topic.title}"?`,
      answer: `${topic.thesisSummary} (Record ID: ${topic.id}; Category: ${topic.epistemicCategory.replace(/_/g, " ")}; Tier: ${topic.confidenceLevel}).`,
    },
    {
      question: `What original-language scriptural and historical context governs this study?`,
      answer: `${topic.scripturalFoundation} Historical context: ${topic.historicalContext}`,
    },
    {
      question: `How do theological frameworks and scholarly debates address this topic?`,
      answer: `${topic.dispensationalDistinctions} Scholarly perspectives: ${topic.scholarlyDebates}`,
    },
  ];
  const customFaqs = topic.studyDossier?.curatorialFaqs;
  const faqs = customFaqs && customFaqs.length > 0 ? customFaqs : defaultFaqs;

  const topicArticleNode: Record<string, unknown> = {
    "@type": ["Article", "ScholarlyArticle"],
    "@id": `${SITE_URL}${pagePath}#topic`,
    identifier: [
      { "@type": "PropertyValue", propertyID: "PermanentRecordID", value: topic.id },
      { "@type": "PropertyValue", propertyID: "EpistemicCategory", value: topic.epistemicCategory },
      { "@type": "PropertyValue", propertyID: "ConfidenceTier", value: topic.confidenceLevel },
    ],
    headline: topic.title,
    name: topic.title,
    abstract: topic.thesisSummary,
    description: topic.thesisSummary,
    image: DEFAULT_OG_IMAGE,
    datePublished: asOfDate,
    dateModified: asOfDate,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}${pagePath}`,
  };
  enrichScholarlyArticleWithMonograph(
    topicArticleNode,
    `${SITE_URL}${pagePath}`,
    topic.studyDossier
  );

  return {
    faqs,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbNode([
          { name: "Home", path: "/" },
          { name: "Passages & Topics", path: "/topics/" },
          { name: topic.title, path: pagePath },
        ]),
        topicArticleNode,
      ],
    },
  };
}

export function buildSourceGraphAndFaqs(
  source: CanonicalSource,
  asOfDate: string
): { jsonLd: Record<string, unknown>; faqs: CuratorialFaqItem[] } {
  const pagePath = `/sources/${source.slug}/`;
  const defaultFaqs: CuratorialFaqItem[] = [
    {
      question: `What is the historical significance of ${source.authorOrInstitution}, ${source.title} (${source.locator})?`,
      answer: `${source.historicalSignificance} Composed or redacted ${source.compositionDate} in ${source.originalLanguage} (Edition: ${source.editionOrPublication}).`,
    },
    {
      question: `What are the redactional and evidentiary limits of ${source.title} (${source.locator})?`,
      answer: source.historicalLimitations,
    },
  ];
  const customFaqs = source.studyDossier?.curatorialFaqs;
  const faqs = customFaqs && customFaqs.length > 0 ? customFaqs : defaultFaqs;

  const sourceArticleNode: Record<string, unknown> = {
    "@type": ["Article", "ScholarlyArticle"],
    "@id": `${SITE_URL}${pagePath}#source`,
    identifier: source.id,
    headline: `${source.authorOrInstitution} — ${source.title} (${source.locator})`,
    name: `${source.authorOrInstitution} — ${source.title}`,
    abstract: source.historicalSignificance,
    description: source.historicalSignificance,
    inLanguage: source.originalLanguage,
    image: DEFAULT_OG_IMAGE,
    datePublished: asOfDate,
    dateModified: asOfDate,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#dataset` },
    mainEntityOfPage: `${SITE_URL}${pagePath}`,
  };
  enrichScholarlyArticleWithMonograph(
    sourceArticleNode,
    `${SITE_URL}${pagePath}`,
    source.studyDossier
  );

  return {
    faqs,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbNode([
          { name: "Home", path: "/" },
          { name: "Primary Sources", path: "/sources/" },
          { name: `${source.authorOrInstitution} — ${source.title}`, path: pagePath },
        ]),
        sourceArticleNode,
      ],
    },
  };
}

export function buildCollectionHubGraph({
  title,
  description,
  path,
  items,
  includeDataset = false,
}: {
  title: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
  includeDataset?: boolean;
}): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    buildBreadcrumbNode([
      { name: "Home", path: "/" },
      { name: title, path },
    ]),
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}${path}#collection`,
      name: title,
      description,
      url: `${SITE_URL}${path}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.slice(0, 100).map((it, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: it.name,
          url: `${SITE_URL}${it.path}`,
        })),
      },
    },
  ];

  if (includeDataset) {
    graph.push({
      "@type": "Dataset",
      "@id": `${SITE_URL}${path}#dataset`,
      name: `${title} — The Testament Archive Open Scholarly Dataset`,
      description,
      url: `${SITE_URL}${path}`,
      isAccessibleForFree: true,
      license: `${SITE_URL}/scholars/`,
      creator: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      producer: { "@id": `${PDM_URL}/#organization` },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function parseMmSsToSeconds(mmSs: string): number {
  const parts = mmSs.trim().split(":").map((n) => parseInt(n, 10));
  if (parts.length === 2 && parts.every((n) => Number.isFinite(n))) {
    return parts[0] * 60 + parts[1];
  }
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  return 0;
}

export interface DocumentaryChapterClipInput {
  code: string;
  anchorId: string;
  timecode: string;
  title: string;
  summary: string;
}

/**
 * Documentary Episode Dossier + YouTube VideoObject / Google Key Moments Graph:
 * - Always emits BreadcrumbList + TVEpisode + ScholarlyArticle with deep-linked chapter parts.
 * - As soon as `youtubeVideoId` is supplied on YouTube premiere, automatically emits a full
 *   Google-eligible `VideoObject` with `hasPart: Clip[]` (`startOffset`, `endOffset`, `url`)
 *   so Google Search & YouTube cross-index exact chapter Key Moments back to the dossier.
 */
export function buildEpisodeDossierGraph({
  episodeId,
  episodeNumber,
  seasonNumber = 1,
  slug,
  title,
  description,
  asOfDate,
  durationIso = "PT34M30S",
  youtubeVideoId,
  uploadDate,
  thumbnailUrl,
  chapters = [],
  aboutArtifactPaths = [],
}: {
  episodeId: string;
  episodeNumber: number;
  seasonNumber?: number;
  slug: string;
  title: string;
  description: string;
  asOfDate: string;
  durationIso?: string;
  youtubeVideoId?: string | null;
  uploadDate?: string | null;
  thumbnailUrl?: string | null;
  chapters?: DocumentaryChapterClipInput[];
  aboutArtifactPaths?: { name: string; path: string }[];
}): Record<string, unknown> {
  const pagePath = `/episodes/${slug}/`;
  const pageUrl = `${SITE_URL}${pagePath}`;
  const thumb = thumbnailUrl || DEFAULT_OG_IMAGE;

  const graph: Record<string, unknown>[] = [
    buildBreadcrumbNode([
      { name: "Home", path: "/" },
      { name: "Documentary Episodes", path: "/episodes/" },
      { name: `${episodeId}: ${title}`, path: pagePath },
    ]),
    {
      "@type": "TVEpisode",
      "@id": `${pageUrl}#episode`,
      identifier: episodeId,
      episodeNumber,
      name: title,
      description,
      url: pageUrl,
      image: thumb,
      timeRequired: durationIso,
      inLanguage: "en-US",
      partOfSeason: {
        "@type": "TVSeason",
        "@id": `${SITE_URL}/episodes/#season-${seasonNumber}`,
        seasonNumber,
        name: `Season ${seasonNumber}: Paul — The Journeys That Changed the Ancient World`,
        partOfSeries: { "@id": `${SITE_URL}/#series` },
      },
      partOfSeries: { "@id": `${SITE_URL}/#series` },
      trailer: buildOfficialTrailerVideoNode(),
      creator: { "@id": `${SITE_URL}/#organization` },
      productionCompany: { "@id": `${PDM_URL}/#organization` },
      ...(aboutArtifactPaths.length > 0
        ? {
            about: aboutArtifactPaths.map((a) => ({
              "@type": "Thing",
              name: a.name,
              url: `${SITE_URL}${a.path}`,
            })),
          }
        : {}),
    },
    {
      "@type": ["Article", "ScholarlyArticle"],
      "@id": `${pageUrl}#dossier`,
      identifier: `${episodeId}-DOSSIER`,
      headline: `${episodeId}: ${title} — Historical & Archaeological Production Dossier`,
      name: `${title} — Production Research Dossier`,
      description,
      image: thumb,
      datePublished: asOfDate,
      dateModified: asOfDate,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      about: { "@id": `${pageUrl}#episode` },
      mainEntityOfPage: pageUrl,
      ...(chapters.length > 0
        ? {
            hasPart: chapters.map((ch) => ({
              "@type": "WebPageElement",
              "@id": `${pageUrl}#${ch.anchorId}`,
              name: `${ch.code}: ${ch.title}`,
              description: ch.summary,
              url: `${pageUrl}#${ch.anchorId}`,
            })),
          }
        : {}),
    },
  ];

  if (youtubeVideoId) {
    const clipParts = chapters
      .map((ch) => {
        const [startRaw, endRaw] = ch.timecode.split(/[–-]/);
        if (!startRaw || !endRaw) return null;
        const startOffset = parseMmSsToSeconds(startRaw);
        const endOffset = parseMmSsToSeconds(endRaw);
        if (endOffset <= startOffset) return null;
        return {
          "@type": "Clip",
          name: `${ch.code}: ${ch.title}`,
          startOffset,
          endOffset,
          url: `https://www.youtube.com/watch?v=${youtubeVideoId}&t=${startOffset}s`,
        };
      })
      .filter((c) => c !== null);

    graph.push({
      "@type": "VideoObject",
      "@id": `${pageUrl}#video`,
      name: `${title} | The Testament Archive (Season ${seasonNumber}, Episode ${episodeNumber})`,
      description,
      thumbnailUrl: [
        `https://i.ytimg.com/vi/${youtubeVideoId}/maxresdefault.jpg`,
        thumb,
      ],
      uploadDate: uploadDate || `${asOfDate}T12:00:00Z`,
      duration: durationIso,
      embedUrl: `https://www.youtube.com/embed/${youtubeVideoId}`,
      contentUrl: `https://www.youtube.com/watch?v=${youtubeVideoId}`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      encodesCreativeWork: { "@id": `${pageUrl}#episode` },
      ...(clipParts.length > 0 ? { hasPart: clipParts } : {}),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
