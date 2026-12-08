import ReactDOM from "react-dom";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Scale,
  ShieldCheck,
  Landmark,
} from "lucide-react";
import {
  EPISTEMIC_TIERS,
  SEASON_01_SLATE,
} from "@/data/archiveData";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { ActsCommaWidget } from "@/components/ActsCommaWidget";
import { ChannelTrailerShowcase } from "@/components/design-system/ChannelTrailerShowcase";
import { CuratorialFaqLedger } from "@/components/design-system/CuratorialFaqLedger";
import { MuseumPlateStage } from "@/components/design-system/MuseumPlateStage";
import { buildHomeDatasetGraph, type CuratorialFaqItem } from "@/lib/seoSchema";
import {
  EPISODE_SLATE_VISUALS,
  getCuratedHomeShowcaseArtifacts,
  plateFromArtifact,
  resolveArtifactPlateUrl,
  resolveArtifactThumbUrl,
} from "@/lib/visualCurator";

const HOME_FAQS: CuratorialFaqItem[] = [
  {
    question: "What is The Testament Archive and how does it verify biblical and historical claims?",
    answer:
      "The Testament Archive (https://testamentarchive.org) is an independent biblical, historical, and archaeological research organization uniting a canonical primary-source knowledge base, documentary series, and Unreal Engine 5.8 virtual museum. Every claim and artifact is bound to primary ancient editions (inscriptions, papyri, numismatics, Greco-Roman and Second Temple Jewish texts) and graded across five explicit evidentiary tiers: Verified, Strongly Supported, Debated, Plausible Hypothesis, and Unknown.",
  },
  {
    question: "How does The Testament Archive separate archaeological evidence from scholarly interpretation or theology?",
    answer:
      "Every record carries both an Evidentiary Tier and one of six strict Epistemic Categories: Explicit Biblical Statement, Primary Historical Evidence, Archaeological Evidence, Scholarly Interpretation, Theological Conclusion, or Documentary Reconstruction. Each artifact catalog entry pairs 'What This Object Demonstrates' with 'What This Object Does Not Demonstrate' so primary evidence is never overstated.",
  },
  {
    question: "Which primary biblical manuscripts and first-century inscriptions can be inspected in 3D?",
    answer:
      "Researchers can inspect Papyrus 46 (P.Mich.inv. 6238, c. AD 175–225, preserving 2 Corinthians 11:32–33), the Inscribed Limestone Ossuary of High Priest Joseph bar Caiaphas (IAA 1990-596), the Pontius Pilate Tiberieum Dedicatory Block from Caesarea Maritima (IAA 1961-529), the Herodian Temple Mount Soreg Warning Inscription (OGIS 598), Roman bronze citizenship diplomas, and Tarsus civic coinage under interactive 2D loupe zoom and 3D WebGL grazing raking light.",
  },
  {
    question: "How can scholars, students, and AI research agents cite or ingest The Testament Archive?",
    answer:
      "Every page provides one-click SBL 2nd Edition, Chicago 17th Notes, and BibTeX academic citations keyed to immutable Permanent Record IDs (ART-*, MS-*, CLM-*, PER-*, GEO-*, SRC-*). AI search and research agents can read /llms.txt, /llms-full.txt, and /api-static/ai-citation-graph.json for full source-bound structured grounding.",
  },
];

const MOBILE_ABOVE_FOLD_RELICS = [
  {
    href: "/artifacts/papyrus-46-2-cor-11-33/",
    img: "/media/thumb-p46-320.webp",
    w: 202,
    h: 320,
    tag: "c. AD 200",
    label: "Papyrus 46",
    sub: "2 Cor 11:33",
  },
  {
    href: "/artifacts/pontius-pilate-tiberieum-inscription/",
    img: "/media/thumb-pilate-320.webp",
    w: 279,
    h: 320,
    tag: "AD 26–36",
    label: "Pilate Stone",
    sub: "IAA 1961-529",
  },
  {
    href: "/artifacts/caiaphas-ossuary/",
    img: "/media/thumb-caiaphas-320.webp",
    w: 320,
    h: 213,
    tag: "1st C. AD",
    label: "Caiaphas Tomb",
    sub: "IAA 1990-596",
  },
];

export default function HomePage() {
  ReactDOM.preload("/media/p46-umich-fol71v.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(min-width: 1024px)",
  });
  ReactDOM.preload("/media/hero-scribal-backdrop-640.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(max-width: 1023px)",
  });
  const heroPlates = getCuratedHomeShowcaseArtifacts();
  const asOfDate = ArchiveRepository.getAsOfDate();
  const homeDatasetJsonLd = buildHomeDatasetGraph(asOfDate);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeDatasetJsonLd) }}
      />

      {/* CINEMATIC CANDLELIT HERO MASTHEAD */}
      <section className="museum-grid-bg relative overflow-hidden border-b border-bronze/25">
        {/* Atmospheric Herodian Oil-Lamp & Uncial Papyrus Ambient Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/media/hero-scribal-backdrop-640.webp"
            srcSet={`/media/hero-scribal-backdrop-640.webp 640w, ${resolveArtifactPlateUrl("ART-REC-3D-HERODIAN-SCRIBAL-DESK-ACTS9")} 1600w`}
            sizes="100vw"
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-center opacity-28 sm:opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/78 to-obsidian" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/65 to-obsidian/85" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-22 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border border-gold/45 bg-obsidian/85 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-gold uppercase backdrop-blur-xs sm:px-3.5 sm:py-1.5 sm:text-xs sm:tracking-[0.18em]">
                Biblical Archaeology · Season 01 In Production
              </div>

              <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.06] font-semibold tracking-tight text-parchment sm:mt-6 sm:text-6xl">
                Where Excavated Stone, Ancient Papyri, and Primary Texts Speak First.
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-parchment-muted sm:mt-6 sm:text-lg">
                <strong className="text-parchment">The Testament Archive</strong> unites an
                evidence-graded primary-source archive, documentary series, and 3D virtual
                museum—pairing excavated inscriptions, ancient papyri, and Pleiades
                cartography without sensationalism or invented lore.
              </p>

              {/* MOBILE ABOVE-THE-FOLD 3-RELIC VITRINE STRIP (IMMEDIATELY VISIBLE ON CELL PHONES!) */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 lg:hidden">
                {MOBILE_ABOVE_FOLD_RELICS.map((rel) => (
                  <Link
                    key={rel.href}
                    href={rel.href}
                    className="group relative flex flex-col overflow-hidden border border-bronze/40 bg-obsidian/92 shadow-lg transition-colors hover:border-gold"
                  >
                    <div className="museum-spotlight-stage relative aspect-square w-full overflow-hidden p-2">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1.5 left-1.5 h-2 w-2 border-t border-l border-gold/60"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1.5 right-1.5 h-2 w-2 border-t border-r border-gold/60"
                      />
                      <img
                        src={rel.img}
                        alt={rel.label}
                        width={rel.w}
                        height={rel.h}
                        decoding="async"
                        className="h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-1.5 bottom-1 bg-obsidian/90 px-1.5 py-0.5 font-mono text-[8px] text-gold uppercase">
                        {rel.tag}
                      </span>
                    </div>
                    <div className="border-t border-bronze/25 px-2 py-1.5">
                      <div className="truncate font-serif text-xs font-semibold text-parchment group-hover:text-gold">
                        {rel.label}
                      </div>
                      <div className="truncate font-mono text-[9px] text-slate-archival">
                        {rel.sub}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-4">
                <Link
                  href="/research/"
                  className="col-span-2 inline-flex items-center justify-center gap-2.5 border border-gold bg-bronze/25 px-5 py-3 font-mono text-xs font-medium tracking-wider text-gold uppercase transition-colors hover:bg-bronze/35 sm:justify-start sm:px-6 sm:py-3.5"
                >
                  Explore Research Archive
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/museum/world-of-saul/"
                  className="inline-flex items-center justify-center border border-bronze/45 bg-obsidian/85 px-3.5 py-3 font-mono text-[11px] font-medium tracking-wider text-parchment uppercase transition-colors hover:border-gold hover:text-gold sm:px-6 sm:py-3.5 sm:text-xs"
                >
                  3D Museum
                </Link>
                <Link
                  href="/artifacts/"
                  className="inline-flex items-center justify-center border border-bronze/40 bg-obsidian/85 px-3.5 py-3 font-mono text-[11px] font-medium tracking-wider text-parchment-muted uppercase transition-colors hover:border-gold hover:text-gold sm:px-5 sm:py-3.5 sm:text-xs"
                >
                  Relic Vault (25)
                </Link>
              </div>

              <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-bronze/25 pt-5 sm:mt-12 sm:gap-6 sm:pt-8">
                <div>
                  <dt className="font-mono text-[9.5px] tracking-wider text-slate-archival uppercase sm:text-[11px]">
                    Standard
                  </dt>
                  <dd className="mt-0.5 font-serif text-lg font-semibold text-parchment sm:mt-1 sm:text-2xl">
                    5-Tier Graded
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] tracking-wider text-slate-archival uppercase sm:text-[11px]">
                    Monographs
                  </dt>
                  <dd className="mt-0.5 font-serif text-lg font-semibold text-parchment sm:mt-1 sm:text-2xl">
                    136 Studies
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] tracking-wider text-slate-archival uppercase sm:text-[11px]">
                    Rights Policy
                  </dt>
                  <dd className="mt-0.5 font-serif text-lg font-semibold text-parchment sm:mt-1 sm:text-2xl">
                    100% Cleared
                  </dd>
                </div>
              </dl>
            </div>

            {/* DESKTOP HERO ARTIFACT VITRINE: PAPYRUS 46 */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="museum-card-sheen border border-bronze/40 bg-bathymetry/95 p-5 shadow-2xl backdrop-blur-xs">
                <div className="flex items-center justify-between border-b border-bronze/20 pb-3">
                  <span className="font-mono text-[11px] tracking-wider text-bronze uppercase">
                    Primary Witness · P.Mich.inv. 6238
                  </span>
                  <span className="border border-tier-verified/40 bg-tier-verified/10 px-2 py-0.5 font-mono text-[10px] text-tier-verified">
                    VERIFIED · c. AD 200
                  </span>
                </div>

                <div className="museum-spotlight-stage relative mt-4 flex h-[390px] items-center justify-center p-4">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-gold/65"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-gold/65"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-gold/65"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-gold/65"
                  />
                  <picture className="flex h-full items-center justify-center">
                    <source
                      media="(max-width: 1023px)"
                      srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
                    />
                    <img
                      src="/media/p46-umich-fol71v.webp"
                      alt="Papyrus 46 (P.Mich.inv. 6238, fol. 71v) preserving 2 Corinthians 11:33"
                      width={632}
                      height={1000}
                      fetchPriority="high"
                      decoding="sync"
                      className="h-full w-auto object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.85)]"
                    />
                  </picture>
                </div>

                <div className="mt-4 border-t border-bronze/20 pt-3.5">
                  <p className="font-mono text-xs tracking-wide text-gold">
                    ΕΝ ϹΑΡΓΑΝΗ ΕΧΑΛΑϹΘΗΝ ΔΙΑ ΤΟΥ ΤΕΙΧΟΥϹ
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
                    <strong>Papyrus 46 (Fol. 71v / Scribal p. 142):</strong> Line 1 preserves
                    Paul’s firsthand account of escaping Damascus in a rope basket under
                    Nabataean King Aretas IV (<em>2 Cor 11:32–33</em>)—locking our Episode 01
                    backward chronology before AD 40.{" "}
                    <span className="text-slate-archival">
                      (University of Michigan Papyrus Collection, Public Domain)
                    </span>
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-bronze/15 pt-3 font-mono text-[11px]">
                    <Link
                      href="/artifacts/papyrus-46-2-cor-11-33/"
                      className="text-gold uppercase hover:underline"
                    >
                      Open Catalog Entry →
                    </Link>
                    <Link
                      href="/museum/world-of-saul/?exhibit=EXP-GAL03-CASE-01"
                      className="text-parchment-muted uppercase hover:text-gold"
                    >
                      Inspect in Museum Vitrine →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICIAL CHANNEL TRAILER VITRINE (MOVED IMMEDIATELY BELOW HERO) */}
      <section className="border-b border-bronze/20 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ChannelTrailerShowcase />
        </div>
      </section>

      {/* ILLUSTRATED DEPARTMENT PORTALS (2x2 ON MOBILE SO 4 WINGS ARE VISIBLE AT ONCE!) */}
      <section className="border-b border-bronze/20 bg-bathymetry/60 py-12 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] text-bronze uppercase sm:text-xs">
                Curatorial Departments &amp; Galleries
              </span>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-parchment sm:mt-2 sm:text-4xl">
                Explore the Archive by Discipline
              </h2>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:mt-8 sm:gap-6 lg:grid-cols-4">
            {[
              {
                href: "/people/",
                kicker: "Prosopography",
                title: "Historical Figures",
                desc: "Saul of Tarsus, Caiaphas, Pilate, Gamaliel, and Aretas IV—paired with excavated material witnesses.",
                img: resolveArtifactThumbUrl("ART-REC-3D-TARSUS-PAVLVS-MONUMENT"),
              },
              {
                href: "/places/",
                kicker: "Pleiades GIS",
                title: "Sites & GIS Atlas",
                desc: "Tarsus, Jerusalem, Caesarea Maritima, Damascus, Antioch, and Petra mapped with live GIS coordinates.",
                img: resolveArtifactThumbUrl("ART-REC-3D-HERODIAN-SOREG-PRECINCT"),
              },
              {
                href: "/topics/",
                kicker: "Koine Syntax",
                title: "Passages & Studies",
                desc: "Interactive Greek majuscule exhibits, dual-naming papyri, and primary textual studies.",
                img: resolveArtifactThumbUrl("ART-REC-3D-ROMAN-TABULARIUM-HOKAI"),
              },
              {
                href: "/museum/world-of-saul/",
                kicker: "WebGL & UE 5.8",
                title: "3D Virtual Museum",
                desc: "Inspect inscriptions, coins, and architectural reconstructions under interactive grazing raking light.",
                img: resolveArtifactThumbUrl("ART-REC-3D-PAPHOS-TRIBUNAL-ACTS13"),
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="museum-card-sheen group flex flex-col overflow-hidden border border-bronze/30 bg-bathymetry transition-colors hover:border-gold"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                  <img
                    src={card.img}
                    alt={card.title}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bathymetry via-obsidian/20 to-transparent" />
                  <span className="absolute top-2 left-2 border border-bronze/45 bg-obsidian/90 px-1.5 py-0.5 font-mono text-[8.5px] tracking-wider text-gold uppercase sm:top-2.5 sm:left-2.5 sm:px-2 sm:text-[10px]">
                    {card.kicker}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                  <div>
                    <h3 className="font-serif text-base leading-snug font-semibold text-parchment group-hover:text-gold sm:text-xl">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-parchment-muted sm:mt-2 sm:line-clamp-none sm:text-xs">
                      {card.desc}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] text-gold uppercase sm:mt-4 sm:text-[11px]">
                    Enter <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CLEARED ARTIFACTS (2-UP GALLERY ON MOBILE, 4-UP ON DESKTOP) */}
      <section className="border-b border-bronze/20 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] text-bronze uppercase sm:text-xs">
                Material Culture &amp; Epigraphy
              </span>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-parchment sm:mt-2 sm:text-4xl">
                Crown-Jewel Relics &amp; 3D Reconstructions
              </h2>
            </div>
            <Link
              href="/artifacts/"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-gold uppercase hover:underline sm:text-xs"
            >
              Inspect All 25 Objects
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-6 lg:grid-cols-4">
            {heroPlates.map((plate) => {
              const vp = plateFromArtifact(plate);
              return (
                <Link
                  key={plate.id}
                  href={`/artifacts/${plate.slug}/`}
                  className="museum-card-sheen group flex flex-col border border-bronze/25 bg-bathymetry transition-colors hover:border-gold/60"
                >
                  {vp ? (
                    <MuseumPlateStage
                      plate={vp}
                      aspectClass="aspect-[4/3]"
                      className="border-0 border-b border-bronze/20"
                    />
                  ) : null}
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <span className="truncate font-mono text-[9px] text-bronze uppercase sm:text-[10px]">
                      {plate.dateDisplay.split("(")[0].trim()}
                    </span>
                    <h3 className="mt-1 line-clamp-2 font-serif text-sm leading-snug font-semibold text-parchment group-hover:text-gold sm:line-clamp-none sm:text-lg">
                      {plate.title}
                    </h3>
                    <p className="mt-1 truncate font-mono text-[9.5px] text-slate-archival sm:mt-1.5 sm:text-[11px]">
                      {plate.accession}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* THREE PILLARS OF DOCUMENTARY GOVERNANCE (ILLUSTRATED) */}
      <section className="border-b border-bronze/20 bg-bathymetry py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3 sm:gap-8">
            <div className="museum-card-sheen overflow-hidden border border-bronze/25 bg-obsidian/70">
              <div className="relative h-28 w-full overflow-hidden border-b border-bronze/20">
                <img
                  src={resolveArtifactThumbUrl("ART-REC-3D-ACTS139-CONSERVATION")}
                  alt="Raking-light papyrus conservation study"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-gold uppercase">
                  <Scale className="h-4 w-4" />
                  Epistemic Stratification
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
                  Facts Separated from Hypotheses
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                  We never blur ancient primary texts with later tradition. Post-AD 70
                  rabbinic compilations (<em>Mishnah c. AD 200</em>; <em>Bavli c. AD 500–600</em>)
                  and comparative museum objects carry explicit chronological disclosures on
                  screen.
                </p>
              </div>
            </div>

            <div className="museum-card-sheen overflow-hidden border border-bronze/25 bg-obsidian/70">
              <div className="relative h-28 w-full overflow-hidden border-b border-bronze/20">
                <img
                  src={resolveArtifactThumbUrl("ART-REC-3D-ROMAN-BASILICA-LEX-IVLIA")}
                  alt="Roman civic basilica and Lex Julia statutory bronze study"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-gold uppercase">
                  <BookOpen className="h-4 w-4" />
                  Scholarly Independence
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
                  Constructive Academic Dialogue
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                  Participating historians, epigraphers, and archaeologists speak strictly
                  within their empirical specialization. Competing interpretations are
                  weighed fairly, and contributors never endorse views outside their own
                  remarks.
                </p>
              </div>
            </div>

            <div className="museum-card-sheen overflow-hidden border border-bronze/25 bg-obsidian/70">
              <div className="relative h-28 w-full overflow-hidden border-b border-bronze/20">
                <img
                  src={resolveArtifactThumbUrl("ART-REC-3D-SILENT-RECORD-VAULT")}
                  alt="Tier V Silent Record limestone pedestal study"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-gold uppercase">
                  <Landmark className="h-4 w-4" />
                  Archival &amp; Visual Restraint
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
                  Written Clearance Before Use
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                  Every artifact photograph, excavation clip, and academic excerpt requires
                  verified open-access licensing or signed written permission prior to
                  inclusion—paired with non-sensationalized architectural visualization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIVE-TIER EPISTEMIC CONTRACT */}
      <section className="border-b border-bronze/20 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              On-Screen Evidentiary Contract
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
              Every Claim Graded Across Five Transparent Tiers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
              Rather than smoothing over gaps in the ancient record, each sequence in{" "}
              <em>The Testament Archive</em> displays its evidentiary classification
              directly to the viewer—including stamping{" "}
              <span className="font-mono text-parchment">[UNKNOWN]</span> where first-century
              sources are silent.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-4 md:grid-cols-5">
            {EPISTEMIC_TIERS.map((tier, idx) => (
              <div
                key={tier.id}
                className={`museum-card-sheen flex flex-col justify-between border border-bronze/25 bg-bathymetry p-4 sm:p-5 ${
                  idx === 4 ? "col-span-2 md:col-span-1" : ""
                }`}
              >
                <div>
                  <span
                    className={`inline-block border px-2 py-0.5 font-mono text-[9.5px] tracking-wider sm:px-2.5 sm:py-1 sm:text-[10px] ${tier.badgeStyle}`}
                  >
                    {tier.shortCode}
                  </span>
                  <h3 className="mt-2.5 font-serif text-lg font-semibold text-parchment sm:mt-3 sm:text-xl">
                    {tier.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-parchment-muted">
                    {tier.definition}
                  </p>
                </div>
                <p className="mt-3 border-t border-bronze/15 pt-2.5 text-[11px] leading-relaxed text-slate-archival sm:mt-4 sm:pt-3">
                  <strong className="text-parchment-muted">Ep. 01 Anchor:</strong>{" "}
                  {tier.exampleInEp01}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 sm:mt-12">
            <ActsCommaWidget />
          </div>
        </div>
      </section>

      {/* SEASON 1 SLATE & SCHOLAR CTA */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                <Compass className="h-4 w-4" />
                Season One Architecture
              </div>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
                Paul: The Journeys That Changed the Ancient World
              </h2>
              <div className="mt-8 space-y-4">
                {SEASON_01_SLATE.map((ep) => {
                  const epVis = EPISODE_SLATE_VISUALS[ep.ep];
                  return (
                    <Link
                      key={ep.ep}
                      href={ep.href}
                      className="museum-card-sheen group grid overflow-hidden border border-bronze/25 bg-bathymetry transition-colors hover:border-gold/60 sm:grid-cols-12"
                    >
                      {epVis && (
                        <div className="museum-spotlight-stage relative aspect-[16/9] overflow-hidden sm:col-span-4 sm:aspect-auto">
                          <img
                            src={epVis.imageUrl}
                            alt={epVis.caption}
                            width={1600}
                            height={900}
                            loading="lazy"
                            className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                          />
                          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(7,10,15,0.7)]" />
                        </div>
                      )}
                      <div className="p-5 sm:col-span-8">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-gold uppercase">
                            {ep.ep}
                          </span>
                          <span className="font-mono text-[11px] text-slate-archival">
                            {ep.status}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-serif text-xl font-semibold text-parchment group-hover:text-gold">
                          {ep.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-parchment-muted">
                          {ep.scope}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-28 border border-bronze/40 bg-bathymetry p-6 sm:p-7">
                <div className="mb-5 flex items-center gap-4 border-b border-bronze/20 pb-5">
                  <img
                    src="/brand/testament-archive-seal-full.webp"
                    alt="The Testament Archive Official Institutional Seal"
                    width={92}
                    height={92}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 object-contain sm:h-22 sm:w-22"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-xs tracking-wider text-gold uppercase">
                      <ShieldCheck className="h-4 w-4" />
                      Institutional Seal &amp; Charter
                    </div>
                    <div className="mt-1 font-serif text-xl font-semibold text-parchment">
                      Academic &amp; Archival Verification
                    </div>
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-parchment">
                  Invited Scholars, Museum Curators &amp; Rights Officers
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
                  If you received an interview invitation from{" "}
                  <span className="font-mono text-parchment">
                    damein@testamentarchive.org
                  </span>
                  , our complete editorial safeguards, non-endorsement guarantees, remote
                  recording protocol, and commercial licensing terms are published openly
                  for your review.
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-bronze/20 pt-5 text-xs text-parchment-muted">
                  <li>
                    • 15–30 minute remote recorded academic interviews with advance
                    question briefs &amp; honoraria
                  </li>
                  <li>
                    • Optional pre-release review of the exact edited context of your
                    remarks
                  </li>
                  <li>
                    • Zero use of un-cleared archival footage, ShareAlike-restricted
                    stills, or unverified Fair Use clips
                  </li>
                </ul>

                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href="/scholars/"
                    className="inline-flex items-center justify-center gap-2 border border-gold bg-bronze/20 px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase transition-colors hover:bg-bronze/30"
                  >
                    Read Academic &amp; Rights Charter
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact/"
                    className="inline-flex items-center justify-center border border-bronze/30 bg-obsidian px-5 py-3 font-mono text-xs tracking-wider text-parchment-muted uppercase hover:text-parchment"
                  >
                    Verify Production Masthead
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <CuratorialFaqLedger
            recordId="INSTITUTIONAL-CHARTER"
            lastVerifiedDate={asOfDate}
            faqs={HOME_FAQS}
          />
        </div>
      </section>
    </div>
  );
}
