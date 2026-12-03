import type { Metadata } from "next";
import Link from "next/link";
import { ResearchSearchClient } from "@/components/design-system/ResearchSearchClient";
import { TierBadge } from "@/components/design-system/EpistemicBadges";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildCollectionHubGraph, buildInstitutionalMetadata } from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Central Research Archive & Evidentiary Search",
  description:
    "Search verified primary sources, archaeological inscriptions, scholarly debates, biblical passages, and historical prosopography across The Testament Archive.",
  canonicalPath: "/research/",
  ogType: "website",
  keywords: ["biblical historical research", "New Testament historical evidence", "Acts archaeology"],
});

export default function ResearchHubPage() {
  const docs = ArchiveRepository.getSearchIndex();
  const counts = ArchiveRepository.getCounts();
  const featuredArtifacts = ArchiveRepository.listIllustratedArtifacts();
  const paul = ArchiveRepository.getPersonBySlug("paul-of-tarsus");
  const claims = ArchiveRepository.listClaims();
  const jsonLd = buildCollectionHubGraph({
    title: "Central Research Archive & Epistemic Claim Ledger",
    description:
      "Peer-audited primary historical, archaeological, and biblical research investigations across The Testament Archive.",
    path: "/research/",
    items: claims.map((c) => ({
      name: c.subject,
      path: `/research/${c.slug}/`,
    })),
    includeDataset: true,
  });

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="museum-grid-bg border-b border-bronze/25 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="font-mono text-xs tracking-[0.22em] text-bronze uppercase">
                Central Knowledge Base · Public Research Portal
              </div>
              <h1 className="mt-3 font-serif text-4xl leading-[1.06] font-semibold text-parchment sm:text-6xl">
                Search the Excavated, Textual &amp; Historical Record.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-parchment-muted">
                Investigate primary inscriptions, ancient manuscripts, historical figures,
                geographical corridors, and side-by-side scholarly interpretations—governed
                by strict evidentiary grading with zero unattributed claims.
              </p>
            </div>

            <div className="border-l-2 border-bronze/50 pl-6">
              <div className="font-mono text-[10px] tracking-[0.18em] text-slate-archival uppercase">
                Public Verified Corpus
              </div>
              <div className="mt-1 font-serif text-3xl font-semibold text-parchment">
                {counts.searchDocuments} Interlinked Dossiers
              </div>
              <div className="mt-1 font-mono text-xs text-gold">
                100% Rights-Cleared · Source-Bound
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ResearchSearchClient
            documents={docs}
            featuredArtifacts={featuredArtifacts}
            paulUnknowns={paul?.explicitUnknowns ?? []}
          />

          {/* COMPLETE CRAWLABLE HTML DIRECTORY OF ALL 32 PEER-AUDITED RESEARCH CLAIMS */}
          <div className="mt-16 border-t border-bronze/25 pt-14">
            <div className="max-w-3xl">
              <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                Complete Departmental Index · 100% Crawlable Monograph Directory
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
                All {claims.length} Peer-Audited Historical &amp; Biblical Research Investigations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
                Direct index to every published evidentiary investigation in{" "}
                <em>The Testament Archive</em>, graded across our five-tier standard and
                supported by full philological and archaeological monographs.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {claims.map((clm) => (
                <Link
                  key={clm.id}
                  href={`/research/${clm.slug}/`}
                  className="flex flex-col justify-between border border-bronze/25 bg-bathymetry p-5 transition-colors hover:border-gold"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-bronze uppercase">
                        Dept {clm.department} · {clm.id}
                      </span>
                      <TierBadge tier={clm.confidenceLevel} />
                    </div>
                    <h3 className="mt-2 font-serif text-xl leading-snug font-semibold text-parchment">
                      {clm.subject}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-parchment-muted">
                    {clm.historicalPeriodOrDate}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
