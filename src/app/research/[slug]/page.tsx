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
  buildClaimFaqAndGraph,
  buildInstitutionalMetadata,
  extractDossierKeywords,
  extractDossierLeadAbstract,
} from "@/lib/seoSchema";
import { resolveClaimVisual } from "@/lib/visualCurator";

export function generateStaticParams() {
  return ArchiveRepository.listClaims().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const claim = ArchiveRepository.getClaimBySlug(slug);
  if (!claim) return { title: "Research Claim Not Found" };
  const asOfDate = ArchiveRepository.getAsOfDate();
  return buildInstitutionalMetadata({
    title: claim.subject,
    fullScholarlyTitle: claim.subject,
    description: claim.publicationSummary,
    fallbackDescriptions: [
      claim.claimStatement,
      extractDossierLeadAbstract(claim.studyDossier),
    ],
    canonicalPath: `/research/${claim.slug}/`,
    recordId: claim.id,
    section: "Biblical, Historical & Archaeological Research Claims",
    publishedDate: asOfDate,
    modifiedDate: asOfDate,
    keywords: [
      claim.subject,
      claim.id,
      claim.historicalPeriodOrDate,
      claim.epistemicCategory,
      ...extractDossierKeywords(claim.studyDossier),
    ],
  });
}

export default async function ResearchClaimDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const claim = ArchiveRepository.getClaimBySlug(slug);
  if (!claim) notFound();

  const linkedArtifacts = claim.artifactIds
    .map((id) => ArchiveRepository.getArtifactById(id))
    .filter((a) => a !== null);

  const asOfDate = ArchiveRepository.getAsOfDate();
  const citationTitles = claim.sourceCitations.map((sc) => {
    const s = ArchiveRepository.getSourceById(sc.sourceId);
    return s ? `${s.authorOrInstitution}, ${s.title} (${sc.locator})` : sc.sourceId;
  });
  const linkedSourceRefs = claim.sourceCitations
    .map((sc) => ArchiveRepository.getSourceById(sc.sourceId))
    .filter((s): s is NonNullable<typeof s> => s !== null)
    .map((s) => ({
      name: `${s.authorOrInstitution} — ${s.title} (${s.locator})`,
      path: `/sources/${s.slug}/`,
      schemaType: "CreativeWork",
    }));
  const heroPlate = resolveClaimVisual(claim);
  const { faqs, jsonLd } = buildClaimFaqAndGraph(claim, citationTitles, asOfDate, {
    plateImageUrl: heroPlate?.imageUrl,
    linkedArtifacts: linkedArtifacts
      .filter((a): a is NonNullable<typeof a> => a !== null)
      .map((a) => ({
        name: `${a.title} (${a.accession})`,
        path: `/artifacts/${a.slug}/`,
        schemaType: "ArchiveComponent",
      })),
    linkedSources: linkedSourceRefs,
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
            <Link href="/research/" className="hover:text-gold">
              Research Archive
            </Link>{" "}
            / Department {claim.department} /{" "}
            <span className="text-parchment">{claim.id}</span>
          </nav>

          <CitationExportDrawer
            recordId={claim.id}
            title={claim.subject}
            subtitleOrAccession={claim.historicalPeriodOrDate}
            urlPath={`/research/${claim.slug}/`}
          />
        </div>

        <header className="mt-8 grid items-center gap-8 border-b border-bronze/25 pb-10 lg:grid-cols-12">
          <div className={heroPlate ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="flex flex-wrap items-center gap-2.5">
              <EpistemicCategoryBadge category={claim.epistemicCategory} />
              <TierBadge tier={claim.confidenceLevel} />
              <span className="font-mono text-xs text-bronze">
                {claim.historicalPeriodOrDate}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl leading-tight font-semibold text-parchment sm:text-5xl">
              {claim.subject}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-parchment sm:text-lg">
              {claim.claimStatement}
            </p>

            <div className="mt-4 border-l-2 border-gold bg-bathymetry px-4 py-3 font-mono text-xs text-parchment-muted">
              <strong className="text-parchment">Evidentiary Scope:</strong>{" "}
              {claim.evidenceScope}
            </div>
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
                Convergent &amp; Supporting Evidence
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-parchment-muted">
                {claim.supportingEvidence.map((ev, idx) => (
                  <li key={idx} className="border-l-2 border-tier-verified/50 pl-4">
                    {ev}
                  </li>
                ))}
              </ul>
            </section>

            {claim.contradictoryEvidence.length > 0 && (
              <section className="border border-bronze/25 bg-bathymetry p-6 sm:p-8">
                <div className="font-mono text-xs tracking-[0.2em] text-gold uppercase">
                  Counter-Evidence &amp; Competing Considerations
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-parchment-muted">
                  {claim.contradictoryEvidence.map((ev, idx) => (
                    <li key={idx} className="border-l-2 border-gold/60 pl-4">
                      {ev}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="grid gap-6 sm:grid-cols-2">
              <div className="border border-bronze/25 bg-bathymetry p-6">
                <div className="font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
                  Scholarly Disagreements
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-parchment-muted">
                  {claim.scholarlyDisagreements}
                </p>
              </div>
              <div className="border border-bronze/25 bg-bathymetry p-6">
                <div className="font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
                  Historical Limitations
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-parchment-muted">
                  {claim.historicalLimitations}
                </p>
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-bronze/30 bg-bathymetry p-6">
              <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                Bound Source Citations ({claim.sourceCitations.length})
              </div>
              <ul className="mt-4 space-y-3.5 text-xs">
                {claim.sourceCitations.map((sc, i) => {
                  const src = ArchiveRepository.getSourceById(sc.sourceId);
                  return (
                    <li
                      key={`${sc.sourceId}-${i}`}
                      className="border-b border-bronze/15 pb-3 last:border-b-0 last:pb-0"
                    >
                      <div className="font-mono text-[10px] text-gold uppercase">
                        {sc.role.replace(/_/g, " ")} · {sc.locator}
                      </div>
                      {src ? (
                        <Link
                          href={`/sources/${src.slug}/`}
                          className="mt-1 block font-serif text-base font-semibold text-parchment hover:text-gold"
                        >
                          {src.authorOrInstitution} — {src.title}
                        </Link>
                      ) : (
                        <div className="mt-1 font-mono text-parchment">{sc.sourceId}</div>
                      )}
                      {sc.excerpt && (
                        <p className="mt-1 text-parchment-muted italic">
                          “{sc.excerpt}”
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {linkedArtifacts.length > 0 && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                  Material &amp; Manuscript Witnesses ({linkedArtifacts.length})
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
          recordId={claim.id}
          dossier={claim.studyDossier}
        />

        <CuratorialFaqLedger
          recordId={claim.id}
          lastVerifiedDate={asOfDate}
          faqs={faqs}
        />
      </div>
    </div>
  );
}
