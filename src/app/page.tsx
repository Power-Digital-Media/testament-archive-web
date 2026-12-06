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

export default function HomePage() {
  ReactDOM.preload("/media/p46-umich-fol71v.webp", {
    as: "image",
    fetchPriority: "high",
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
      {/* HERO MASTHEAD */}
      <section className="museum-grid-bg relative overflow-hidden border-b border-bronze/25">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-3.5 py-1.5 font-mono text-xs tracking-[0.18em] text-gold uppercase">
                Biblical Archaeology · Season 01 In Production
              </div>

              <h1 className="mt-6 font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-parchment sm:text-6xl">
                Where Excavated Stone, Ancient Papyri, and Primary Texts Speak First.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-parchment-muted sm:text-lg">
                <strong className="text-parchment">The Testament Archive</strong> is a
                long-form historical and archaeological documentary series investigating
                the first-century Mediterranean world—combining museum epigraphy,
                specialist scholarship, precision cartography, and strictly disclosed
                architectural reconstruction without sensationalism or invented lore.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/research/"
                    className="inline-flex items-center gap-2.5 border border-gold bg-bronze/20 px-6 py-3.5 font-mono text-xs font-medium tracking-wider text-gold uppercase transition-colors hover:bg-bronze/30"
                  >
                    Explore Research Archive
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/museum/world-of-saul/"
                    className="inline-flex items-center gap-2.5 border border-bronze/40 bg-bathymetry px-6 py-3.5 font-mono text-xs font-medium tracking-wider text-parchment uppercase transition-colors hover:border-gold hover:text-gold"
                  >
                    Enter Virtual Museum
                  </Link>
                  <Link
                    href="/episodes/before-paul/"
                    className="inline-flex items-center gap-2.5 border border-bronze/35 bg-bathymetry px-5 py-3.5 font-mono text-xs font-medium tracking-wider text-parchment-muted uppercase transition-colors hover:border-gold hover:text-gold"
                  >
                    Episode 01 Dossier
                  </Link>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-bronze/20 pt-8">
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-slate-archival uppercase">
                    Evidentiary Standard
                  </dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-parchment">
                    5-Tier Graded
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-slate-archival uppercase">
                    Episode 01 Scope
                  </dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-parchment">
                    Pre-Damascus
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-slate-archival uppercase">
                    Rights Policy
                  </dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-parchment">
                    100% Cleared
                  </dd>
                </div>
              </dl>
            </div>

            {/* HERO ARTIFACT CARD: PAPYRUS 46 */}
            <div className="lg:col-span-5">
              <div className="border border-bronze/35 bg-bathymetry p-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-bronze/20 pb-3">
                  <span className="font-mono text-[11px] tracking-wider text-bronze uppercase">
                    Primary Witness · P.Mich.inv. 6238
                  </span>
                  <span className="border border-tier-verified/40 bg-tier-verified/10 px-2 py-0.5 font-mono text-[10px] text-tier-verified">
                    VERIFIED · c. AD 200
                  </span>
                </div>

                <div className="mt-4 flex h-[360px] items-center justify-center bg-obsidian p-4 sm:h-[410px]">
                  <img
                    src="/media/p46-umich-fol71v.webp"
                    alt="Papyrus 46 (P.Mich.inv. 6238, fol. 71v) preserving 2 Corinthians 11:33"
                    width={632}
                    height={1000}
                    fetchPriority="high"
                    decoding="sync"
                    className="h-full w-auto object-contain"
                  />
                </div>

                <div className="mt-4 border-t border-bronze/20 pt-3.5">
                  <p className="font-mono text-xs tracking-wide text-gold">
                    ΕΝ ϹΑΡΓΑΝΗ ΕΧΑΛΑϹΘΗΝ ΔΙΑ ΤΟΥ ΤΕΙΧΟΥϹ
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
                    <strong>Papyrus 46 (Fol. 71v / Scribal p. 142):</strong> Line 1 preserves
                    Paul's firsthand account of escaping Damascus in a rope basket under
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

      {/* THREE PILLARS OF DOCUMENTARY GOVERNANCE */}
      <section className="border-b border-bronze/20 bg-bathymetry py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="border-l-2 border-bronze/50 pl-5">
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

            <div className="border-l-2 border-bronze/50 pl-5">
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

            <div className="border-l-2 border-bronze/50 pl-5">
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
      </section>

      {/* OFFICIAL CHANNEL TRAILER VITRINE */}
      <section className="border-b border-bronze/20 py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ChannelTrailerShowcase />
        </div>
      </section>

      {/* FIVE-TIER EPISTEMIC CONTRACT */}
      <section className="border-b border-bronze/20 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              On-Screen Evidentiary Contract
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
              Every Claim Graded Across Five Transparent Tiers
            </h2>
            <p className="mt-3 text-base leading-relaxed text-parchment-muted">
              Rather than smoothing over gaps in the ancient record, each sequence in{" "}
              <em>The Testament Archive</em> displays its evidentiary classification
              directly to the viewer—including stamping{" "}
              <span className="font-mono text-parchment">[UNKNOWN]</span> where first-century
              sources are silent.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {EPISTEMIC_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between border border-bronze/25 bg-bathymetry p-5"
              >
                <div>
                  <span
                    className={`inline-block border px-2.5 py-1 font-mono text-[10px] tracking-wider ${tier.badgeStyle}`}
                  >
                    {tier.shortCode}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-parchment">
                    {tier.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
                    {tier.definition}
                  </p>
                </div>
                <p className="mt-4 border-t border-bronze/15 pt-3 text-[11px] leading-relaxed text-slate-archival">
                  <strong className="text-parchment-muted">Ep. 01 Anchor:</strong>{" "}
                  {tier.exampleInEp01}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <ActsCommaWidget />
          </div>
        </div>
      </section>

      {/* FEATURED CLEARED ARTIFACTS */}
      <section className="border-b border-bronze/20 bg-bathymetry py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                Material Culture &amp; Epigraphy
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
                Selected Plates from the Episode 01 Vault
              </h2>
            </div>
            <Link
              href="/artifacts/"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-gold uppercase hover:underline"
            >
              Inspect All Cataloged Artifacts &amp; Papyri
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {heroPlates.map((plate) => {
              const vp = plateFromArtifact(plate);
              return (
                <Link
                  key={plate.id}
                  href={`/artifacts/${plate.slug}/`}
                  className="museum-card-sheen group flex flex-col border border-bronze/25 bg-obsidian transition-colors hover:border-gold/60"
                >
                  {vp ? (
                    <MuseumPlateStage
                      plate={vp}
                      aspectClass="aspect-[4/3]"
                      className="border-0 border-b border-bronze/20"
                    />
                  ) : null}
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono text-[10px] text-bronze uppercase">
                      {plate.dateDisplay.split("(")[0].trim()}
                    </span>
                    <h3 className="mt-1 font-serif text-lg leading-snug font-semibold text-parchment group-hover:text-gold">
                      {plate.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] text-slate-archival">
                      {plate.accession}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ILLUSTRATED DEPARTMENT PORTALS */}
      <section className="border-b border-bronze/20 py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                Curatorial Departments &amp; Galleries
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
                Explore the Archive by Discipline
              </h2>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: "/people/",
                kicker: "Dept B · Prosopography",
                title: "Historical & Biblical Figures",
                desc: "Saul of Tarsus, Caiaphas, Pilate, Gamaliel, and Aretas IV—paired with excavated material witnesses.",
                img: "/vault-media/plates/tarsus-roman-civic-agora-bilingual-paulos-honorific-stele-study-71d62d7c.webp",
              },
              {
                href: "/places/",
                kicker: "Dept F · Pleiades GIS",
                title: "Archaeological Sites & Atlas",
                desc: "Tarsus, Jerusalem, Caesarea Maritima, Damascus, Antioch, and Petra mapped with live GIS coordinates.",
                img: "/vault-media/plates/pre-70-herodian-temple-soreg-balustrade-warning-slab-and-14-hel-steps-8569ebee.webp",
              },
              {
                href: "/topics/",
                kicker: "Dept A · Koine Syntax",
                title: "Passages & Study Monographs",
                desc: "Interactive Greek majuscule exhibits, dual-naming papyri, and primary textual studies.",
                img: "/vault-media/plates/roman-provincial-tabularium-bilingual-ho-kai-qui-et-archive-study-ccb926e4.webp",
              },
              {
                href: "/museum/world-of-saul/",
                kicker: "Dept J · WebGL & UE 5.8",
                title: "3D Virtual Museum Wing",
                desc: "Inspect inscriptions, coins, and architectural reconstructions under interactive grazing raking light.",
                img: "/vault-media/plates/paphos-proconsular-tribunal-sella-curulis-sergius-paulus-study-d67a3d2b.webp",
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
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bathymetry via-obsidian/20 to-transparent" />
                  <span className="absolute top-2.5 left-2.5 border border-bronze/45 bg-obsidian/90 px-2 py-0.5 font-mono text-[10px] tracking-wider text-gold uppercase">
                    {card.kicker}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-parchment group-hover:text-gold">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
                      {card.desc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-gold uppercase">
                    Enter Wing <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEASON 1 SLATE & SCHOLAR CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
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
              <div className="sticky top-28 border border-bronze/40 bg-bathymetry p-7">
                <div className="mb-5 flex items-center gap-4 border-b border-bronze/20 pb-5">
                  <img
                    src="/brand/testament-archive-seal-full.webp"
                    alt="The Testament Archive Official Institutional Seal"
                    width={92}
                    height={92}
                    loading="lazy"
                    className="h-22 w-22 shrink-0 object-contain"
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
                    outreach@testamentarchive.org
                  </span>{" "}
                  or a licensing inquiry from{" "}
                  <span className="font-mono text-parchment">
                    permissions@testamentarchive.org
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
