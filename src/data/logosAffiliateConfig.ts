/**
 * Official Logos Bible Software Affiliate Configuration for The Testament Archive
 * Partner: Damein Donald (AFID=555206)
 *
 * - Primary 10% CPA Partner Offer (CID=431490):
 *   https://partner.logosbible.com/click.track?CID=431490&AFID=555206
 * - Academic 10% CPA Partner Offer (CID=466788):
 *   https://partner.logosbible.com/click.track?CID=466788&AFID=555206
 * - Custom Any-Page Product Deep-Link (CID=432198, 5% CPA):
 *   https://partner.logosbible.com/click.track?CID=432198&AFID=555206&nonencodedurl=<LOGOS_PRODUCT_URL>
 */

export const LOGOS_AFID = "555206";

export const LOGOS_PARTNER_OFFER_URL =
  "https://partner.logosbible.com/click.track?CID=431490&AFID=555206";

export const LOGOS_ACADEMIC_OFFER_URL =
  "https://partner.logosbible.com/click.track?CID=466788&AFID=555206";

export function buildLogosDeepLink(logosProductUrl: string): string {
  return `https://partner.logosbible.com/click.track?CID=432198&AFID=${LOGOS_AFID}&nonencodedurl=${logosProductUrl}`;
}

export interface LogosEditionFeature {
  id: string;
  author: string;
  title: string;
  imprintAndYear: string;
  episodeRelevance: string;
  trackedUrl: string;
}

export const EP01_LOGOS_EDITIONS: LogosEditionFeature[] = [
  {
    id: "keener-acts",
    author: "Prof. Craig S. Keener",
    title: "Acts: An Exegetical Commentary (4 Vols.)",
    imprintAndYear: "Baker Academic, 2012–2015",
    episodeRelevance:
      "Roman dual naming (Acts 13:9 ho kai), Freedmen Synagogue (Acts 6:9), & chronological stratification of rabbinic texts",
    trackedUrl: buildLogosDeepLink(
      "https://www.logos.com/product/166599/acts-an-exegetical-commentary"
    ),
  },
  {
    id: "magness-purity",
    author: "Prof. Jodi Magness",
    title: "Stone and Dung, Oil and Spit: Jewish Daily Life in the Time of Jesus",
    imprintAndYear: "Eerdmans, 2011",
    episodeRelevance:
      "Pre-AD 70 Jerusalem chalkstone vessels, miqva'ot ritual baths, burial ossuaries & Second Temple purity archaeology",
    trackedUrl: buildLogosDeepLink(
      "https://www.logos.com/product/20490/stone-and-dung-oil-and-spit-jewish-daily-life-in-the-time-of-jesus"
    ),
  },
  {
    id: "hock-tentmaking",
    author: "Prof. Ronald F. Hock",
    title: "The Social Context of Paul's Ministry: Tentmaking and Apostleship",
    imprintAndYear: "Fortress Press, 1980",
    episodeRelevance:
      "Definitive socio-historical study of skēnopoios artisan leatherworking workshops, portable knives & civic status",
    trackedUrl: buildLogosDeepLink(
      "https://www.logos.com/product/15510/the-social-context-of-pauls-ministry-tentmaking-and-apostleship"
    ),
  },
  {
    id: "wright-pfg",
    author: "Prof. N. T. Wright",
    title: "Paul and the Faithfulness of God",
    imprintAndYear: "Fortress Press, 2013",
    episodeRelevance:
      "Shammaite Pharisaic zeal, Phinehas typology (Numbers 25 / Psalm 106), & pre-Damascus Second Temple worldview",
    trackedUrl: buildLogosDeepLink(
      "https://www.logos.com/product/45462/paul-and-the-faithfulness-of-god"
    ),
  },
  {
    id: "wright-bird-ntw",
    author: "Prof. N. T. Wright & Dr. Michael F. Bird",
    title: "The New Testament in Its World",
    imprintAndYear: "Zondervan Academic, 2019",
    episodeRelevance:
      "First-century Tarsian-Jerusalem historical setting, Roman provincial administration & early Pauline letters",
    trackedUrl: buildLogosDeepLink(
      "https://www.logos.com/product/184212/the-new-testament-in-its-world-an-introduction-to-the-history-literature-and-theology-of-the-first-christians"
    ),
  },
  {
    id: "fredriksen-paganism",
    author: "Prof. Paula Fredriksen (Co-Ed.)",
    title: "Paul within Paganism: Restoring the Mediterranean Context to the Apostle",
    imprintAndYear: "Fortress Press, 2023",
    episodeRelevance:
      "Diaspora synagogues, Greco-Roman civic religion & Mediterranean urban contexts across Paul's world",
    trackedUrl: buildLogosDeepLink(
      "https://www.logos.com/product/427561/paul-within-paganism-restoring-the-mediterranean-context-to-the-apostle"
    ),
  },
];

/**
 * Resolves the most relevant tracked Logos link & CTA label for any `/sources/[slug]` record.
 */
export function resolveSourceLogosLink(sourceId: string): {
  label: string;
  subtitle: string;
  href: string;
} {
  if (sourceId === "SRC-SCH-HOCK-1980-TENTMAKING") {
    return {
      label: "Open Hock's Tentmaking Monograph in Logos",
      subtitle: "The Social Context of Paul's Ministry (Fortress Press)",
      href: EP01_LOGOS_EDITIONS[2].trackedUrl,
    };
  }
  if (
    sourceId === "SRC-SCH-KEENER-WRIGHT-FREDRIKSEN" ||
    sourceId.startsWith("SRC-BIB-ACTS-")
  ) {
    return {
      label: "Study Acts Greek & Keener's 4-Vol Commentary in Logos",
      subtitle: "Craig S. Keener, Acts: An Exegetical Commentary (Baker Academic)",
      href: EP01_LOGOS_EDITIONS[0].trackedUrl,
    };
  }
  if (
    sourceId === "SRC-BIB-GAL-01-11-24" ||
    sourceId === "SRC-BIB-PHIL-03-04-08" ||
    sourceId === "SRC-BIB-ROM-11-01-2COR-11-22" ||
    sourceId === "SRC-BIB-2COR-11-32-33" ||
    sourceId === "SRC-BIB-1COR-15-03-11-ACTS-02"
  ) {
    return {
      label: "Inspect Pauline Greek & Wright's Monograph in Logos",
      subtitle: "SBLGNT / NA28 Greek Syntax & Paul and the Faithfulness of God",
      href: EP01_LOGOS_EDITIONS[3].trackedUrl,
    };
  }
  if (
    sourceId === "SRC-BIB-LEV-11-32-40" ||
    sourceId === "SRC-ARC-GREENHUT-REICH-1992-CAIAPHAS" ||
    sourceId === "SRC-ARC-CIIP-THEODOTOS-AND-SOREG"
  ) {
    return {
      label: "Explore Second Temple Purity Archaeology in Logos",
      subtitle: "Jodi Magness, Stone and Dung, Oil and Spit (Eerdmans)",
      href: EP01_LOGOS_EDITIONS[1].trackedUrl,
    };
  }
  return {
    label: "Study Original-Language Texts in Logos (Partner Offer)",
    subtitle: "Exclusive Logos Partner Discount on Greek, Hebrew & Patristic Libraries",
    href: LOGOS_PARTNER_OFFER_URL,
  };
}

export const LOGOS_FTC_DISCLOSURE =
  "Affiliate Disclosure: As an official Logos Bible Software Partner, purchases made through these links earn a small commission that helps fund open-access historical research at zero additional cost to you.";
