import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, FileText } from "lucide-react";
import { EPISODE_01_MOVEMENTS, EPISTEMIC_TIERS } from "@/data/archiveData";
import { EP01_CH02_MEDIA_ATTRIBUTIONS } from "@/data/episodeMediaAttributions";
import { ChannelTrailerShowcase } from "@/components/design-system/ChannelTrailerShowcase";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  buildEpisodeDossierGraph,
  buildInstitutionalMetadata,
} from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Episode 01 Dossier — Before Paul: The Making of Saul of Tarsus",
  fullScholarlyTitle:
    "Season 01, Episode 01 Production Dossier — Before Paul: The Making of Saul of Tarsus",
  description:
    "Complete 8-movement historical and archaeological production dossier for Season 1, Episode 01 of The Testament Archive, concluding strictly prior to Acts 9:3.",
  canonicalPath: "/episodes/before-paul/",
  ogType: "article",
  recordId: "S01E01",
  section: "Documentary Production Dossiers",
  keywords: [
    "Before Paul Saul of Tarsus",
    "Saul of Tarsus biography",
    "Gamaliel the Elder Acts 22:3",
    "Stephen martyrdom Acts 7",
    "Paul Roman citizenship Tarsus",
  ],
});

const UNKNOWN_SLOTS = [
  "Names of Saul's father and mother",
  "Father's specific trade or civic office in Tarsus",
  "Exact household wealth (beyond Dio Or. 34.23 civic context)",
  "Exact calendar year of Saul's birth (~20s neanias in Acts 7:58)",
  "Whether Saul ever married prior to Damascus",
  "First two Roman citizen names (praenomen & nomen gentile)",
];

const AUDIT_GUARDRAILS = [
  {
    topic: "Roman Syria-Cilicia vs. Galatians 1:21",
    rule: "Tacitus (Ann. 2.78–80; 6.41; 12.55), Strabo (14.5.6), and Suetonius (Vesp. 8.4) independently establish Smooth Cilicia's attachment to Imperial Syria until AD 72; Galatians 1:21 (ta klimata) is cited strictly for Paul's travel geography, never as standalone proof of Roman provincial law.",
  },
  {
    topic: "Acts 23:16 Extended Family Boundary",
    rule: "Establishes that Paul had a sister and a sister's son present in Jerusalem in the late AD 50s who warned him in the Antonia Fortress—without assuming his sister's marital status, date of arrival, or residence.",
  },
  {
    topic: "Skēnopoios & Antiochene Patristic Witnesses",
    rule: "Foregrounds John Chrysostom (PG 62.622 / PG 50.491: skytotomos & skēnorrapheion), Origen (skēnorraphos), and ~75-skin Vindolanda Roman leather tent panels against Pliny's cilicium looms, while noting Pollux 7.189 reflects only classical Attic stage-prop usage.",
  },
  {
    topic: "Chronological Stratification of Rabbinic Texts",
    rule: "Every citation from the Mishnah (compiled c. AD 200, including m. Kelim 26:5, m. Avot 1:16, and m. Sanhedrin) or Babylonian Talmud (redacted c. AD 500–600) carries its explicit redaction date on screen and is never retrojected uncritically into the AD 30s.",
  },
  {
    topic: "Acts 26:10 (Katēnegka Psēphon) & Persecution Scope",
    rule: "Separates recorded house-to-house arrests and synagogue lashings from unrecorded stone-throwing myths, and weighs literal tribunal voting against the established Koine moral-approval idiom in 4 Maccabees 15:26 without assuming Great Sanhedrin membership.",
  },
  {
    topic: "Two-Stage Aretas IV Chronological Lock",
    rule: "Anchors Stage 2 (Paul's basket escape in 2 Cor 11:32–33 on P46) before King Aretas IV's death in AD 40, then counts backward across Galatians 1:17–18 ('after three years') to place Stage 1—Saul's northward march—in c. AD 31/32–35/36.",
  },
];

export default function Episode01Page() {
  const getTierStyle = (id: string) =>
    EPISTEMIC_TIERS.find((t) => t.id === id)?.badgeStyle ?? "";
  const asOfDate = ArchiveRepository.getAsOfDate();
  const ep01Record = ArchiveRepository.getEpisodeBySlug("before-paul");
  const linkedArtifacts = (ep01Record?.artifactIds ?? [])
    .map((id) => ArchiveRepository.getArtifactById(id))
    .filter((a) => a !== null);

  const jsonLd = buildEpisodeDossierGraph({
    episodeId: "S01E01",
    episodeNumber: 1,
    seasonNumber: 1,
    slug: "before-paul",
    title: "Before Paul: The Making of Saul of Tarsus",
    description:
      "Complete 8-movement historical and archaeological production dossier for Season 1, Episode 01 of The Testament Archive, concluding strictly prior to Acts 9:3.",
    asOfDate,
    durationIso: "PT34M30S",
    includeTrailerVideo: true,
    chapters: EPISODE_01_MOVEMENTS.map((mov) => ({
      code: mov.code,
      anchorId: mov.code.toLowerCase().replace(/\s+/g, "-"),
      timecode: mov.timecode,
      title: mov.title,
      summary: mov.summary,
    })),
    aboutArtifactPaths: linkedArtifacts.map((a) => ({
      name: a.title,
      path: `/artifacts/${a.slug}/`,
    })),
  });

  return (
    <div className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* HEADER */}
        <div className="max-w-4xl border-b border-bronze/25 pb-12">
          <div className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-3 py-1 font-mono text-xs tracking-wider text-gold uppercase">
            Season 01 · Episode 01 Production Dossier (~34 Minutes)
          </div>
          <h1 className="mt-5 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            Before Paul: The Making of Saul of Tarsus
          </h1>
          <p className="mt-5 text-base leading-relaxed text-parchment-muted sm:text-lg">
            <strong>Central Historical Question:</strong> Who was Saul of Tarsus before
            the Damascus Road—and how did three intersecting worlds (cosmopolitan
            Hellenistic Tarsus, hereditary Roman civic status, and Gamaliel's Pharisaic
            Jerusalem circle) shape the young Torah zealot who marched north to extinguish
            the earliest Jesus movement?
          </p>
          <p className="mt-4 border-l-2 border-gold bg-bathymetry px-4 py-3 font-mono text-xs text-parchment">
            Strict Narrative Cutoff: Episode 01 concludes on the volcanic basalt plain
            south of Damascus strictly PRIOR to Acts 9:3 (Episode 02 investigates the
            Damascus encounter, Nabataean Arabia under Aretas IV, and the missing decade).
          </p>
          <div className="mt-5 border border-gold/40 bg-bronze/10 p-4">
            <div className="font-mono text-[11px] tracking-wider text-gold uppercase">
              Studio Production Status · Film In Active Production · Research Dossier Live Today
            </div>
            <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
              The 8-movement script, primary-source apparatus, and museum plates below are
              locked and open for public inspection today while the Episode 01 documentary
              film and Unreal Engine 5.8 reconstructions are in active studio production.
            </p>
          </div>
        </div>

        {/* OFFICIAL SERIES & EPISODE 01 TRAILER */}
        <section className="mt-12">
          <ChannelTrailerShowcase
            kicker="Official Channel Trailer · Introducing Episode 01 (0:55)"
            heading="Preview the Visual World Behind Episode 01"
          />
        </section>

        {/* 8-MOVEMENT CHAPTER ARCHITECTURE */}
        <section className="mt-14">
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            <FileText className="h-4 w-4" />
            Eight-Movement Documentary Architecture (SEQ A – SEQ H)
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
            Sequence-by-Sequence Historical Progression
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {EPISODE_01_MOVEMENTS.map((mov) => (
              <div
                key={mov.code}
                id={mov.code.toLowerCase().replace(/\s+/g, "-")}
                className="scroll-mt-24 flex flex-col justify-between border border-bronze/25 bg-bathymetry p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-gold">
                      {mov.code} · {mov.timecode}
                    </span>
                    <span
                      className={`border px-2.5 py-0.5 font-mono text-[10px] ${getTierStyle(
                        mov.epistemicFocus
                      )}`}
                    >
                      {mov.historicalWindow}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-parchment">
                    {mov.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-parchment-muted">
                    {mov.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-bronze/15 pt-4">
                  {mov.keySources.map((src) => (
                    <span
                      key={src}
                      className="border border-bronze/20 bg-obsidian px-2.5 py-1 font-mono text-[11px] text-parchment-muted"
                    >
                      {src}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* THE [UNKNOWN] FAMILY DOSSIER */}
        <section className="mt-20 border border-bronze/30 bg-bathymetry p-7 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs tracking-[0.2em] text-slate-archival uppercase">
                Epistemic Honesty in Action · SEQ C
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
                Why We Stamp Six Biographical Slots [UNKNOWN]
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
                Centuries of popular biographies have invented details about Saul's
                childhood home, wealthy merchant father, or Galilean origins (such as
                Jerome's AD 392 Gischala legend in <em>De Viris Illustribus</em> 5). In{" "}
                <em>The Testament Archive</em>, where first-century sources fall silent,
                we display the silence openly rather than filling it with conjecture.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {UNKNOWN_SLOTS.map((slot) => (
                <div
                  key={slot}
                  className="flex items-start justify-between gap-3 border border-bronze/20 bg-obsidian p-4"
                >
                  <span className="text-xs leading-relaxed text-parchment-muted">
                    {slot}
                  </span>
                  <span className="shrink-0 border border-tier-unknown/40 bg-tier-unknown/10 px-2 py-0.5 font-mono text-[10px] text-tier-unknown">
                    [UNKNOWN]
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SIX RESEARCH AUDIT SAFEGUARDS */}
        <section id="season-slate" className="mt-20">
          <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Peer-Audit Methodological Precision
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
            Six Historical &amp; Philological Guardrails Enforced in Script V1
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {AUDIT_GUARDRAILS.map((g) => (
              <div key={g.topic} className="border border-bronze/20 bg-bathymetry p-6">
                <div className="flex items-center gap-2 font-serif text-xl font-semibold text-parchment">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                  {g.topic}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-parchment-muted">
                  {g.rule}
                </p>
              </div>
            ))}
          </div>

          {/* ON-LOCATION FOOTAGE, ARCHAEOLOGICAL PLATES & OPEN-LICENSE ATTRIBUTIONS */}
          <div id="media-attributions" className="mt-20 border-t border-bronze/25 pt-14">
            <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              Open-License Provenance &amp; Creator Credits
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
              On-Location Footage, Archaeological Plates &amp; Media Attributions
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-parchment-muted">
              Every real-world location film clip, excavated site plate, museum coin, and
              3D historical reconstruction appearing in Episode 01 carries full on-screen
              provenance disclosure, end-credits attribution, and direct creator/repository
              citation below.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {EP01_CH02_MEDIA_ATTRIBUTIONS.map((item) => (
                <div
                  key={item.assetId}
                  className="flex flex-col justify-between border border-bronze/20 bg-bathymetry p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-wider text-gold uppercase">
                        {item.sequence} &middot; {item.disclosureType}
                      </span>
                      <a
                        href={item.licenseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-bronze/35 px-2 py-0.5 font-mono text-[11px] text-parchment-muted hover:border-gold hover:text-gold"
                      >
                        {item.license}
                      </a>
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-semibold text-parchment">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-parchment-muted">
                      <strong>Location:</strong> {item.location}
                    </p>
                    <p className="mt-0.5 text-xs text-parchment-muted">
                      <strong>Creator / Repository:</strong> {item.creator}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-bronze/15">
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-gold uppercase hover:underline"
                    >
                      Source Record
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-4 border-t border-bronze/20 pt-8">
            <Link
              href="/museum/world-of-saul/"
              className="inline-flex items-center gap-2 border border-gold bg-bronze/20 px-6 py-3 font-mono text-xs tracking-wider text-gold uppercase hover:bg-bronze/30"
            >
              Enter Virtual Museum Wing (EXH-WORLD-OF-SAUL)
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/artifacts/"
              className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-6 py-3 font-mono text-xs tracking-wider text-parchment uppercase hover:border-gold hover:text-gold"
            >
              Artifact &amp; Manuscript Catalog
            </Link>
            <Link
              href="/vault/"
              className="inline-flex items-center gap-2 border border-bronze/35 bg-bathymetry px-6 py-3 font-mono text-xs tracking-wider text-parchment uppercase hover:border-gold hover:text-gold"
            >
              Inspect Cleared Episode 01 Vault
            </Link>
            <Link
              href="/scholars/"
              className="inline-flex items-center gap-2 border border-bronze/35 bg-bathymetry px-6 py-3 font-mono text-xs tracking-wider text-parchment uppercase hover:border-gold hover:text-gold"
            >
              Review Scholar &amp; Licensing Governance
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
