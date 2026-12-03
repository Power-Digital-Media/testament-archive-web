import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VaultBrowser } from "@/components/VaultBrowser";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildCollectionHubGraph, buildInstitutionalMetadata } from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Archaeological, Epigraphic & Manuscript Catalog",
  description:
    "Museum-grade catalog of verified archaeological artifacts, inscriptions, civic coins, and ancient papyri in The Testament Archive, with interactive 3D raking-light studies and strict evidentiary boundaries.",
  canonicalPath: "/artifacts/",
  ogType: "website",
  keywords: ["biblical archaeology artifacts", "ancient inscriptions", "Papyrus 46", "Caiaphas ossuary", "Pilate stone"],
});

export default function ArtifactsCatalogPage() {
  const counts = ArchiveRepository.getCounts();
  const artifacts = ArchiveRepository.listArtifacts();
  const vaultCards = artifacts.map((art) => {
    const copy = { ...art };
    delete copy.studyDossier;
    return copy;
  });
  const jsonLd = buildCollectionHubGraph({
    title: "Archaeological, Numismatic & Manuscript Catalog",
    description:
      "Museum-grade catalog of verified archaeological artifacts, inscriptions, coins, and ancient papyri in The Testament Archive.",
    path: "/artifacts/",
    items: artifacts.map((a) => ({
      name: `${a.title} (${a.accession})`,
      path: `/artifacts/${a.slug}/`,
    })),
    includeDataset: true,
  });

  return (
    <div className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-bronze/25 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              Department D · Material Culture &amp; Manuscript Witnesses
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              Archaeological, Numismatic &amp; Manuscript Catalog
            </h1>
            <p className="mt-4 text-base leading-relaxed text-parchment-muted">
              Every catalog entry distinguishes genuine excavated objects, museum casts,
              and disclosed 3D raking-light dimensional studies—pairing full institutional
              shelfmarks and original-language transcriptions with explicit{" "}
              <em className="text-parchment">What This Demonstrates</em> and{" "}
              <em className="text-parchment">What This Does Not Demonstrate</em> boundaries.
            </p>
          </div>

          <div className="border-l-2 border-bronze/50 pl-5">
            <div className="font-mono text-[11px] tracking-wider text-slate-archival uppercase">
              Published Catalog Entries
            </div>
            <div className="mt-1 font-serif text-3xl font-semibold text-parchment">
              {counts.artifactsAndManuscripts} Verified Objects
            </div>
            <Link
              href="/museum/world-of-saul/"
              className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-gold uppercase hover:underline"
            >
              Inspect in Unreal 5.8 Museum
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10">
          <VaultBrowser artifacts={vaultCards} />
        </div>
      </div>
    </div>
  );
}
