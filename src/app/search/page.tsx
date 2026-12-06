import type { Metadata } from "next";
import { ResearchSearchClient } from "@/components/design-system/ResearchSearchClient";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildInstitutionalMetadata } from "@/lib/seoSchema";
import {
  getCuratedHomeShowcaseArtifacts,
  resolveSearchDocVisual,
  type CuratedVisualPlate,
} from "@/lib/visualCurator";

// Internal search utility route: canonicalized to `/research/` and marked `noindex, follow`
// per Google Search Central guidelines so `/search/` never duplicates `/research/` in SERPs.
export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Search the Knowledge Base",
  description:
    "Interactive full-text and multi-facet epistemic search across all verified artifacts, manuscripts, primary sources, people, places, and events in The Testament Archive.",
  canonicalPath: "/research/",
  ogType: "website",
  noIndex: true,
});

export default function SearchUtilityPage() {
  const docs = ArchiveRepository.getSearchIndex();
  const featuredArtifacts = getCuratedHomeShowcaseArtifacts();
  const paul = ArchiveRepository.getPersonBySlug("paul-of-tarsus");
  const searchVisualMap: Record<string, CuratedVisualPlate> = {};
  for (const doc of docs) {
    const vp = resolveSearchDocVisual(doc);
    if (vp) searchVisualMap[doc.id] = vp;
  }

  return (
    <div className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-10 max-w-3xl border-b border-bronze/25 pb-8">
          <div className="font-mono text-xs tracking-[0.22em] text-bronze uppercase">
            Interactive Query Instrument
          </div>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            Search The Testament Archive
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
            Filter across {docs.length} source-bound records by original-language terms,
            museum accession numbers, historical figures, Pleiades GIS locations, or
            evidentiary tier.
          </p>
        </div>

        <ResearchSearchClient
          documents={docs}
          featuredArtifacts={featuredArtifacts}
          paulUnknowns={paul?.explicitUnknowns ?? []}
          visualMap={searchVisualMap}
        />
      </div>
    </div>
  );
}
