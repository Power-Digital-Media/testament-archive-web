import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Landmark } from "lucide-react";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildCollectionHubGraph, buildInstitutionalMetadata } from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Unreal Engine 5.8 Virtual Museum — Curated Historical Exhibitions",
  description:
    "Explore The Testament Archive's first-person 3D virtual museum exhibitions—synchronized directly with our central archaeological and manuscript knowledge base.",
  canonicalPath: "/museum/",
  ogType: "website",
  keywords: [
    "3D biblical archaeology museum",
    "Unreal Engine virtual museum",
    "Papyrus 46 3D exhibit",
    "Caiaphas ossuary 3D inspection",
    "Pilate stone 3D exhibit",
  ],
});

export default function MuseumIndexPage() {
  const exhibitions = ArchiveRepository.listMuseumExhibitions();
  const jsonLd = buildCollectionHubGraph({
    title: "The Testament Archive Virtual Museum",
    description:
      "First-person 3D archaeological and manuscript exhibitions synchronized with The Testament Archive Knowledge Base.",
    path: "/museum/",
    items: exhibitions.map((exh) => ({
      name: `${exh.title}: ${exh.subtitle}`,
      path: `/museum/${exh.slug}/`,
    })),
  });

  return (
    <div className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl border-b border-bronze/25 pb-10">
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            <Landmark className="h-4 w-4 text-gold" />
            Department J · Immersive Curatorial Architecture
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            The Testament Archive Virtual Museum
          </h1>
          <p className="mt-4 text-base leading-relaxed text-parchment-muted">
            Built in Unreal Engine 5.8 and synchronized via{" "}
            <span className="font-mono text-xs text-parchment">museum_manifest_v1.json</span>{" "}
            with our central Knowledge Base. Every gallery plaque, raking-light table, and
            artifact vitrine consumes the exact same verified record as{" "}
            <span className="font-mono text-xs text-gold">testamentarchive.org</span>—with
            zero duplicate data entry and zero video-game HUD clutter.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {exhibitions.map((exh) => {
            const totalExhibits = exh.galleries.reduce(
              (acc, g) => acc + g.exhibits.length,
              0
            );
            return (
              <article
                key={exh.id}
                className="border border-bronze/35 bg-bathymetry p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bronze/20 pb-4">
                  <span className="font-mono text-xs tracking-wider text-gold uppercase">
                    {exh.id} · {exh.historicalScope}
                  </span>
                  <span className="font-mono text-xs text-slate-archival">
                    {exh.galleries.length} Galleries · {totalExhibits} Interactive Vitrines
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
                  {exh.title}
                </h2>
                <p className="mt-1 font-serif text-xl italic text-bronze">
                  {exh.subtitle}
                </p>

                <p className="mt-4 max-w-4xl text-sm leading-relaxed text-parchment-muted sm:text-base">
                  {exh.curatorialThesis}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {exh.galleries.map((gal) => (
                    <div
                      key={gal.id}
                      className="border border-bronze/20 bg-obsidian p-4"
                    >
                      <div className="font-mono text-[10px] text-bronze uppercase">
                        Gallery 0{gal.galleryNumber} · {gal.exhibits.length} Vitrines
                      </div>
                      <div className="mt-1 font-serif text-lg font-semibold text-parchment">
                        {gal.title.replace(/^Gallery [IVX]+ — /, "")}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-parchment-muted">
                        {gal.curatorialTheme}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href={`/museum/${exh.slug}/?exhibit=EXP-GAL03-CASE-01`}
                    className="inline-flex items-center gap-2 border border-gold bg-bronze/20 px-6 py-3.5 font-mono text-xs tracking-wider text-gold uppercase hover:bg-bronze/30"
                  >
                    Enter Interactive Exhibition (Papyrus 46 Vitrine)
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/museum/${exh.slug}/?exhibit=EXP-GAL02-CASE-01`}
                    className="inline-flex items-center gap-2 border border-bronze/35 bg-obsidian px-6 py-3.5 font-mono text-xs tracking-wider text-parchment uppercase hover:border-gold hover:text-gold"
                  >
                    Inspect Caiaphas Ossuary Pedestal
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
