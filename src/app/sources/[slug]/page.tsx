import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { CitationExportDrawer } from "@/components/design-system/CitationExportDrawer";
import { CuratorialFaqLedger } from "@/components/design-system/CuratorialFaqLedger";
import { EpistemicCategoryBadge } from "@/components/design-system/EpistemicBadges";
import { MuseumPlateStage } from "@/components/design-system/MuseumPlateStage";
import { ScholarlyStudyMonograph } from "@/components/design-system/ScholarlyStudyMonograph";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  buildInstitutionalMetadata,
  buildSourceGraphAndFaqs,
  extractDossierKeywords,
  extractDossierLeadAbstract,
} from "@/lib/seoSchema";
import { resolveSourceVisual } from "@/lib/visualCurator";

export function generateStaticParams() {
  return ArchiveRepository.listSources().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const src = ArchiveRepository.getSourceBySlug(slug);
  if (!src) return { title: "Source Not Found" };
  const conciseAuthor = src.authorOrInstitution.split(/[;,(&]/)[0].trim();
  const rawTitle =
    conciseAuthor.length <= 28
      ? `${src.title} — ${conciseAuthor}`
      : src.title;
  const asOfDate = ArchiveRepository.getAsOfDate();
  return buildInstitutionalMetadata({
    title: rawTitle,
    fullScholarlyTitle: `${src.title} (${src.locator}) — ${src.authorOrInstitution}`,
    description: src.historicalSignificance,
    fallbackDescriptions: [
      extractDossierLeadAbstract(src.studyDossier),
      src.provenance,
    ],
    canonicalPath: `/sources/${src.slug}/`,
    recordId: src.id,
    section: "Primary Ancient Texts & Critical Bibliography",
    publishedDate: asOfDate,
    modifiedDate: asOfDate,
    keywords: [
      src.authorOrInstitution,
      src.title,
      src.locator,
      src.originalLanguage,
      ...extractDossierKeywords(src.studyDossier),
    ],
  });
}

export default async function SourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const src = ArchiveRepository.getSourceBySlug(slug);
  if (!src) notFound();

  const claims = ArchiveRepository.getClaimsForSource(src.id);
  const artifacts = ArchiveRepository.getArtifactsForSource(src.id);
  const asOfDate = ArchiveRepository.getAsOfDate();
  const heroPlate = resolveSourceVisual(src);
  const { jsonLd, faqs } = buildSourceGraphAndFaqs(src, asOfDate, {
    plateImageUrl: heroPlate?.imageUrl,
    relatedLinks: [
      ...artifacts.map((a) => ({
        name: `${a.title} (${a.accession})`,
        path: `/artifacts/${a.slug}/`,
        schemaType: "ArchiveComponent",
      })),
      ...claims.slice(0, 8).map((c) => ({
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
            <Link href="/sources/" className="hover:text-gold">
              Source Registry
            </Link>{" "}
            / <span className="text-parchment">{src.id}</span>
          </nav>

          <CitationExportDrawer
            recordId={src.id}
            title={`${src.authorOrInstitution}, ${src.title}`}
            subtitleOrAccession={src.locator}
            urlPath={`/sources/${src.slug}/`}
          />
        </div>

        <header className="mt-8 grid items-center gap-8 border-b border-bronze/25 pb-10 lg:grid-cols-12">
          <div className={heroPlate ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="flex flex-wrap items-center gap-2.5">
              <EpistemicCategoryBadge category={src.epistemicCategory} />
              <span className="font-mono text-xs text-gold">
                {src.compositionDate} · {src.originalLanguage}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              {src.authorOrInstitution} — <em>{src.title}</em>
            </h1>
            <p className="mt-2 font-mono text-sm text-bronze">
              Locator: {src.locator} · Edition: {src.editionOrPublication}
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
            {(src.originalExcerpt || src.englishExcerpt) && (
              <section className="border border-bronze/30 bg-bathymetry p-6 sm:p-8">
                <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                  {src.id.startsWith("SRC-SCH-") || src.sourceKind === "MODERN_SCHOLARSHIP"
                    ? "Analytical & Historiographical Thesis Synthesis"
                    : "Verified Critical Excerpt & Translation"}
                </div>
                {src.originalExcerpt && (
                  <p className="mt-4 font-mono text-sm leading-relaxed text-gold whitespace-pre-line">
                    {src.originalExcerpt}
                  </p>
                )}
                {src.englishExcerpt &&
                  (src.id.startsWith("SRC-SCH-") ||
                  src.sourceKind === "MODERN_SCHOLARSHIP" ? (
                    <p className="mt-3 text-sm leading-relaxed text-parchment sm:text-base whitespace-pre-line">
                      {src.englishExcerpt}
                    </p>
                  ) : (
                    <p className="mt-3 font-serif text-xl leading-relaxed italic text-parchment whitespace-pre-line">
                      “{src.englishExcerpt}”
                    </p>
                  ))}
              </section>
            )}

            <section className="grid gap-6 sm:grid-cols-2">
              <div className="border border-bronze/25 border-t-2 border-t-tier-verified bg-bathymetry p-6">
                <div className="font-mono text-[10px] tracking-[0.18em] text-tier-verified uppercase">
                  Historical Significance
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-parchment-muted">
                  {src.historicalSignificance}
                </p>
              </div>
              <div className="border border-bronze/25 border-t-2 border-t-gold bg-bathymetry p-6">
                <div className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
                  Redactional &amp; Evidentiary Limits
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-parchment-muted">
                  {src.historicalLimitations}
                </p>
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            {src.accessibleUrl && (
              <a
                href={src.accessibleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-gold bg-bronze/20 px-4 py-3 font-mono text-xs text-gold uppercase hover:bg-bronze/30"
              >
                <span>Open Digital Edition / Corpus</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {claims.length > 0 && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                  Claims Grounded in This Source ({claims.length})
                </div>
                <ul className="mt-4 space-y-3">
                  {claims.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/research/${c.slug}/`}
                        className="block border border-bronze/20 bg-obsidian p-3 hover:border-gold"
                      >
                        <div className="font-mono text-[10px] text-gold">{c.id}</div>
                        <div className="mt-0.5 font-serif text-lg font-semibold text-parchment">
                          {c.subject}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {artifacts.length > 0 && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                  Cataloged Artifacts ({artifacts.length})
                </div>
                <ul className="mt-4 space-y-3">
                  {artifacts.map((a) => (
                    <li key={a.id}>
                      <Link
                        href={`/artifacts/${a.slug}/`}
                        className="block border border-bronze/20 bg-obsidian p-3 hover:border-gold"
                      >
                        <div className="font-mono text-[10px] text-gold">
                          {a.accession}
                        </div>
                        <div className="mt-0.5 font-serif text-lg font-semibold text-parchment">
                          {a.title}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        <ScholarlyStudyMonograph
          recordId={src.id}
          dossier={src.studyDossier}
        />

        <CuratorialFaqLedger
          recordId={src.id}
          lastVerifiedDate={asOfDate}
          faqs={faqs}
        />
      </div>
    </div>
  );
}
