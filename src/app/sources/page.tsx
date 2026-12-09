import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EpistemicCategoryBadge } from "@/components/design-system/EpistemicBadges";
import {
  ArchivalScriptEmblem,
  MuseumPlateStage,
} from "@/components/design-system/MuseumPlateStage";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildCollectionHubGraph, buildInstitutionalMetadata } from "@/lib/seoSchema";
import { resolveSourceVisual } from "@/lib/visualCurator";

function scriptEmblemForSource(lang: string, kind: string): { glyphs: string; kicker: string } {
  const l = lang.toLowerCase();
  const k = kind.toLowerCase();
  if (k.includes("epigraph") || k.includes("inscript")) {
    return { glyphs: "CIIP · LAPIS", kicker: "Monumental Epigraphy" };
  }
  if (l.includes("hebrew") || l.includes("aramaic")) {
    return { glyphs: "תורה · מגילה", kicker: "Hebrew / Aramaic Witness" };
  }
  if (l.includes("greek")) {
    return { glyphs: "ΑΩ · ΚΟΙΝΗ", kicker: "Ancient Greek Witness" };
  }
  if (l.includes("latin")) {
    return { glyphs: "SPQR · CODEX", kicker: "Classical Latin Edition" };
  }
  return { glyphs: "EDITIO · CRITICA", kicker: "Peer-Reviewed Apparatus" };
}

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Primary Historical Sources, Corpora & Redaction Registry",
  description:
    "Verified Greek, Latin, Hebrew, Aramaic, Nabataean, epigraphic, papyrological, rabbinic, and patristic sources indexed in The Testament Archive.",
  canonicalPath: "/sources/",
  ogType: "website",
  keywords: [
    "primary historical sources New Testament",
    "Corpus Inscriptionum Iudaeae Palaestinae CIIP",
    "Josephus Antiquities Jewish War",
    "Tacitus Annals Judea",
    "Mishnah redaction stratification",
  ],
});

export default function SourcesIndexPage() {
  const sources = ArchiveRepository.listSources();
  const jsonLd = buildCollectionHubGraph({
    title: "Primary & Scholarly Source Registry",
    description:
      "Critical editions, epigraphic corpora, and chronologically stratified literary witnesses indexed in The Testament Archive.",
    path: "/sources/",
    items: sources.map((src) => ({
      name: `${src.authorOrInstitution} — ${src.title}`,
      path: `/sources/${src.slug}/`,
    })),
    includeDataset: true,
  });

  return (
    <div className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl border-b border-bronze/25 pb-10">
          <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Department C · Primary Texts, Epigraphic Corpora &amp; Critical Editions
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            Primary &amp; Scholarly Source Registry ({sources.length})
          </h1>
          <p className="mt-4 text-base leading-relaxed text-parchment-muted">
            Every source record preserves its critical edition, composition or redaction
            horizon (stratifying post-AD 70 Mishnaic and Talmudic compilations explicitly),
            and historical limitations.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {sources.map((src) => {
            const plate = resolveSourceVisual(src);
            const emb = scriptEmblemForSource(src.originalLanguage, src.sourceKind);
            return (
              <article
                key={src.id}
                className="museum-card-sheen flex flex-col justify-between overflow-hidden border border-bronze/25 bg-bathymetry transition-colors hover:border-gold/60"
              >
                <div>
                  {plate ? (
                    <MuseumPlateStage
                      plate={plate}
                      href={`/sources/${src.slug}/`}
                      aspectClass="aspect-[21/9]"
                      className="border-0 border-b border-bronze/20"
                    />
                  ) : (
                    <Link href={`/sources/${src.slug}/`} className="block">
                      <ArchivalScriptEmblem
                        scriptGlyphs={emb.glyphs}
                        kicker={emb.kicker}
                        label={`${src.originalLanguage} · ${src.compositionDate}`}
                        className="border-0 border-b border-bronze/20"
                      />
                    </Link>
                  )}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-bronze uppercase">
                        {src.sourceKind.replace(/_/g, " ")} · {src.compositionDate}
                      </span>
                      <EpistemicCategoryBadge category={src.epistemicCategory} />
                    </div>

                    <h2 className="mt-3 font-serif text-2xl font-semibold text-parchment">
                      <Link href={`/sources/${src.slug}/`} className="hover:text-gold">
                        {src.authorOrInstitution} — {src.title}
                      </Link>
                    </h2>
                    <p className="mt-1 font-mono text-xs text-gold">{src.locator}</p>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-parchment-muted">
                      {src.historicalSignificance}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-bronze/15 px-6 py-3.5 font-mono text-xs">
                  <span className="text-slate-archival">{src.id}</span>
                  <Link
                    href={`/sources/${src.slug}/`}
                    className="inline-flex items-center gap-1.5 text-gold uppercase hover:underline"
                  >
                    Inspect Source
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
