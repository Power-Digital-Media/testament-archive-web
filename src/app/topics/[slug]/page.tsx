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
import { PhilologicalExhibit } from "@/components/design-system/PhilologicalExhibit";
import { ScholarlyStudyMonograph } from "@/components/design-system/ScholarlyStudyMonograph";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  buildInstitutionalMetadata,
  buildTopicFaqAndGraph,
  extractDossierKeywords,
  extractDossierLeadAbstract,
} from "@/lib/seoSchema";
import { resolveTopicVisual } from "@/lib/visualCurator";

export function generateStaticParams() {
  return ArchiveRepository.listTopics().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = ArchiveRepository.getTopicBySlug(slug);
  if (!topic) return { title: "Topic Not Found" };
  const asOfDate = ArchiveRepository.getAsOfDate();
  return buildInstitutionalMetadata({
    title: topic.title,
    fullScholarlyTitle: topic.title,
    description: topic.thesisSummary,
    fallbackDescriptions: [
      extractDossierLeadAbstract(topic.studyDossier),
      topic.historicalContext,
    ],
    canonicalPath: `/topics/${topic.slug}/`,
    recordId: topic.id,
    section: "Exegetical, Lexical & Theological Studies",
    publishedDate: asOfDate,
    modifiedDate: asOfDate,
    keywords: [
      topic.title,
      topic.topicDomain.replace(/_/g, " "),
      topic.id,
      ...extractDossierKeywords(topic.studyDossier),
    ],
  });
}

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = ArchiveRepository.getTopicBySlug(slug);
  if (!topic) notFound();

  const passages = topic.passages
    .map((p) => ({
      passage: ArchiveRepository.getPassageById(p.passageId),
      role: p.role,
    }))
    .filter((x) => x.passage !== null);
  const claims = topic.claims
    .map((c) => ({
      claim: ArchiveRepository.getClaimById(c.claimId),
      role: c.role,
    }))
    .filter((x) => x.claim !== null);

  const widgetPassage = passages.find((p) => p.passage?.interactiveWidgetKey);
  const asOfDate = ArchiveRepository.getAsOfDate();
  const heroPlate = resolveTopicVisual(topic);
  const { faqs, jsonLd } = buildTopicFaqAndGraph(topic, asOfDate, {
    plateImageUrl: heroPlate?.imageUrl,
    passages: passages
      .map((p) => p.passage)
      .filter((p): p is NonNullable<typeof p> => p !== null)
      .map((p) => ({
        reference: p.reference,
        slug: p.slug,
        originalLanguage: p.originalLanguage,
        englishTranslation: p.englishTranslation,
      })),
    claims: claims
      .map((c) => c.claim)
      .filter((c): c is NonNullable<typeof c> => c !== null)
      .map((c) => ({
        name: c.subject,
        path: `/research/${c.slug}/`,
        schemaType: "Claim",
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
            <Link href="/topics/" className="hover:text-gold">
              Passages &amp; Topics
            </Link>{" "}
            / <span className="text-parchment">{topic.id}</span>
          </nav>

          <CitationExportDrawer
            recordId={topic.id}
            title={topic.title}
            subtitleOrAccession={topic.topicDomain}
            urlPath={`/topics/${topic.slug}/`}
          />
        </div>

        <header className="mt-8 grid items-center gap-8 border-b border-bronze/25 pb-10 lg:grid-cols-12">
          <div className={heroPlate ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="flex flex-wrap items-center gap-2.5">
              <EpistemicCategoryBadge category={topic.epistemicCategory} />
              <TierBadge tier={topic.confidenceLevel} />
              <span className="font-mono text-xs text-bronze uppercase">
                {topic.topicDomain.replace(/_/g, " ")}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              {topic.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-parchment-muted sm:text-lg">
              {topic.thesisSummary}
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
              <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                Scriptural &amp; Material Context
              </div>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-parchment">
                Original-Language Foundation &amp; Historical Setting
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
                {topic.scripturalFoundation}
              </p>
              <p className="mt-4 border-t border-bronze/15 pt-4 text-sm leading-relaxed text-parchment-muted sm:text-base">
                {topic.historicalContext}
              </p>
            </section>

            {widgetPassage?.passage?.interactiveWidgetKey && (
              <PhilologicalExhibit
                widgetKey={widgetPassage.passage.interactiveWidgetKey}
              />
            )}

            <section className="border border-bronze/25 bg-bathymetry p-6 sm:p-8">
              <div className="font-mono text-xs tracking-[0.2em] text-gold uppercase">
                Dispensational &amp; Scholarly Perspectives
              </div>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-parchment">
                Theological Synthesis &amp; Academic Debate
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
                {topic.dispensationalDistinctions}
              </p>
              <div className="mt-4 border-l-2 border-bronze/50 bg-obsidian p-4 text-xs leading-relaxed text-parchment-muted">
                <strong className="text-parchment">Scholarly &amp; Theological Dialogue:</strong>{" "}
                {topic.scholarlyDebates}
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-bronze/30 bg-bathymetry p-6">
              <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                Foundational Passages
              </div>
              <ul className="mt-4 space-y-3 text-xs">
                {passages.map(
                  ({ passage, role }) =>
                    passage && (
                      <li key={passage.id}>
                        <Link
                          href={`/topics/#${passage.slug}`}
                          className="font-serif text-lg font-semibold text-parchment hover:text-gold"
                        >
                          {passage.reference}
                        </Link>
                        <div className="text-parchment-muted">{role}</div>
                      </li>
                    )
                )}
              </ul>
            </div>

            <div className="border border-bronze/30 bg-bathymetry p-6">
              <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                Underlying Research Claims
              </div>
              <ul className="mt-4 space-y-3">
                {claims.map(
                  ({ claim }) =>
                    claim && (
                      <li key={claim.id}>
                        <Link
                          href={`/research/${claim.slug}/`}
                          className="block border border-bronze/20 bg-obsidian p-3 hover:border-gold"
                        >
                          <div className="font-mono text-[10px] text-gold">
                            {claim.id}
                          </div>
                          <div className="mt-0.5 font-serif text-lg font-semibold text-parchment">
                            {claim.subject}
                          </div>
                        </Link>
                      </li>
                    )
                )}
              </ul>
            </div>
          </aside>
        </div>

        <ScholarlyStudyMonograph
          recordId={topic.id}
          dossier={topic.studyDossier}
        />

        <CuratorialFaqLedger
          recordId={topic.id}
          lastVerifiedDate={asOfDate}
          faqs={faqs}
        />
      </div>
    </div>
  );
}
