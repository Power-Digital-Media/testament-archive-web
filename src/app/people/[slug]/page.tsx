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
  buildInstitutionalMetadata,
  buildPersonFaqAndGraph,
  extractDossierKeywords,
  extractDossierLeadAbstract,
} from "@/lib/seoSchema";
import { resolvePersonVisual } from "@/lib/visualCurator";

export function generateStaticParams() {
  return ArchiveRepository.listPeople().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const person = ArchiveRepository.getPersonBySlug(slug);
  if (!person) return { title: "Person Not Found" };
  const asOfDate = ArchiveRepository.getAsOfDate();
  return buildInstitutionalMetadata({
    title: `${person.canonicalName} — Historical & Biblical Dossier`,
    fullScholarlyTitle: `${person.canonicalName} (${person.lifespanDisplay}) — Prosopographical & Epigraphic Study`,
    description: person.historicalBiography,
    fallbackDescriptions: [extractDossierLeadAbstract(person.studyDossier)],
    canonicalPath: `/people/${person.slug}/`,
    ogType: "article",
    recordId: person.id,
    section: "Historical & Biblical Prosopography",
    publishedDate: asOfDate,
    modifiedDate: asOfDate,
    keywords: [
      person.canonicalName,
      ...person.alternativeNames,
      ...person.rolesAndTitles,
      ...extractDossierKeywords(person.studyDossier),
    ],
  });
}

export default async function PersonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const person = ArchiveRepository.getPersonBySlug(slug);
  if (!person) notFound();

  const period = ArchiveRepository.getPeriodById(person.periodId);
  const linkedArtifacts = person.artifactIds
    .map((id) => ArchiveRepository.getArtifactById(id))
    .filter((a) => a !== null);
  const linkedEvents = person.eventIds
    .map((id) => ArchiveRepository.getEventById(id))
    .filter((e) => e !== null);
  const linkedClaims = person.claimIds
    .map((id) => ArchiveRepository.getClaimById(id))
    .filter((c) => c !== null);

  const asOfDate = ArchiveRepository.getAsOfDate();
  const heroPlate = resolvePersonVisual(person);
  const { faqs, jsonLd } = buildPersonFaqAndGraph(person, asOfDate, {
    plateImageUrl: heroPlate?.imageUrl,
    relatedLinks: [
      ...linkedArtifacts
        .filter((a): a is NonNullable<typeof a> => a !== null)
        .map((a) => ({
          name: `${a.title} (${a.accession})`,
          path: `/artifacts/${a.slug}/`,
          schemaType: "ArchiveComponent",
        })),
      ...linkedEvents
        .filter((e): e is NonNullable<typeof e> => e !== null)
        .map((e) => ({
          name: `${e.title} (${e.dateDisplay})`,
          path: `/events/${e.slug}/`,
          schemaType: "ScholarlyArticle",
        })),
      ...linkedClaims
        .filter((c): c is NonNullable<typeof c> => c !== null)
        .slice(0, 6)
        .map((c) => ({
          name: c.subject,
          path: `/research/${c.slug}/`,
          schemaType: "Claim",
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
            <Link href="/people/" className="hover:text-gold">
              Historical &amp; Biblical Figures
            </Link>{" "}
            / <span className="text-parchment">{person.id}</span>
          </nav>

          <CitationExportDrawer
            recordId={person.id}
            title={person.canonicalName}
            subtitleOrAccession={person.lifespanDisplay}
            urlPath={`/people/${person.slug}/`}
          />
        </div>

        <header className="mt-8 grid items-center gap-8 border-b border-bronze/25 pb-10 lg:grid-cols-12">
          <div className={heroPlate ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="flex flex-wrap items-center gap-2.5">
              <EpistemicCategoryBadge category={person.epistemicCategory} />
              <TierBadge tier={person.confidenceLevel} />
              <span className="font-mono text-xs text-bronze">
                {person.lifespanDisplay}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              {person.canonicalName}
            </h1>

            {person.alternativeNames.length > 0 && (
              <p className="mt-2 font-mono text-xs text-gold">
                Attested Name Forms: {person.alternativeNames.join(" · ")}
              </p>
            )}

            <p className="mt-4 text-base leading-relaxed text-parchment-muted sm:text-lg">
              {person.historicalBiography}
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
            {person.biblicalPortraitSummary && (
              <section className="border border-bronze/25 bg-bathymetry p-6 sm:p-8">
                <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                  Biblical Attestation
                </div>
                <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
                  {person.biblicalPortraitSummary}
                </p>
              </section>
            )}

            <section className="border border-bronze/25 bg-bathymetry p-6 sm:p-8">
              <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                Extrabiblical &amp; Archaeological Attestation
              </div>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
                {person.extrabiblicalAttestation}
              </p>

              <div className="mt-5 border-l-2 border-gold bg-obsidian p-4 text-xs leading-relaxed text-parchment-muted">
                <strong className="text-parchment">
                  Iconographic &amp; Likeness Guardrail:
                </strong>{" "}
                {person.physicalLikenessDisclaimer}
              </div>
            </section>

            {linkedEvents.length > 0 && (
              <section className="border border-bronze/25 bg-bathymetry p-6 sm:p-8">
                <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                  Chronological Events ({linkedEvents.length})
                </div>
                <div className="mt-4 space-y-3">
                  {linkedEvents.map(
                    (ev) =>
                      ev && (
                        <Link
                          key={ev.id}
                          href={`/events/${ev.slug}/`}
                          className="block border border-bronze/20 bg-obsidian p-4 hover:border-gold"
                        >
                          <div className="font-mono text-[11px] text-gold">
                            {ev.dateDisplay}
                          </div>
                          <div className="mt-1 font-serif text-xl font-semibold text-parchment">
                            {ev.title}
                          </div>
                        </Link>
                      )
                  )}
                </div>
              </section>
            )}

            {linkedClaims.length > 0 && (
              <section className="border border-bronze/25 bg-bathymetry p-6 sm:p-8">
                <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                  Associated Research Investigations ({linkedClaims.length})
                </div>
                <div className="mt-4 space-y-3">
                  {linkedClaims.map(
                    (clm) =>
                      clm && (
                        <Link
                          key={clm.id}
                          href={`/research/${clm.slug}/`}
                          className="block border border-bronze/20 bg-obsidian p-4 hover:border-gold"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] text-bronze">
                              {clm.id}
                            </span>
                            <TierBadge tier={clm.confidenceLevel} />
                          </div>
                          <div className="mt-1 font-serif text-lg font-semibold text-parchment">
                            {clm.subject}
                          </div>
                        </Link>
                      )
                  )}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            {person.explicitUnknowns.length > 0 && (
              <div className="border border-bronze/40 bg-bathymetry p-6">
                <div className="font-mono text-[10px] tracking-[0.2em] text-slate-archival uppercase">
                  Tier V Evidentiary Boundary
                </div>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-parchment">
                  Explicitly Stamped [UNKNOWN]
                </h2>
                <ul className="mt-4 space-y-2.5 font-mono text-xs text-slate-archival">
                  {person.explicitUnknowns.map((u) => (
                    <li key={u} className="border-l-2 border-slate-archival/40 pl-3">
                      [UNKNOWN] {u}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border border-bronze/30 bg-bathymetry p-6">
              <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                Geographical Footprint
              </div>
              <ul className="mt-4 space-y-3 text-xs">
                {person.placeLinks.map((pl) => {
                  const place = ArchiveRepository.getPlaceById(pl.placeId);
                  return (
                    place && (
                      <li key={`${pl.placeId}-${pl.role}`}>
                        <Link
                          href={`/places/${place.slug}/`}
                          className="font-serif text-lg font-semibold text-parchment hover:text-gold"
                        >
                          {place.ancientName}
                        </Link>
                        <div className="font-mono text-[11px] text-gold">{pl.role}</div>
                        <div className="text-parchment-muted">{pl.note}</div>
                      </li>
                    )
                  );
                })}
              </ul>
              {period && (
                <div className="mt-5 border-t border-bronze/15 pt-4 font-mono text-[11px] text-slate-archival">
                  Era: {period.title} ({period.dateDisplay})
                </div>
              )}
            </div>

            {linkedArtifacts.length > 0 && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                  Connected Material Witnesses ({linkedArtifacts.length})
                </div>
                <ul className="mt-4 space-y-3">
                  {linkedArtifacts.map(
                    (art) =>
                      art && (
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
                      )
                  )}
                </ul>
              </div>
            )}
          </aside>
        </div>

        <ScholarlyStudyMonograph
          recordId={person.id}
          dossier={person.studyDossier}
        />

        <CuratorialFaqLedger
          recordId={person.id}
          lastVerifiedDate={asOfDate}
          faqs={faqs}
        />
      </div>
    </div>
  );
}
