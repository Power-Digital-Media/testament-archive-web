import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { VaultBrowser } from "@/components/VaultBrowser";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  SITE_URL,
  buildBreadcrumbNode,
  buildInstitutionalMetadata,
} from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Open-Access Rights, Museum Clearance & Attribution Vault",
  description:
    "Complete museum rights clearance ledger, Public Domain and CC0 verification records, photographer attributions, and comparative chronological disclosures.",
  canonicalPath: "/vault/",
  ogType: "website",
  keywords: [
    "open access biblical archaeology images",
    "museum rights clearance biblical artifacts",
    "Public Domain CC0 ancient manuscripts",
    "archaeological attribution ledger",
  ],
});

export default function VaultPage() {
  const artifacts = ArchiveRepository.listArtifacts();
  const vaultCards = artifacts.map((art) => {
    const copy = { ...art };
    delete copy.studyDossier;
    return copy;
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Rights & Open-Access Clearance Vault", path: "/vault/" },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/vault/#collection`,
        name: "Open-Access Museum Clearance, License & Attribution Registry",
        description:
          "Binding provenance, copyright clearance, photographer attribution, and comparative chronological disclosure registry for The Testament Archive.",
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
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            <ShieldCheck className="h-4 w-4 text-gold" />
            Department H · Rights, Clearance &amp; Provenance Governance
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            Open-Access Museum Clearance &amp; Attribution Registry
          </h1>
          <p className="mt-4 text-base leading-relaxed text-parchment-muted">
            Every visual plate and 3D study published across{" "}
            <em>The Testament Archive</em> passes a deny-by-default per-channel license
            audit (Public Domain, CC0 1.0, or verified CC BY attribution; ShareAlike and
            restricted photographs are strictly withheld from commercial plates until
            written institutional authorization is executed).
          </p>
        </div>

        {/* DISTINCT RIGHTS & ATTRIBUTION AUDIT LEDGER (SEPARATES /vault/ FROM /artifacts/) */}
        <section className="mt-12 border-b border-bronze/25 pb-14">
          <div className="font-mono text-xs tracking-[0.2em] text-gold uppercase">
            Per-Object License, Shelfmark &amp; Authenticity Audit ({artifacts.length} Records)
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
            Verified Institutional Provenance &amp; Attribution Matrix
          </h2>

          <div className="mt-6 overflow-x-auto border border-bronze/25">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="border-b border-bronze/25 bg-bathymetry font-mono text-[11px] text-bronze uppercase">
                <tr>
                  <th className="px-4 py-3.5">Object &amp; Record ID</th>
                  <th className="px-4 py-3.5">Holding Institution &amp; Accession</th>
                  <th className="px-4 py-3.5">Clearance &amp; Authenticity</th>
                  <th className="px-4 py-3.5">Mandatory Credit / Governance Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bronze/15 bg-obsidian">
                {artifacts.map((art) => (
                  <tr key={art.id}>
                    <td className="px-4 py-3.5 align-top">
                      <Link
                        href={`/artifacts/${art.slug}/`}
                        className="font-serif text-base font-semibold text-parchment underline decoration-bronze/60 underline-offset-4 hover:text-gold"
                      >
                        {art.title}
                      </Link>
                      <div className="mt-0.5 font-mono text-[10px] text-slate-archival">
                        {art.id}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-top text-parchment-muted">
                      <div>{art.holdingInstitution}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-gold">
                        {art.accession}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <span className="inline-block border border-tier-verified/40 bg-tier-verified/10 px-2 py-0.5 font-mono text-[10px] text-tier-verified">
                        {art.licenseBadge}
                      </span>
                      <div className="mt-1 font-mono text-[10px] text-slate-archival">
                        {art.objectAuthenticityClass.replace(/_/g, " ")}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-top leading-relaxed text-parchment-muted">
                      {art.attributionCredit || art.authenticityDisclosure}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-12">
          <VaultBrowser artifacts={vaultCards} />
        </div>
      </div>
    </div>
  );
}
