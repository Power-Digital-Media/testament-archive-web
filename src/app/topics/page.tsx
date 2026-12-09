import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  EpistemicCategoryBadge,
  TierBadge,
} from "@/components/design-system/EpistemicBadges";
import { MuseumPlateStage } from "@/components/design-system/MuseumPlateStage";
import { PhilologicalExhibit } from "@/components/design-system/PhilologicalExhibit";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  SITE_URL,
  buildCollectionHubGraph,
  buildInstitutionalMetadata,
} from "@/lib/seoSchema";
import { resolveTopicVisual } from "@/lib/visualCurator";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Biblical Passages, Koine Syntax & Theological Framework Topics",
  description:
    "Canonical Scripture pericopes, interactive Greek philological studies, and dispensational theological synthesis dossiers—maintaining strict separation between textual data and doctrinal conclusions.",
  canonicalPath: "/topics/",
  ogType: "website",
  keywords: [
    "Koine Greek syntax",
    "Acts 22:3 punctuation",
    "Acts 26:10 psephos",
    "skenopoios Paul tentmaker leatherworker",
    "dispensational theology",
    "biblical philology",
  ],
});

export default function TopicsAndPassagesPage() {
  const topics = ArchiveRepository.listTopics();
  const passages = ArchiveRepository.listPassages();
  const jsonLd = buildCollectionHubGraph({
    title: "Biblical Passages, Koine Philology & Study Topics",
    description:
      "Canonical Scripture pericopes, Greek syntax studies, and theological framework dossiers.",
    path: "/topics/",
    items: [
      ...topics.map((tp) => ({
        name: tp.title,
        path: `/topics/${tp.slug}/`,
      })),
      ...passages.map((pas) => ({
        name: `${pas.reference} (${pas.originalLanguage})`,
        path: `/topics/#${pas.slug}`,
      })),
    ],
    extraNodes: passages.map((pas) => ({
      "@type": "Quotation",
      "@id": `${SITE_URL}/topics/#${pas.slug}`,
      identifier: pas.id,
      name: pas.reference,
      inLanguage: pas.originalLanguage,
      text: `${pas.originalText} — “${pas.englishTranslation}” (${pas.translationEdition})`,
      description: pas.philologicalNotes,
      url: `${SITE_URL}/topics/#${pas.slug}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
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
          <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Department A · Scripture, Philology &amp; Theological Framework
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            Biblical Passages &amp; Study Topics
          </h1>
          <p className="mt-4 text-base leading-relaxed text-parchment-muted">
            Preserves the boundary between what canonical Hebrew, Aramaic, and Koine Greek
            Scripture directly states (<span className="font-mono text-xs text-parchment">Biblical Text</span>),
            philological/historical debates (<span className="font-mono text-xs text-parchment">Scholarly Interpretation</span>),
            and dispensational doctrinal synthesis (<span className="font-mono text-xs text-parchment">Theological Synthesis</span>).
          </p>
        </div>

        {/* THEMATIC & DISPENSATIONAL DOSSIERS */}
        <section className="mt-12">
          <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Thematic &amp; Framework Studies ({topics.length})
          </div>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {topics.map((tp) => {
              const plate = resolveTopicVisual(tp);
              return (
                <article
                  key={tp.id}
                  className="museum-card-sheen flex flex-col justify-between overflow-hidden border border-bronze/25 bg-bathymetry transition-colors hover:border-gold/60"
                >
                  <div>
                    {plate && (
                      <MuseumPlateStage
                        plate={plate}
                        href={`/topics/${tp.slug}/`}
                        aspectClass="aspect-[16/9]"
                        className="border-0 border-b border-bronze/25"
                      />
                    )}
                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <EpistemicCategoryBadge category={tp.epistemicCategory} />
                        <TierBadge tier={tp.confidenceLevel} />
                      </div>
                      <h2 className="mt-3 font-serif text-2xl font-semibold text-parchment">
                        <Link href={`/topics/${tp.slug}/`} className="hover:text-gold">
                          {tp.title}
                        </Link>
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
                        {tp.thesisSummary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-bronze/15 px-6 py-4 font-mono text-xs">
                    <span className="text-slate-archival">
                      {tp.topicDomain.replace(/_/g, " ")}
                    </span>
                    <Link
                      href={`/topics/${tp.slug}/`}
                      className="inline-flex items-center gap-1.5 text-gold uppercase hover:underline"
                    >
                      Open Study
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE PHILOLOGICAL EXHIBITS */}
        <section className="mt-16 space-y-8 border-t border-bronze/20 pt-14">
          <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Interactive Koine Greek Syntax Exhibits
          </div>
          <PhilologicalExhibit widgetKey="ACTS_22_3_COMMA" />
          <PhilologicalExhibit widgetKey="ACTS_26_10_PSEPHON" />
        </section>

        {/* CANONICAL SCRIPTURE PASSAGE INDEX */}
        <section className="mt-16 border-t border-bronze/20 pt-14">
          <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Canonical Scripture Pericopes Indexed ({passages.length})
          </div>
          <div className="mt-6 space-y-5">
            {passages.map((pas) => (
              <article
                key={pas.id}
                id={pas.slug}
                className="border border-bronze/25 bg-bathymetry p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bronze/15 pb-3">
                  <h3 className="font-serif text-2xl font-semibold text-parchment">
                    {pas.reference}
                  </h3>
                  <span className="font-mono text-xs text-bronze uppercase">
                    {pas.originalLanguage.replace(/_/g, " ")} · {pas.id}
                  </span>
                </div>

                <p className="mt-4 font-mono text-sm leading-relaxed text-gold">
                  {pas.originalText}
                </p>
                <p className="mt-2 font-serif text-lg italic text-parchment">
                  “{pas.englishTranslation}”{" "}
                  <span className="font-mono text-xs not-italic text-slate-archival">
                    ({pas.translationEdition})
                  </span>
                </p>

                <div className="mt-4 grid gap-4 border-t border-bronze/15 pt-4 text-xs leading-relaxed text-parchment-muted md:grid-cols-2">
                  <div>
                    <strong className="font-mono text-bronze uppercase">
                      Philological &amp; Historical Notes:
                    </strong>{" "}
                    {pas.philologicalNotes}
                  </div>
                  <div>
                    <strong className="font-mono text-bronze uppercase">
                      Literary &amp; Dispensational Context:
                    </strong>{" "}
                    {pas.dispensationalContext}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
