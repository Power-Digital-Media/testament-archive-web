import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MediterraneanAtlasClient } from "@/components/design-system/MediterraneanAtlasClient";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildCollectionHubGraph, buildInstitutionalMetadata } from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Interactive Mediterranean & Near East GIS Atlas",
  description:
    "Explore verified Pleiades coordinates, cleared Itiner-e Roman highway vectors, and dashed uncertain route corridors across Cilicia, Syria, Judea, and Nabataea.",
  canonicalPath: "/map/",
  ogType: "website",
  keywords: [
    "biblical GIS map",
    "Roman roads Judea Syria Cilicia",
    "Pleiades ancient geography",
    "Paul journeys map",
    "Damascus road geography",
  ],
});

export default function InteractiveMapPage() {
  const places = ArchiveRepository.listPlaces();
  const gis = ArchiveRepository.getGisAtlas();
  const jsonLd = buildCollectionHubGraph({
    title: "Eastern Mediterranean & Near East Historical GIS Atlas",
    description:
      "Interactive archaeological GIS atlas plotting verified Pleiades coordinates and Roman road corridors.",
    path: "/map/",
    items: places.map((pl) => ({
      name: `${pl.ancientName} (${pl.modernName})`,
      path: `/places/${pl.slug}/`,
    })),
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
              Cartographic Instrument · Pleiades &amp; Itiner-e GIS
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              Eastern Mediterranean &amp; Near East Historical Atlas
            </h1>
            <p className="mt-4 text-base leading-relaxed text-parchment-muted">
              Plots verified Pleiades Gazetteer coordinates and cleared{" "}
              <span className="font-mono text-xs text-parchment">Itiner-e (CC BY 4.0)</span>{" "}
              Roman roads while representing historically undocumented route choices (such
              as Saul’s Galilee vs. Jordan Rift march to Damascus) strictly as converging
              dashed hypothesis vectors.
            </p>
          </div>

          <Link
            href="/timeline/"
            className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase hover:border-gold"
          >
            Switch to Chronological Timeline
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10">
          <MediterraneanAtlasClient
            places={places}
            romanRoads={gis.clearedRomanRoadsItinere}
            hypothesisCorridors={gis.hypothesisCorridors}
            attribution={gis.attribution}
          />
        </div>
      </div>
    </div>
  );
}
