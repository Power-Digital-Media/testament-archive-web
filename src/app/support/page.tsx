import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  Landmark,
  Mail,
  ShieldCheck,
} from "lucide-react";
import {
  FOUNDING_PATRONS_ROLL,
  PATRONAGE_CAMPAIGN,
  PATRONAGE_SQUARE_LINKS,
  resolveSquareTierHref,
} from "@/data/patronageConfig";
import {
  LOGOS_ACADEMIC_OFFER_URL,
  LOGOS_FTC_DISCLOSURE,
  LOGOS_PARTNER_OFFER_URL,
} from "@/data/logosAffiliateConfig";
import {
  SITE_URL,
  buildBreadcrumbNode,
  buildInstitutionalMetadata,
} from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Support Open-Access Research & Episode Underwriting",
  fullScholarlyTitle:
    "Viewer Patronage, Research Fellowship & Academic Episode Underwriting — The Testament Archive",
  description:
    "Support independent open-access biblical archaeology documentaries, museum artifact licensing, visiting scholar stipends, and 3D historical reconstructions—or underwrite an episode as an academic publisher or Bible-study platform.",
  canonicalPath: "/support/",
  ogType: "website",
  keywords: [
    "Support The Testament Archive",
    "Biblical archaeology documentary sponsorship",
    "Academic publisher episode underwriting",
    "Bible software documentary partnership",
    "Open access historical research patronage",
  ],
});

const PATRON_TIERS = [
  {
    id: "reader",
    badge: "TIER I · ARCHIVE READER",
    name: "Open-Access Reader",
    amount: "$10",
    cadence: "One-Time Support",
    squareKey: "reader10SquareUrl" as const,
    featured: false,
    perks: [
      "Printable 6-Page Episode 01 Companion Study Guide PDF (8-chapter notes, Greek/Hebrew word studies, manuscript plates & small-group questions)",
      "Helps keep all 136+ primary-source monographs and 13 interactive 3D worlds 100% free and un-paywalled",
      "Early email notice when Episode 01 and upcoming 3D virtual museum wings publish",
    ],
  },
  {
    id: "fellow",
    badge: "TIER II · RESEARCH FELLOW",
    name: "Epigraphic & Archival Fellow",
    amount: "$25",
    cadence: "One-Time Support",
    squareKey: "fellow25SquareUrl" as const,
    featured: false,
    perks: [
      "Includes the Printable 6-Page Episode 01 Companion Study Guide PDF",
      "Early-Access Private 4K Screening Link for Episode 01 prior to public YouTube launch",
      "Directly funds our Episode 01 Scholar Honorarium Goal & museum photography permissions",
    ],
  },
  {
    id: "archivist",
    badge: "TIER III · FOUNDING ARCHIVIST",
    name: "Founding Archive Patron",
    amount: "$50",
    cadence: "One-Time · End-Credit Recognition",
    squareKey: "archivist50SquareUrl" as const,
    featured: true,
    perks: [
      "Permanent recognition by name on the Founding Archive Patrons Roll in Episode 01’s 4K end credits (or Anonymous if preferred)",
      "Personalized Printable Charter of Founding Patronage PDF (sealed & numbered US-Letter archival certificate)",
      "Printable 6-Page Episode 01 Companion Study Guide PDF + Early-Access 4K Screening Link",
      "Listed on the permanent Founding Patrons Ledger on testamentarchive.org/support/ & directly advances the Prof. N. T. Wright Honorarium Goal",
    ],
  },
];

const MONTHLY_TIERS = [
  {
    id: "monthly-reader",
    badge: "MONTHLY PATRON · STUDY GUIDE SUBSCRIPTION",
    name: "Monthly Study Guide Patron",
    amount: "$10",
    cadence: "/ month · Cancel anytime",
    squareKey: "monthlyReader10SquareUrl" as const,
    featured: false,
    perks: [
      "Automatically receive a brand-new Printable Companion Study Guide PDF with every upcoming episode (S01E01, S01E02: Damascus & Arabia, and beyond)",
      "Personalized Printable Certificate of Open-Access Fellowship PDF recognizing your monthly patronage",
      "Designed for personal Bible study, pastors, Sunday School classes, and small groups",
      "Predictable monthly funding that keeps every documentary 100% free of paywalls",
    ],
  },
  {
    id: "monthly-fellow",
    badge: "MONTHLY PATRON · SEASON 01 FELLOW",
    name: "Monthly Research Fellow",
    amount: "$25",
    cadence: "/ month · Cancel anytime",
    squareKey: "monthlyFellow25SquareUrl" as const,
    featured: true,
    perks: [
      "Every new Printable Episode Companion Study Guide PDF delivered automatically as episodes release",
      "Personalized Printable Charter of Season 01 Fellowship PDF (gold-bordered archival certificate)",
      "Early-Access Private 4K Screening Links for every Season 01 episode before YouTube launch",
      "Permanent Season 01 Founding Patron recognition in episode 4K end credits (or Anonymous)",
    ],
  },
];

const UNDERWRITING_PACKAGES = [
  {
    code: "UND-01 · SEGMENT & DOSSIER UNDERWRITER",
    price: "$500",
    scope: "Single Movement / Scholarly Dossier",
    idealFor:
      "Academic imprints, university presses, seminary programs & specialized commentaries",
    deliverables: [
      "Tasteful, PBS-style voiceover & lower-third acknowledgment underwriting a specific historical movement, scholar interview, or museum artifact license",
      "Permanent 'Dossier Underwritten By' badge and tracked link on the companion episode research page (testamentarchive.org/episodes/...)",
      "Direct link to your featured monograph, commentary, or study tool in the YouTube episode description",
    ],
  },
  {
    code: "UND-02 · FULL-EPISODE PRESENTING SPONSOR",
    price: "$1,250",
    scope: "Flagship 33–40 Minute 4K Documentary Episode",
    idealFor:
      "Original-language Bible software platforms (Greek/Hebrew study tools), academic publishers & historical streaming services",
    deliverables: [
      "30–45 second documentary-tone host integration demonstrating how your platform or commentary illuminates the primary Greek texts, inscriptions, or geography featured in the episode",
      "Top-of-page Presenting Underwriter placement on the companion episode production dossier & top 3 lines of the YouTube description",
      "Dedicated Founding Institutional Underwriter credit in the 4K broadcast end-credits roll",
    ],
  },
  {
    code: "UND-03 · SEASON 01 INSTITUTIONAL PARTNER",
    price: "$3,500",
    scope: "Multi-Episode Arc (3 Episodes) + 3D Virtual Museum Wing",
    idealFor:
      "Major Bible study ecosystems, publishing houses & educational foundations",
    deliverables: [
      "Presenting Underwriter integration across three Season 01 episodes plus permanent institutional acknowledgment inside our browser-playable 3D Virtual Museum wing (EXH-WORLD-OF-SAUL)",
      "Co-curated primary-source reading list linking our 136+ research dossiers directly to corresponding editions and commentaries in your catalog",
      "Priority coordination with your publicity desk for voluntary academic author interviews on relevant historical movements",
    ],
  },
];

export default function SupportPage() {
  const customCheckout = resolveSquareTierHref(
    PATRONAGE_SQUARE_LINKS.customAmountSquareUrl,
    "Custom Research Support",
    "Custom Amount"
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Support & Underwriting", path: "/support/" },
      ]),
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/support/#webpage`,
        name: "Support Open-Access Research & Episode Underwriting — The Testament Archive",
        description:
          "Viewer patronage tiers and academic/Bible-tech episode underwriting options funding primary-source historical documentaries, museum licenses, and 3D archaeological reconstructions.",
        url: `${SITE_URL}/support/`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ],
  };

  return (
    <div className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* HERO */}
        <div className="max-w-4xl border-b border-bronze/25 pb-12">
          <div className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-3 py-1 font-mono text-xs tracking-wider text-gold uppercase">
            <HeartHandshake className="h-3.5 w-3.5" />
            Independent Open-Access Research &amp; Production Fund
          </div>
          <h1 className="mt-5 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            Help Fund Primary-Source History—Without Paywalls
          </h1>
          <p className="mt-5 text-base leading-relaxed text-parchment-muted sm:text-lg">
            <em>The Testament Archive</em> is built from scratch by an independent
            documentary studio with zero network backing or institutional paywalls—so
            every student, pastor, teacher, and curious reader can inspect{" "}
            <Link href="/research/" className="text-gold hover:underline">
              136+ primary-source dossiers
            </Link>
            ,{" "}
            <Link href="/museum/world-of-saul/" className="text-gold hover:underline">
              13 interactive 3D archaeological worlds
            </Link>
            , and 4K historical documentaries completely free of charge. Viewer
            patronage and academic episode underwriting directly fund museum photo
            licenses, visiting scholar stipends, and future episodes.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#viewer-patronage"
              className="inline-flex items-center gap-2 border border-gold bg-bronze/20 px-5 py-2.5 font-mono text-xs tracking-wider text-gold uppercase transition-colors hover:bg-bronze/30"
            >
              Become a Patron
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#episode-underwriting"
              className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-5 py-2.5 font-mono text-xs tracking-wider text-parchment uppercase transition-colors hover:border-gold hover:text-gold"
            >
              <Building2 className="h-3.5 w-3.5 text-gold" />
              Academic &amp; Bible-Tech Episode Underwriting
            </a>
          </div>
        </div>

        {/* ACTIVE CROWDFUNDING GOAL + STUDY GUIDE PREVIEW */}
        <section className="mt-12 border-2 border-gold/60 bg-bathymetry p-7 sm:p-9">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs tracking-[0.2em] text-gold uppercase">
                Active Crowdfunding Milestone · Episode 01 (“Before Paul”)
              </span>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
                {PATRONAGE_CAMPAIGN.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
                {PATRONAGE_CAMPAIGN.subtitle}
              </p>

              {/* Progress Bar */}
              <div className="mt-6 border border-bronze/30 bg-obsidian/80 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-serif text-3xl font-bold text-gold">
                      ${PATRONAGE_CAMPAIGN.raisedUsd.toLocaleString()}
                    </span>
                    <span className="ml-2 font-mono text-xs text-parchment-muted">
                      raised of ${PATRONAGE_CAMPAIGN.goalUsd.toLocaleString()} goal (£500 GBP honorarium)
                    </span>
                  </div>
                  <span className="font-mono text-xs text-bronze uppercase">
                    {PATRONAGE_CAMPAIGN.patronCount}{" "}
                    {PATRONAGE_CAMPAIGN.patronCount === 1
                      ? "Founding Patron"
                      : "Founding Patrons"}{" "}
                    · Updated {PATRONAGE_CAMPAIGN.lastUpdated}
                  </span>
                </div>
                <div className="mt-3 h-3 w-full overflow-hidden border border-bronze/30 bg-bathymetry">
                  <div
                    className="h-full bg-gold transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(
                          2,
                          Math.round(
                            (PATRONAGE_CAMPAIGN.raisedUsd / PATRONAGE_CAMPAIGN.goalUsd) * 100
                          )
                        )
                      )}%`,
                    }}
                  />
                </div>
                <p className="mt-3 text-xs text-parchment-muted">
                  Every contribution ($10+) receives our{" "}
                  <strong className="text-parchment">
                    Printable 6-Page Episode 01 Companion Study Guide PDF
                  </strong>{" "}
                  — built for personal Bible study, pastors, and small groups. Questions or
                  credit-roll preferences:{" "}
                  <a
                    href={`mailto:${PATRONAGE_CAMPAIGN.contributionsEmail}`}
                    className="text-gold hover:underline"
                  >
                    {PATRONAGE_CAMPAIGN.contributionsEmail}
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-bronze/40 bg-obsidian p-3">
                <img
                  src="/images/s01e01-study-guide-preview.jpg"
                  alt="Preview of the 6-Page Printable Episode 01 Companion Study Guide PDF — Before Paul"
                  className="w-full h-auto block"
                />
                <div className="mt-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-wider text-gold uppercase">
                  <span>Included With Every $10+ Tier &amp; Monthly Plan</span>
                  <span>6-Page Printable PDF</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHERE EVERY DOLLAR GOES */}
        <section className="mt-12 border border-bronze/25 bg-bathymetry p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                Transparent Production Ledger
              </span>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
                Where Viewer Patronage &amp; Underwriting Goes
              </h2>
            </div>
            <span className="font-mono text-xs text-gold">
              100% Dedicated to Season 01 Documentary &amp; Archive Production
            </span>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-3">
            <div className="border border-bronze/20 bg-obsidian/70 p-5">
              <div className="flex items-center justify-between">
                <Landmark className="h-5 w-5 text-gold" />
                <span className="font-mono text-lg font-bold text-gold">45%</span>
              </div>
              <h3 className="mt-3 font-serif text-xl font-semibold text-parchment">
                Museum &amp; Antiquities Licensing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                Covers commercial documentary reproduction fees for excavated
                inscriptions, ossuaries, coins, leather artifacts, and manuscript plates
                from antiquities authorities and museum collections.
              </p>
            </div>

            <div className="border border-bronze/20 bg-obsidian/70 p-5">
              <div className="flex items-center justify-between">
                <BookOpen className="h-5 w-5 text-gold" />
                <span className="font-mono text-lg font-bold text-gold">35%</span>
              </div>
              <h3 className="mt-3 font-serif text-xl font-semibold text-parchment">
                Visiting Scholar Stipends
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                Builds a dedicated honorarium pool so we can compensate university
                archaeologists, epigraphers, and Second Temple historians when their
                schedules require funded engagements.
              </p>
            </div>

            <div className="border border-bronze/20 bg-obsidian/70 p-5">
              <div className="flex items-center justify-between">
                <ShieldCheck className="h-5 w-5 text-gold" />
                <span className="font-mono text-lg font-bold text-gold">20%</span>
              </div>
              <h3 className="mt-3 font-serif text-xl font-semibold text-parchment">
                Open-Access 3D Worlds &amp; Hosting
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                Funds hardware raytraced 3D architectural reconstructions and global CDN
                delivery so teachers, students, and study groups never hit an ad wall or
                subscription gate.
              </p>
            </div>
          </div>
        </section>

        {/* TRACK I: VIEWER PATRONAGE */}
        <section id="viewer-patronage" className="mt-16 scroll-mt-24">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              Track I · Individual Viewer Patronage (Square Checkout)
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
              Join the Founding Archive Patrons Roll
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
              Choose a tier below or contribute any custom amount securely through
              Square. Every Founding Archivist ($50+) is permanently inscribed in our
              upcoming episode end credits and on our digital patron roll.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {PATRON_TIERS.map((tier) => {
              const resolved = resolveSquareTierHref(
                PATRONAGE_SQUARE_LINKS[tier.squareKey],
                tier.name,
                tier.amount
              );
              return (
                <div
                  key={tier.id}
                  className={
                    tier.featured
                      ? "flex flex-col justify-between border-2 border-gold bg-bathymetry p-7 shadow-lg"
                      : "flex flex-col justify-between border border-bronze/30 bg-bathymetry p-7"
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-wider text-gold uppercase">
                        {tier.badge}
                      </span>
                      {tier.featured && (
                        <span className="border border-gold/50 bg-bronze/20 px-2 py-0.5 font-mono text-[10px] text-gold uppercase">
                          End-Credit Roll
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-parchment">
                      {tier.name}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-serif text-4xl font-bold text-gold">
                        {tier.amount}
                      </span>
                      <span className="font-mono text-xs text-parchment-muted">
                        {tier.cadence}
                      </span>
                    </div>
                    <ul className="mt-6 space-y-3 text-sm text-parchment-muted">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 border-t border-bronze/20">
                    <a
                      href={resolved.href}
                      target={resolved.isDirectSquare ? "_blank" : undefined}
                      rel={
                        resolved.isDirectSquare
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={
                        tier.featured
                          ? "inline-flex w-full items-center justify-center gap-2 border border-gold bg-gold px-5 py-3 font-mono text-xs font-semibold tracking-wider text-obsidian uppercase transition-opacity hover:opacity-90"
                          : "inline-flex w-full items-center justify-center gap-2 border border-gold/70 bg-bronze/15 px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase transition-colors hover:bg-bronze/30"
                      }
                    >
                      {resolved.isDirectSquare
                        ? `Support ${tier.amount} via Square`
                        : `Request ${tier.amount} Square Link`}
                      {resolved.isDirectSquare ? (
                        <ExternalLink className="h-3.5 w-3.5" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5" />
                      )}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* PERMANENT FOUNDING ARCHIVE PATRONS LEDGER */}
          {FOUNDING_PATRONS_ROLL.length > 0 && (
            <div
              id="founding-patrons-roll"
              className="mt-10 scroll-mt-24 border-2 border-gold/55 bg-obsidian/90 p-7 sm:p-9"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-bronze/25 pb-5 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono text-xs tracking-[0.2em] text-gold uppercase">
                    Permanent Archival Honor Roll · Episode 01 (“Before Paul”)
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
                    Founding Archive Patrons Ledger
                  </h3>
                </div>
                <span className="font-mono text-xs tracking-wider text-bronze uppercase">
                  Inscribed in Digital Archive &amp; 4K Broadcast End Credits
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {FOUNDING_PATRONS_ROLL.map((patron) => (
                  <div
                    key={patron.creditName}
                    className="border border-gold/40 bg-bathymetry p-5"
                  >
                    <span className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
                      {patron.tierBadge}
                    </span>
                    <div className="mt-2 font-serif text-2xl font-semibold text-parchment">
                      {patron.creditName}
                    </div>
                    <div className="mt-2 flex items-center justify-between border-t border-bronze/20 pt-2.5 font-mono text-[11px] text-parchment-muted">
                      <span>{patron.episode}</span>
                      <span className="text-bronze">{patron.inscribedDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MONTHLY SUBSCRIPTION PATRONS */}
          <div id="monthly-patrons" className="mt-12 scroll-mt-24 border-t border-bronze/25 pt-10">
            <div className="max-w-3xl">
              <span className="font-mono text-xs tracking-[0.2em] text-gold uppercase">
                Monthly Patron Subscriptions · New Study Guide With Every Episode
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
                Get a New Printable Companion Study Guide With Every Episode
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                Subscribe monthly via Square (cancel anytime) to automatically receive the
                new 6-page printable Companion Study Guide PDF as each episode of{" "}
                <em>The Testament Archive</em> releases—starting with Episode 01 (<em>Before Paul</em>)
                and continuing into Episode 02 (<em>Damascus &amp; Arabia: The Silent Years</em>).
              </p>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {MONTHLY_TIERS.map((tier) => {
                const resolved = resolveSquareTierHref(
                  PATRONAGE_SQUARE_LINKS[tier.squareKey],
                  tier.name,
                  `${tier.amount}/mo`
                );
                return (
                  <div
                    key={tier.id}
                    className={
                      tier.featured
                        ? "flex flex-col justify-between border-2 border-gold bg-bathymetry p-7 shadow-lg"
                        : "flex flex-col justify-between border border-bronze/35 bg-bathymetry p-7"
                    }
                  >
                    <div>
                      <span className="font-mono text-[11px] tracking-wider text-gold uppercase">
                        {tier.badge}
                      </span>
                      <h4 className="mt-2.5 font-serif text-2xl font-semibold text-parchment">
                        {tier.name}
                      </h4>
                      <div className="mt-3 flex items-baseline gap-2">
                        <span className="font-serif text-4xl font-bold text-gold">
                          {tier.amount}
                        </span>
                        <span className="font-mono text-xs text-parchment-muted">
                          {tier.cadence}
                        </span>
                      </div>
                      <ul className="mt-5 space-y-2.5 text-sm text-parchment-muted">
                        {tier.perks.map((perk) => (
                          <li key={perk} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-7 border-t border-bronze/20 pt-4">
                      <a
                        href={resolved.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          tier.featured
                            ? "inline-flex w-full items-center justify-center gap-2 border border-gold bg-gold px-5 py-3 font-mono text-xs font-semibold tracking-wider text-obsidian uppercase transition-opacity hover:opacity-90"
                            : "inline-flex w-full items-center justify-center gap-2 border border-gold/70 bg-bronze/15 px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase transition-colors hover:bg-bronze/30"
                        }
                      >
                        Subscribe {tier.amount}/mo via Square
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CUSTOM AMOUNT + LEGAL MASTHEAD DISCLOSURE */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 border border-bronze/25 bg-obsidian/80 p-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl font-semibold text-parchment">
                Prefer a Custom Amount or Specific Scholar/Artifact Sponsorship?
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
                All payments are securely processed via{" "}
                <strong className="text-parchment">Square</strong> under{" "}
                <strong className="text-parchment">
                  Power Digital Media LLC
                </strong>{" "}
                (Jackson, MS), executive production studio of{" "}
                <em>The Testament Archive</em>. Because Power Digital Media LLC
                is an independent documentary studio rather than a 501(c)(3)
                charity, viewer patronage and commercial underwriting are not
                tax-deductible charitable donations.
              </p>
            </div>
            <a
              href={customCheckout.href}
              target={customCheckout.isDirectSquare ? "_blank" : undefined}
              rel={
                customCheckout.isDirectSquare
                  ? "noopener noreferrer"
                  : undefined
              }
              className="inline-flex shrink-0 items-center gap-2 border border-bronze/50 bg-bathymetry px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase hover:border-gold"
            >
              {customCheckout.isDirectSquare
                ? "Contribute Custom Amount (Square)"
                : "Custom Amount / Underwrite by Email"}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* LOGOS PARTNER ZERO-EXTRA-COST SUPPORT */}
          <div className="mt-6 border border-bronze/30 bg-bathymetry p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="font-mono text-[11px] tracking-wider text-gold uppercase">
                  Support at Zero Extra Cost · Official Logos Partner
                </span>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-parchment">
                  Studying Greek or Buying Commentaries? Use Our Logos Partner Discount
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                  If you already use or plan to explore Logos Bible Software (including
                  Craig Keener&apos;s 4-volume <em>Acts</em> commentary, Jodi
                  Magness&apos;s Second Temple studies, or original-language packages),
                  ordering through our official Partner link unlocks your partner
                  discount while funding open-access research here.
                </p>
                <p className="mt-2 text-[11px] text-slate-archival">
                  {LOGOS_FTC_DISCLOSURE}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <a
                  href={LOGOS_PARTNER_OFFER_URL}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center gap-2 border border-gold bg-gold px-5 py-3 font-mono text-xs font-semibold tracking-wider text-obsidian uppercase transition-opacity hover:opacity-90"
                >
                  Logos Partner Offer
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={LOGOS_ACADEMIC_OFFER_URL}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center gap-2 border border-bronze/50 bg-obsidian px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase hover:border-gold"
                >
                  Academic Partner Discount
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* TRACK II: ACADEMIC PUBLISHER & BIBLE-TECH EPISODE UNDERWRITING */}
        <section
          id="episode-underwriting"
          className="mt-20 scroll-mt-24 border-t border-bronze/25 pt-16"
        >
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              Track II · Institutional, Academic Publisher &amp; Bible-Tech Underwriting
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
              Underwrite an Episode or Primary-Source Dossier
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
              <em>The Testament Archive</em> reaches viewers actively studying Koine
              Greek syntax, Second Temple archaeology, Roman provincial epigraphy, and
              standard exegetical commentaries. We partner with select Bible-study
              software platforms, academic publishers, and educational institutions
              through tasteful, PBS-style episode underwriting.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {UNDERWRITING_PACKAGES.map((pkg) => {
              const mailSubj = encodeURIComponent(
                `Episode Underwriting Inquiry (${pkg.price} — ${pkg.scope}) | The Testament Archive`
              );
              const mailBody = encodeURIComponent(
                `Hello Damein,\n\nWe would like to discuss underwriting an episode/dossier of The Testament Archive (${pkg.code} — ${pkg.price}).\n\nOrganization / Imprint: \nFeatured Platform, Commentary, or Catalog Title: \nPreferred Episode or Timeline: \n`
              );
              return (
                <div
                  key={pkg.code}
                  className="flex flex-col justify-between border border-bronze/30 bg-bathymetry p-7"
                >
                  <div>
                    <span className="font-mono text-[11px] tracking-wider text-bronze uppercase">
                      {pkg.code}
                    </span>
                    <div className="mt-3 flex items-baseline gap-2.5">
                      <span className="font-serif text-4xl font-bold text-parchment">
                        {pkg.price}
                      </span>
                      <span className="font-mono text-xs text-gold">
                        {pkg.scope}
                      </span>
                    </div>
                    <p className="mt-3 border-l-2 border-gold/50 pl-3 text-xs leading-relaxed text-parchment-muted">
                      <strong className="text-parchment">Ideal For:</strong>{" "}
                      {pkg.idealFor}
                    </p>
                    <ul className="mt-5 space-y-3 text-sm text-parchment-muted">
                      {pkg.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 border-t border-bronze/20">
                    <a
                      href={`mailto:damein@testamentarchive.org?subject=${mailSubj}&body=${mailBody}`}
                      className="inline-flex w-full items-center justify-center gap-2 border border-bronze/50 bg-obsidian px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase transition-colors hover:border-gold hover:bg-bronze/15"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Inquire About Underwriting
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 border border-bronze/25 bg-obsidian/70 p-6 text-xs leading-relaxed text-parchment-muted">
            <strong className="font-mono tracking-wider text-gold uppercase">
              Editorial Independence &amp; Brand-Safety Charter:
            </strong>{" "}
            Every episode adheres strictly to our{" "}
            <Link href="/scholars/" className="text-gold hover:underline">
              Five-Tier Historical Grading Protocol
            </Link>
            —distinguishing verified ancient manuscripts and excavated stone from
            scholarly hypotheses and historical unknowns, without sensationalism or
            denominational polemics. Underwriting supports open-access production and
            never alters evidentiary grades. Square corporate invoicing and W-9
            documentation (Power Digital Media LLC) are provided upon agreement.
          </div>
        </section>
      </div>
    </div>
  );
}
