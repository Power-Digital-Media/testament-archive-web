import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { SEASON_01_SLATE } from "@/data/archiveData";
import { ChannelTrailerShowcase } from "@/components/design-system/ChannelTrailerShowcase";
import {
  buildCollectionHubGraph,
  buildInstitutionalMetadata,
  buildOfficialTrailerVideoNode,
} from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Documentary Episodes & Production Dossiers — Season 01",
  description:
    "Explore Season 1 documentary production dossiers of The Testament Archive—connecting every chapter directly to our canonical Knowledge Base.",
  canonicalPath: "/episodes/",
  ogType: "website",
  keywords: [
    "Paul documentary series",
    "Saul of Tarsus historical documentary",
    "New Testament archaeology documentary",
    "Before Paul documentary dossier",
  ],
});

export default function EpisodesIndexPage() {
  const kbEpisodes = ArchiveRepository.listEpisodes();
  const baseHubGraph = buildCollectionHubGraph({
    title: "Season One Documentary Production Dossiers",
    description:
      "Season 1 documentary companion dossiers linking every chapter directly to primary inscriptions, manuscripts, and scholarly sources.",
    path: "/episodes/",
    items: kbEpisodes.map((ep) => ({
      name: ep.title,
      path: `/episodes/${ep.slug}/`,
    })),
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...((baseHubGraph["@graph"] as Record<string, unknown>[]) ?? []),
      buildOfficialTrailerVideoNode(),
    ],
  };

  return (
    <div className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl border-b border-bronze/25 pb-10">
          <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Department I · Documentary Production &amp; Research Companion
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            Season One: Paul — The Journeys That Changed the World
          </h1>
          <p className="mt-4 text-base leading-relaxed text-parchment-muted">
            Every documentary episode draws its historical claims, museum plates, GIS
            corridors, and scholarly citations from the same central Knowledge Base as{" "}
            <span className="font-mono text-xs text-parchment">testamentarchive.org</span>{" "}
            and our Unreal Engine 5.8 Virtual Museum.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="border border-tier-verified/40 bg-tier-verified/10 p-5">
            <div className="font-mono text-[11px] tracking-wider text-tier-verified uppercase">
              Live Today · Complete Peer-Audited Research &amp; Production Dossiers
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-parchment">
              Inspect the complete historical research architecture, primary inscriptions,
              manuscript plates, Pleiades GIS sites, and five-tier epistemic claim monographs
              for Season 01 right now.
            </p>
          </div>
          <div className="border border-gold/45 bg-bronze/10 p-5">
            <div className="font-mono text-[11px] tracking-wider text-gold uppercase">
              In Active Studio Production · Documentary Film &amp; UE 5.8 Reconstructions
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-parchment-muted">
              Long-form YouTube documentary episodes and Unreal Engine 5.8 historical
              environments are currently in active studio production. Video embeds and
              synchronized chapter timecodes unlock inside each dossier upon premiere.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <ChannelTrailerShowcase
            kicker="Official Series Trailer · Season 01 Preview (0:55)"
            heading="Watch the Official Introduction to Season One"
          />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {kbEpisodes.map((ep) => (
            <article
              key={ep.id}
              className="flex flex-col justify-between border border-bronze/35 bg-bathymetry p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-gold uppercase">
                  <span>{ep.id}</span>
                  <span>{ep.status.replace(/_/g, " ")}</span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-parchment">
                  <Link href={`/episodes/${ep.slug}/`} className="hover:text-gold">
                    {ep.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
                  {ep.centralQuestion}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-bronze/20 pt-4 font-mono text-xs">
                <span className="text-slate-archival">
                  {ep.artifactIds.length} Linked Objects · {ep.claimSelections.length} Claims
                </span>
                <Link
                  href={`/episodes/${ep.slug}/`}
                  className="inline-flex items-center gap-1.5 text-gold uppercase hover:underline"
                >
                  Open Episode Dossier
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section id="season-slate" className="mt-16 scroll-mt-24 border-t border-bronze/20 pt-14">
          <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            In Active Research &amp; Studio Development · Upcoming Season 01 Slate
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
            Episodes 03 &amp; 04 — Research &amp; Script Architecture Underway
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-parchment-muted">
            Primary epigraphic and geographical records for Episodes 03 and 04 are actively
            being cataloged into the Knowledge Base while Episode 01 and Episode 02 move
            through studio production.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {SEASON_01_SLATE.slice(2).map((item) => (
              <div
                key={item.ep}
                className="border border-bronze/20 bg-bathymetry/70 p-6"
              >
                <div className="font-mono text-xs text-bronze uppercase">
                  {item.ep} · {item.status}
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-parchment">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                  {item.scope}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
