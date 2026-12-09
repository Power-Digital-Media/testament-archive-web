import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { CitationExportDrawer } from "@/components/design-system/CitationExportDrawer";
import { CuratorialFaqLedger } from "@/components/design-system/CuratorialFaqLedger";
import { TierBadge } from "@/components/design-system/EpistemicBadges";
import { MuseumPlateStage } from "@/components/design-system/MuseumPlateStage";
import { PleiadesMiniAtlas } from "@/components/design-system/PleiadesMiniAtlas";
import { ScholarlyStudyMonograph } from "@/components/design-system/ScholarlyStudyMonograph";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  buildInstitutionalMetadata,
  buildPlaceFaqAndGraph,
  extractDossierKeywords,
  extractDossierLeadAbstract,
} from "@/lib/seoSchema";
import { resolvePlaceVisual } from "@/lib/visualCurator";

export function generateStaticParams() {
  return ArchiveRepository.listPlaces().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = ArchiveRepository.getPlaceBySlug(slug);
  if (!place) return { title: "Location Not Found" };
  const asOfDate = ArchiveRepository.getAsOfDate();
  return buildInstitutionalMetadata({
    title: `${place.ancientName} (${place.modernName}) — Archaeology`,
    fullScholarlyTitle: `${place.ancientName} (${place.modernName}) — First-Century Archaeological & Civic Study`,
    description: place.archaeologicalSummary,
    fallbackDescriptions: [
      extractDossierLeadAbstract(place.studyDossier),
      place.historicalNotes,
    ],
    canonicalPath: `/places/${place.slug}/`,
    recordId: place.id,
    section: "Pleiades Ancient Geography & Excavation Gazetteer",
    publishedDate: asOfDate,
    modifiedDate: asOfDate,
    keywords: [
      place.ancientName,
      place.modernName,
      place.province1stC,
      place.modernCountry,
      ...extractDossierKeywords(place.studyDossier),
    ],
  });
}

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const place = ArchiveRepository.getPlaceBySlug(slug);
  if (!place) notFound();

  const artifacts = ArchiveRepository.getArtifactsForPlace(place.id);
  const events = ArchiveRepository.getEventsForPlace(place.id);
  const people = ArchiveRepository.getPeopleForPlace(place.id);
  const asOfDate = ArchiveRepository.getAsOfDate();
  const heroPlate = resolvePlaceVisual(place);
  const { faqs, jsonLd } = buildPlaceFaqAndGraph(place, asOfDate, {
    plateImageUrl: heroPlate?.imageUrl,
    relatedLinks: [
      ...artifacts.map((a) => ({
        name: `${a.title} (${a.accession})`,
        path: `/artifacts/${a.slug}/`,
        schemaType: "ArchiveComponent",
      })),
      ...events.map((e) => ({
        name: `${e.title} (${e.dateDisplay})`,
        path: `/events/${e.slug}/`,
        schemaType: "ScholarlyArticle",
      })),
    ],
  });

  return (
    <div className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-bronze/20 pb-4 lg:flex-row lg:items-center">
          <nav className="font-mono text-[11px] tracking-wider text-slate-archival uppercase">
            <Link href="/places/" className="hover:text-gold">
              Archaeological Locations
            </Link>{" "}
            / <span className="text-parchment">{place.id}</span>
          </nav>

          <CitationExportDrawer
            recordId={place.id}
            title={`${place.ancientName} (${place.modernName})`}
            subtitleOrAccession={`Pleiades ${place.pleiadesId ?? "Verified"}`}
            urlPath={`/places/${place.slug}/`}
          />
        </div>

        <header className="mt-8 grid items-center gap-8 border-b border-bronze/25 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs tracking-wider text-bronze uppercase">
                {place.placeType.replace(/_/g, " ")} · {place.province1stC}
              </span>
              <TierBadge tier={place.coordinateConfidence} />
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              {place.ancientName}
            </h1>
            <p className="mt-2 font-mono text-xs text-slate-archival">
              Modern Location: {place.modernName}, {place.modernCountry} ·{" "}
              {place.latitude.toFixed(4)}°N, {place.longitude.toFixed(4)}°E
            </p>

            <p className="mt-5 text-base leading-relaxed text-parchment-muted sm:text-lg">
              {place.archaeologicalSummary}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {heroPlate ? (
              <MuseumPlateStage
                plate={heroPlate}
                href={heroPlate.artifactSlug ? `/artifacts/${heroPlate.artifactSlug}/` : undefined}
                aspectClass="aspect-[16/10]"
                showCaptionBar
              />
            ) : (
              <PleiadesMiniAtlas
                latitude={place.latitude}
                longitude={place.longitude}
                siteLabel={place.ancientName}
                pleiadesId={place.pleiadesId}
                className="aspect-[16/10]"
              />
            )}
          </div>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section className="border border-bronze/25 bg-bathymetry p-6 sm:p-8">
              <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                Chronological &amp; Provincial Stratigraphy
              </div>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
                {place.chronologicalChanges}
              </p>
            </section>

            <section className="border border-bronze/25 bg-bathymetry p-6 sm:p-8">
              <div className="font-mono text-xs tracking-[0.2em] text-gold uppercase">
                Route &amp; Boundary Uncertainties
              </div>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
                {place.routeUncertainty}
              </p>
              <p className="mt-4 border-t border-bronze/15 pt-4 text-sm leading-relaxed text-parchment-muted">
                {place.historicalNotes}
              </p>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            {heroPlate && (
              <PleiadesMiniAtlas
                latitude={place.latitude}
                longitude={place.longitude}
                siteLabel={place.ancientName}
                pleiadesId={place.pleiadesId}
                className="aspect-[16/10]"
              />
            )}

            {place.pleiadesUri && (
              <a
                href={place.pleiadesUri}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-gold bg-bronze/20 px-4 py-3 font-mono text-xs text-gold uppercase hover:bg-bronze/30"
              >
                <span>Pleiades Gazetteer #{place.pleiadesId}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {artifacts.length > 0 && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                  Excavated &amp; Associated Objects ({artifacts.length})
                </div>
                <ul className="mt-4 space-y-3">
                  {artifacts.map((art) => (
                    <li key={art.id}>
                      <Link
                        href={`/artifacts/${art.slug}/`}
                        className="group flex items-center gap-3.5 border border-bronze/20 bg-obsidian p-3 transition-colors hover:border-gold"
                      >
                        {art.imageUrl && (
                          <div className="museum-spotlight-stage h-16 w-20 shrink-0 overflow-hidden border border-bronze/25">
                            <img
                              src={art.imageUrl}
                              alt={art.title}
                              width={art.imageWidth ?? 800}
                              height={art.imageHeight ?? 600}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-mono text-[10px] text-gold">
                            {art.accession}
                          </div>
                          <div className="mt-0.5 line-clamp-2 font-serif text-base leading-snug font-semibold text-parchment group-hover:text-gold">
                            {art.title}
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {people.length > 0 && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                  Historical Figures ({people.length})
                </div>
                <ul className="mt-3 space-y-2">
                  {people.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/people/${p.slug}/`}
                        className="font-serif text-lg text-parchment hover:text-gold"
                      >
                        → {p.canonicalName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {events.length > 0 && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                  Dated Events ({events.length})
                </div>
                <ul className="mt-3 space-y-2.5">
                  {events.map((ev) => (
                    <li key={ev.id}>
                      <Link
                        href={`/events/${ev.slug}/`}
                        className="block text-sm text-parchment hover:text-gold"
                      >
                        <span className="font-mono text-[10px] text-gold">
                          {ev.dateDisplay}:
                        </span>{" "}
                        {ev.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        <ScholarlyStudyMonograph
          recordId={place.id}
          dossier={place.studyDossier}
        />

        <CuratorialFaqLedger
          recordId={place.id}
          lastVerifiedDate={asOfDate}
          faqs={faqs}
        />
      </div>
    </div>
  );
}
