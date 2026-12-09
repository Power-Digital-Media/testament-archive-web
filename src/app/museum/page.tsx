import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Landmark } from "lucide-react";
import { WalkableWorldExplorer } from "@/components/design-system/WalkableWorldExplorer";
import rawWorldsManifest from "@/generated/walkableWorldsManifest.json";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  buildCollectionHubGraph,
  buildInstitutionalMetadata,
  buildWalkableWorldsNodes,
} from "@/lib/seoSchema";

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
  const worldCount = rawWorldsManifest.worlds.length;
  const jsonLd = buildCollectionHubGraph({
    title: "The Testament Archive Virtual Museum",
    description:
      `First-person 3D archaeological and manuscript exhibitions featuring ${worldCount} walkable first-century 3D environments and 20 AgX raking-light specimen vitrines synchronized with The Testament Archive Knowledge Base.`,
    path: "/museum/",
    items: [
      ...exhibitions.map((exh) => ({
        name: `${exh.title}: ${exh.subtitle}`,
        path: `/museum/${exh.slug}/`,
      })),
      ...rawWorldsManifest.worlds.map((w) => ({
        name: `World ${String(w.number).padStart(2, "0")}: ${w.title} (${w.eraAndPlace})`,
        path: `/museum/#world-${w.id}`,
      })),
    ],
    extraNodes: buildWalkableWorldsNodes(rawWorldsManifest.worlds, "/museum/"),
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
            Step directly inside our{" "}
            <strong className="text-parchment">
              {worldCount} Full-Scale Walkable First-Person 3D Historical Worlds
            </strong>{" "}
            right in your browser using <strong className="text-parchment">W, A, S, D</strong>,{" "}
            <strong className="text-parchment">Arrow Keys</strong>, mouse-look, or mobile touch
            thumbsticks—or inspect all 20 individual specimen cases below under interactive{" "}
            <strong className="text-parchment">AgX 3D Raking Light</strong>.
          </p>
        </div>

        {/* LIVE FIRST-PERSON WALKABLE 3D HISTORICAL WORLDS */}
        <div className="mt-8">
          <WalkableWorldExplorer initialWorldId="paphos-proconsular-hall" />
        </div>

        {/* TWO-MODE CURATORIAL ACCESS LEDGER */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="border border-tier-verified/40 bg-tier-verified/10 p-5">
            <div className="font-mono text-[11px] tracking-wider text-tier-verified uppercase">
              Mode I · Live First-Person Walkable 3D Rooms ({worldCount} Full-Scale Worlds Above)
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-parchment">
              Click or tap into any of the {worldCount} reconstructed first-century environments above to
              walk freely at human eye level, climb ancient temple and tribunal steps, zoom onto
              carved Greek, Latin, and Hebrew inscriptions, and inspect primary dossiers.
            </p>
          </div>
          <div className="border border-gold/45 bg-bronze/10 p-5">
            <div className="font-mono text-[11px] tracking-wider text-gold uppercase">
              Mode II · Interactive AgX 3D Raking-Light Specimen Vitrines
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-parchment-muted">
              Examine isolated archaeological specimens and manuscript witnesses below with
              adjustable grazing raking light, 3D orbit controls, high-magnification plate
              loupes, and synchronized{" "}
              <span className="font-mono text-xs text-parchment">museum_manifest_v1.json</span>{" "}
              curatorial records.
            </p>
          </div>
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
