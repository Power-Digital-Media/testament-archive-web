import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CitationExportDrawer } from "@/components/design-system/CitationExportDrawer";
import { CuratorialFaqLedger } from "@/components/design-system/CuratorialFaqLedger";
import {
  EpistemicCategoryBadge,
  TierBadge,
} from "@/components/design-system/EpistemicBadges";
import { MuseumPlateStage } from "@/components/design-system/MuseumPlateStage";
import { ScholarlyStudyMonograph } from "@/components/design-system/ScholarlyStudyMonograph";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  buildEventFaqAndGraph,
  buildInstitutionalMetadata,
  extractDossierKeywords,
  extractDossierLeadAbstract,
} from "@/lib/seoSchema";
import { resolveEventVisual } from "@/lib/visualCurator";

export function generateStaticParams() {
  return ArchiveRepository.listEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ev = ArchiveRepository.getEventBySlug(slug);
  if (!ev) return { title: "Event Not Found" };
  const asOfDate = ArchiveRepository.getAsOfDate();
  return buildInstitutionalMetadata({
    title: `${ev.title} (${ev.dateDisplay})`,
    fullScholarlyTitle: `${ev.title} (${ev.dateDisplay})`,
    description: ev.eventSummary,
    fallbackDescriptions: [
      extractDossierLeadAbstract(ev.studyDossier),
      ev.historicalContext,
    ],
    canonicalPath: `/events/${ev.slug}/`,
    recordId: ev.id,
    section: "Chronological Anchors & Synchronisms",
    publishedDate: asOfDate,
    modifiedDate: asOfDate,
    keywords: [
      ev.title,
      ev.dateDisplay,
      ev.id,
      ...extractDossierKeywords(ev.studyDossier),
    ],
  });
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ev = ArchiveRepository.getEventBySlug(slug);
  if (!ev) notFound();

  const period = ArchiveRepository.getPeriodById(ev.periodId);
  const artifacts = ev.artifactIds
    .map((id) => ArchiveRepository.getArtifactById(id))
    .filter((a) => a !== null);

  const asOfDate = ArchiveRepository.getAsOfDate();
  const heroPlate = resolveEventVisual(ev);
  const eventParticipants = ev.participants
    .map((pt) => ArchiveRepository.getPersonById(pt.personId))
    .filter((p): p is NonNullable<typeof p> => p !== null)
    .map((p) => ({ name: p.canonicalName, path: `/people/${p.slug}/`, schemaType: "Person" }));
  const eventPlaces = ev.places
    .map((pl) => ArchiveRepository.getPlaceById(pl.placeId))
    .filter((p): p is NonNullable<typeof p> => p !== null)
    .map((p) => ({
      name: `${p.ancientName} (${p.modernName})`,
      path: `/places/${p.slug}/`,
      schemaType: "Place",
    }));
  const { faqs, jsonLd } = buildEventFaqAndGraph(ev, asOfDate, {
    plateImageUrl: heroPlate?.imageUrl,
    participants: eventParticipants,
    places: eventPlaces,
    artifacts: artifacts
      .filter((a): a is NonNullable<typeof a> => a !== null)
      .map((a) => ({
        name: `${a.title} (${a.accession})`,
        path: `/artifacts/${a.slug}/`,
        schemaType: "ArchiveComponent",
      })),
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
            <Link href="/timeline/" className="hover:text-gold">
              Chronological Timeline
            </Link>{" "}
            / <span className="text-parchment">{ev.id}</span>
          </nav>

          <CitationExportDrawer
            recordId={ev.id}
            title={ev.title}
            subtitleOrAccession={ev.dateDisplay}
            urlPath={`/events/${ev.slug}/`}
          />
        </div>

        <header className="mt-8 grid items-center gap-8 border-b border-bronze/25 pb-10 lg:grid-cols-12">
          <div className={heroPlate ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-gold uppercase">
                {ev.dateDisplay}
              </span>
              <span className="border border-bronze/30 bg-bathymetry px-2.5 py-0.5 font-mono text-[10px] text-slate-archival uppercase">
                {ev.datePrecision.replace(/_/g, " ")}
              </span>
              <EpistemicCategoryBadge category={ev.epistemicCategory} />
              <TierBadge tier={ev.confidenceLevel} />
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              {ev.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-parchment-muted sm:text-lg">
              {ev.eventSummary}
            </p>
          </div>

          {heroPlate && (
            <div className="lg:col-span-5">
              <MuseumPlateStage
                plate={heroPlate}
                href={heroPlate.artifactSlug ? `/artifacts/${heroPlate.artifactSlug}/` : undefined}
                aspectClass="aspect-[16/10]"
                showCaptionBar
              />
            </div>
          )}
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section className="border border-bronze/25 bg-bathymetry p-6 sm:p-8">
              <div className="font-mono text-xs tracking-[0.2em] text-tier-verified uppercase">
                Chronological Anchor Basis
              </div>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
                {ev.chronologicalAnchorBasis}
              </p>
            </section>

            <section className="border border-bronze/25 bg-bathymetry p-6 sm:p-8">
              <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                Historical Context &amp; Open Uncertainties
              </div>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
                {ev.historicalContext}
              </p>
              <div className="mt-4 border-l-2 border-gold bg-obsidian p-4 text-xs leading-relaxed text-parchment-muted">
                <strong className="text-parchment">Documented Uncertainties:</strong>{" "}
                {ev.chronologicalUncertainties}
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            {period && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-[10px] tracking-wider text-bronze uppercase">
                  Historical Period
                </div>
                <div className="mt-1 font-serif text-xl font-semibold text-parchment">
                  {period.title}
                </div>
                <div className="font-mono text-xs text-gold">{period.dateDisplay}</div>
              </div>
            )}

            {ev.participants.length > 0 && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                  Participants
                </div>
                <ul className="mt-3 space-y-2.5 text-xs">
                  {ev.participants.map((pt) => {
                    const p = ArchiveRepository.getPersonById(pt.personId);
                    return (
                      p && (
                        <li key={p.id}>
                          <Link
                            href={`/people/${p.slug}/`}
                            className="font-serif text-lg font-semibold text-parchment hover:text-gold"
                          >
                            {p.canonicalName}
                          </Link>
                          <div className="text-parchment-muted">{pt.role}</div>
                        </li>
                      )
                    );
                  })}
                </ul>
              </div>
            )}

            {artifacts.length > 0 && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                  Material Chronology Anchors
                </div>
                <ul className="mt-3 space-y-3">
                  {artifacts.map(
                    (art) =>
                      art && (
                        <li key={art.id}>
                          <Link
                            href={`/artifacts/${art.slug}/`}
                            className="block border border-bronze/20 bg-obsidian p-3 hover:border-gold"
                          >
                            <div className="font-mono text-[10px] text-gold">
                              {art.accession}
                            </div>
                            <div className="mt-0.5 font-serif text-lg font-semibold text-parchment">
                              {art.title}
                            </div>
                          </Link>
                        </li>
                      )
                  )}
                </ul>
              </div>
            )}
          </aside>
        </div>

        <ScholarlyStudyMonograph
          recordId={ev.id}
          dossier={ev.studyDossier}
        />

        <CuratorialFaqLedger
          recordId={ev.id}
          lastVerifiedDate={asOfDate}
          faqs={faqs}
        />
      </div>
    </div>
  );
}
