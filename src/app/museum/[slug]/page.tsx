import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UnrealMuseumExhibitViewer } from "@/components/design-system/UnrealMuseumExhibitViewer";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildCollectionHubGraph, buildInstitutionalMetadata } from "@/lib/seoSchema";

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
  const jsonLd = buildCollectionHubGraph({
    title: exh_title(exhibition.title),
    description: exhibition.curatorialThesis,
    path: `/museum/${exhibition.slug}/`,
    items: exhibition.galleries.flatMap((g) =>
      g.exhibits.map((ex) => ({
        name: ex.plaqueHeadline,
        path: ex.webResearchRelativePath,
      }))
    ),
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
            <strong className="text-gold uppercase">Exhibition Build Status:</strong>{" "}
            Browser WebGL 3D Raking-Light Study Vitrines &amp; Archival Plates are{" "}
            <strong className="text-tier-verified">LIVE BELOW</strong> · Walkable First-Person{" "}
            <strong className="text-parchment">Unreal Engine 5.8 Gallery Halls</strong> are{" "}
            <strong className="text-gold">IN ACTIVE ARCHITECTURAL BUILD</strong>.
          </div>
        </div>

        <div className="mt-10">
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
