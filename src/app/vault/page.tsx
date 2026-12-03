import type { Metadata } from "next";
import { VaultBrowser } from "@/components/VaultBrowser";
import {
  SITE_URL,
  buildBreadcrumbNode,
  buildInstitutionalMetadata,
} from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Cleared Artifact, Numismatic & Papyrus Vault",
  description:
    "Curated gallery of verified Public Domain, CC0, Attribution-cleared, and studio reconstruction plates used in The Testament Archive, with full museum shelfmarks and chronological disclosures.",
  canonicalPath: "/vault/",
  ogType: "website",
  keywords: [
    "open access biblical archaeology images",
    "Second Temple coins numismatics",
    "New Testament papyri plates",
    "museum shelfmarks biblical artifacts",
  ],
});

export default function VaultPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Cleared Artifact & Manuscript Vault", path: "/vault/" },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/vault/#collection`,
        name: "Archaeological, Numismatic & Manuscript Vault",
        description:
          "Curated gallery of verified open-access museum plates, numismatic specimens, and studio reconstructions with explicit chronological disclosures.",
        url: `${SITE_URL}/vault/`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ],
  };

  return (
    <div className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl border-b border-bronze/25 pb-10">
          <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Curatorial &amp; Rights Registry
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            Archaeological, Numismatic &amp; Manuscript Vault
          </h1>
          <p className="mt-4 text-base leading-relaxed text-parchment-muted">
            Every visual asset displayed below—and every baseline image cleared for{" "}
            <em>The Testament Archive</em>—carries verified open-access museum clearance
            (Public Domain, CC0 1.0, or CC BY with full photographer attribution and
            replica disclosure) alongside explicit chronological scope notes where
            comparative artifacts postdate or predate Saul's first-century lifetime.
          </p>
        </div>

        <div className="mt-10">
          <VaultBrowser />
        </div>
      </div>
    </div>
  );
}
