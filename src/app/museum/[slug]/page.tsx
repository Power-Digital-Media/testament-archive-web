import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UnrealMuseumExhibitViewer } from "@/components/design-system/UnrealMuseumExhibitViewer";
import { WalkableWorldExplorer } from "@/components/design-system/WalkableWorldExplorer";
import rawWorldsManifest from "@/generated/walkableWorldsManifest.json";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  buildCollectionHubGraph,
  buildInstitutionalMetadata,
  buildWalkableWorldsNodes,
} from "@/lib/seoSchema";

export function generateStaticParams() {
  return ArchiveRepository.listMuseumExhibitions().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exh = ArchiveRepository.getMuseumExhibitionBySlug(slug);
  if (!exh) return { title: "Exhibition Not Found" };
  const asOfDate = ArchiveRepository.getAsOfDate();
  return buildInstitutionalMetadata({
    title: `${exh.title} — Unreal Engine 5.8 Virtual Museum`,
    fullScholarlyTitle: `${exh.title}: ${exh.subtitle} (${exh.id})`,
    description: exh.curatorialThesis,
    canonicalPath: `/museum/${exh.slug}/`,
    ogType: "website",
    recordId: exh.id,
    publishedDate: asOfDate,
    modifiedDate: asOfDate,
    keywords: [exh.title, "virtual biblical museum", "3D archaeological inspection", exh.id],
  });
}

export default async function MuseumExhibitionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exhibition = ArchiveRepository.getMuseumExhibitionBySlug(slug);
  if (!exhibition) notFound();

  const artifactsById = Object.fromEntries(
    ArchiveRepository.listArtifacts().map((a) => [a.id, a])
  );
  const worldCount = rawWorldsManifest.worlds.length;
  const pagePath = `/museum/${exhibition.slug}/`;
  const jsonLd = buildCollectionHubGraph({
    title: exh_title(exhibition.title),
    description: exhibition.curatorialThesis,
    path: pagePath,
    items: [
      ...exhibition.galleries.flatMap((g) =>
        g.exhibits.map((ex) => ({
          name: ex.plaqueHeadline,
          path: ex.webResearchRelativePath,
        }))
      ),
      ...rawWorldsManifest.worlds.map((w) => ({
        name: `World ${String(w.number).padStart(2, "0")}: ${w.title} (${w.eraAndPlace})`,
        path: `${pagePath}#world-${w.id}`,
      })),
    ],
    extraNodes: buildWalkableWorldsNodes(rawWorldsManifest.worlds, pagePath),
  });

  function exh_title(t: string) {
    return t;
  }

  return (
    <div className="py-10 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="border-b border-bronze/25 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-wider text-bronze uppercase">
            <span>
              <Link href="/museum/" className="hover:text-gold">
                Virtual Museum
              </Link>{" "}
              / {exhibition.id}
            </span>
            <a
              href="/api-static/museum_manifest_v1.json"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              Inspect Live Unreal 5.8 JSON Contract (museum_manifest_v1.json) →
            </a>
          </div>

          <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            {exhibition.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-parchment-muted">
            {exhibition.curatorialThesis}
          </p>
          <div className="mt-5 border-l-2 border-gold bg-bathymetry px-4 py-3 font-mono text-xs leading-relaxed text-parchment-muted">
            <strong className="text-gold uppercase">Live Interactive 3D Exhibition:</strong>{" "}
            {worldCount} Full-Scale Walkable First-Person 3D Historical Worlds (<strong className="text-parchment">WASD / Arrow Keys / Touch</strong>) &amp;{" "}
            20 AgX Raking-Light Specimen Vitrines are{" "}
            <strong className="text-tier-verified">LIVE IN YOUR BROWSER BELOW</strong>.
          </div>
        </div>

        {/* MODE I: 9 FULL-SCALE WALKABLE FIRST-PERSON 3D HISTORICAL WORLDS */}
        <div className="mt-8">
          <WalkableWorldExplorer initialWorldId="herodian-temple-soreg-precinct" />
        </div>

        {/* MODE II: INDIVIDUAL AGX RAKING-LIGHT SPECIMEN VITRINES */}
        <div className="mt-12">
          <div className="mb-5 border-b border-bronze/25 pb-3">
            <div className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase">
              Mode II · Close-Up Raking-Light Specimen Vitrines
            </div>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
              Individual Artifact &amp; Manuscript Case Inspection
            </h2>
          </div>
          <Suspense
            fallback={
              <div className="border border-bronze/30 bg-bathymetry p-12 text-center font-mono text-xs text-gold uppercase">
                Initializing Museum Vitrine Inspector…
              </div>
            }
          >
            <UnrealMuseumExhibitViewer
              exhibition={exhibition}
              artifactsById={artifactsById}
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
