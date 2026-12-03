import type { Metadata } from "next";
import { ResearchSearchClient } from "@/components/design-system/ResearchSearchClient";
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
        </div>
      </section>
    </div>
  );
}
