import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TierBadge } from "@/components/design-system/EpistemicBadges";
import { MuseumPlateStage } from "@/components/design-system/MuseumPlateStage";
import { PleiadesMiniAtlas } from "@/components/design-system/PleiadesMiniAtlas";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildCollectionHubGraph, buildInstitutionalMetadata } from "@/lib/seoSchema";
import { resolvePlaceVisual } from "@/lib/visualCurator";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Archaeological Sites & Pleiades Historical Gazetteer",
  description:
    "Pleiades-verified cities, mountain passes, harbors, and road corridors of the first-century Mediterranean and Near East.",
  canonicalPath: "/places/",
  ogType: "website",
  keywords: ["biblical geography", "first century archaeological sites", "Tarsus", "Jerusalem", "Caesarea Maritima", "Damascus"],
});

export default function PlacesIndexPage() {
  const places = ArchiveRepository.listPlaces();
  const jsonLd = buildCollectionHubGraph({
    title: "Archaeological Locations & Pleiades Gazetteer",
    description:
      "Excavated first-century Mediterranean and Near Eastern archaeological sites anchored to Pleiades coordinates.",
    path: "/places/",
    items: places.map((pl) => ({
      name: `${pl.ancientName} (${pl.modernName})`,
      path: `/places/${pl.slug}/`,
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
        <div className="flex flex-col justify-between gap-6 border-b border-bronze/25 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              Department F · Historical Geography &amp; Stratigraphy
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              Archaeological Locations &amp; Gazetteer
            </h1>
            <p className="mt-4 text-base leading-relaxed text-parchment-muted">
              Every geographical site is anchored to verified Pleiades Ancient World
              Gazetteer coordinates, first-century provincial boundaries, and explicit
              route-uncertainty notes.
            </p>
          </div>

          <Link
            href="/map/"
            className="inline-flex items-center gap-2 border border-gold bg-bronze/20 px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase hover:bg-bronze/30"
          >
            Launch Interactive GIS Atlas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {places.map((pl) => {
            const plate = resolvePlaceVisual(pl);
            return (
              <article
                key={pl.id}
                className="museum-card-sheen flex flex-col justify-between overflow-hidden border border-bronze/25 bg-bathymetry transition-colors hover:border-gold/60"
              >
                <div>
                  {plate ? (
                    <MuseumPlateStage
                      plate={plate}
                      href={`/places/${pl.slug}/`}
                      aspectClass="aspect-[16/9]"
                      className="border-0 border-b border-bronze/25"
                    />
                  ) : (
                    <Link href={`/places/${pl.slug}/`} className="block">
                      <PleiadesMiniAtlas
                        latitude={pl.latitude}
                        longitude={pl.longitude}
                        siteLabel={pl.ancientName}
                        pleiadesId={pl.pleiadesId}
                        className="aspect-[16/9] border-0 border-b border-bronze/25"
                      />
                    </Link>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-bronze uppercase">
                        Pleiades {pl.pleiadesId ?? "Verified"}
                      </span>
                      <TierBadge tier={pl.coordinateConfidence} />
                    </div>

                    <h2 className="mt-3 font-serif text-2xl font-semibold text-parchment">
                      <Link href={`/places/${pl.slug}/`} className="hover:text-gold">
                        {pl.ancientName}
                      </Link>
                    </h2>
                    <p className="mt-1 font-mono text-xs text-slate-archival">
                      {pl.modernName}, {pl.modernCountry} · {pl.province1stC}
                    </p>

                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-parchment-muted">
                      {pl.archaeologicalSummary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-bronze/15 px-6 py-3.5 font-mono text-xs">
                  <span className="text-slate-archival">
                    {pl.latitude.toFixed(2)}°N, {pl.longitude.toFixed(2)}°E
                  </span>
                  <Link
                    href={`/places/${pl.slug}/`}
                    className="inline-flex items-center gap-1.5 text-gold uppercase hover:underline"
                  >
                    Site Dossier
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
