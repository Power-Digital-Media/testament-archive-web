import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Mic,
  Scale,
  FileCheck2,
  Building2,
  Mail,
} from "lucide-react";
import { EPISTEMIC_TIERS } from "@/data/archiveData";
import { ChannelTrailerShowcase } from "@/components/design-system/ChannelTrailerShowcase";
import {
  SITE_URL,
  buildBreadcrumbNode,
  buildInstitutionalMetadata,
  buildOfficialTrailerVideoNode,
} from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "For Scholars, Museums & Archives — Editorial & Rights Charter",
  description:
    "Official academic interview safeguards, non-endorsement guarantee, pre-release context review policy, and commercial archival licensing governance for The Testament Archive.",
  canonicalPath: "/scholars/",
  ogType: "website",
  keywords: [
    "Testament Archive editorial charter",
    "academic interview safeguards",
    "museum licensing governance",
    "five-tier epistemic historical methodology",
  ],
});

export default function ScholarsCharterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Editorial & Rights Charter", path: "/scholars/" },
      ]),
      buildOfficialTrailerVideoNode(),
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/scholars/#charter`,
        name: "Editorial, Epistemic & Archival Rights Charter — The Testament Archive",
        description:
          "Binding editorial methodology, academic interview safeguards, and museum permissions governance for The Testament Archive.",
        url: `${SITE_URL}/scholars/`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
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
        {/* MASTHEAD */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-bronze/25 pb-12 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-3.5 py-1.5 font-mono text-xs tracking-wider text-gold uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              Institutional Verification &amp; Editorial Governance
            </div>
            <h1 className="mt-5 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              For Invited Scholars, Museum Curators &amp; Archival Rights Desks
            </h1>
            <p className="mt-5 text-base leading-relaxed text-parchment-muted sm:text-lg">
              This charter sets forth the binding editorial, attribution, and licensing
              standards governing <strong>The Testament Archive</strong> (produced by{" "}
              <strong>Power Digital Media LLC</strong>). We publish these commitments
              publicly so university faculty, excavation directors, museum permissions
              officers, and academic publishers can verify how their scholarship and
              collections are treated before agreeing to participate or license material.
            </p>
          </div>
          <img
            src="/brand/testament-archive-seal-full.webp"
            alt="The Testament Archive Official Institutional Seal"
            width={184}
            height={184}
            className="h-44 w-44 shrink-0 object-contain"
          />
        </div>

        {/* OFFICIAL SERIES TRAILER FOR INVITED SCHOLARS & ARCHIVISTS */}
        <section className="mt-12">
          <ChannelTrailerShowcase
            kicker="For Invited Scholars & Museum Curators · Official Series Preview (0:55)"
            heading="Visual & Reconstruction Preview — Season 01"
          />
        </section>

        {/* SECTION 1: ACADEMIC INTERVIEW SAFEGUARDS */}
        <section className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              <Mic className="h-4 w-4" />
              Part I · Scholarly Participation
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
              Academic Interview Protocol &amp; Safeguards
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
              Invitations transmitted from{" "}
              <a
                href="mailto:outreach@testamentarchive.org"
                className="font-mono text-gold underline decoration-gold/65 underline-offset-4 hover:decoration-gold"
              >
                outreach@testamentarchive.org
              </a>{" "}
              or{" "}
              <a
                href="mailto:damein@testamentarchive.org"
                className="font-mono text-gold underline decoration-gold/65 underline-offset-4 hover:decoration-gold"
              >
                damein@testamentarchive.org
              </a>{" "}
              are governed by five explicit editorial protections.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            <div className="border border-bronze/25 bg-bathymetry p-6">
              <h3 className="font-serif text-xl font-semibold text-parchment">
                1. Strict Non-Endorsement Guarantee
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                Specialists appear strictly in their independent academic capacity to
                address empirical historical, philological, legal, or archaeological
                questions. Participation never implies endorsement of other contributors'
                arguments or of any overarching theological synthesis.
              </p>
            </div>

            <div className="border border-bronze/25 bg-bathymetry p-6">
              <h3 className="font-serif text-xl font-semibold text-parchment">
                2. Pre-Release Context Verification
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                We never splice sentences to invert or sensationalize a scholar's meaning.
                Upon request, any participating scholar may review the exact edited
                sequence surrounding their remarks prior to episode release to confirm
                fair contextual representation.
              </p>
            </div>

            <div className="border border-bronze/25 bg-bathymetry p-6">
              <h3 className="font-serif text-xl font-semibold text-parchment">
                3. Advance Question Brief &amp; Remote Format
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                Interviews are conducted remotely in 15–30 minute sessions (local-track
                4K/WAV via Riverside.fm or Zoom) scheduled around academic calendars. All
                four to five historical questions are provided in writing beforehand, and
                an academic honorarium is gladly offered.
              </p>
            </div>

            <div className="border border-bronze/25 bg-bathymetry p-6">
              <h3 className="font-serif text-xl font-semibold text-parchment">
                4. Distinction Between Interviews &amp; Citations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                Published monographs and articles cited on screen are explicitly labeled{" "}
                <span className="font-mono text-xs text-parchment">
                  [Published Scholarship]
                </span>{" "}
                and are never framed to suggest personal participation by scholars we have
                not interviewed.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: MUSEUM & ARCHIVAL RIGHTS GOVERNANCE */}
        <section className="mt-20 border-t border-bronze/20 pt-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-bronze uppercase">
                <FileCheck2 className="h-4 w-4" />
                Part II · Archival &amp; Lecture Licensing
              </div>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
                Museum, Antiquities &amp; Media Rights Policy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
                All licensing inquiries sent from{" "}
                <a
                  href="mailto:permissions@testamentarchive.org"
                  className="font-mono text-gold underline decoration-gold/65 underline-offset-4 hover:decoration-gold"
                >
                  permissions@testamentarchive.org
                </a>{" "}
                disclose full commercial distribution scope upfront.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div className="border border-bronze/25 bg-bathymetry p-6">
                <h3 className="font-serif text-xl font-semibold text-parchment">
                  Zero Unauthorized Incorporation Prior to Written License
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                  We never assume Fair Use clearance unilaterally, nor do we download or
                  incorporate restricted museum footage, non-commercial educational
                  courses (<span className="font-mono text-xs">CC BY-NC-SA</span>), or
                  copyleft archival photographs (<span className="font-mono text-xs">CC BY-SA</span>)
                  into commercial documentary timelines without explicit signed written
                  authorization from the rights holder.
                </p>
              </div>

              <div className="border border-bronze/25 bg-bathymetry p-6">
                <h3 className="font-serif text-xl font-semibold text-parchment">
                  Transparent Commercial Scope &amp; Curatorial Attribution
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                  Every licensing request specifies: (a) exact item accession numbers or
                  sub-second video timecode windows, (b) monetized long-form digital
                  documentary release plus short educational promotional excerpts, (c)
                  non-exclusive worldwide territory and term, (d) exact institutional and
                  photographer credit lines both on screen and in end credits, and (e)
                  request for the institution's standard tariff and written license
                  agreement.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: FIVE-TIER EPISTEMIC REFERENCE */}
        <section className="mt-20 border-t border-bronze/20 pt-16">
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            <Scale className="h-4 w-4" />
            Part III · Evidentiary Taxonomy
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
            Summary of On-Screen Epistemic Classifications
          </h2>

          <div className="mt-8 overflow-x-auto border border-bronze/25">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-bronze/25 bg-bathymetry font-mono text-xs text-bronze uppercase">
                <tr>
                  <th className="px-5 py-3.5">Classification</th>
                  <th className="px-5 py-3.5">Methodological Criterion</th>
                  <th className="px-5 py-3.5">Episode 01 Application</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bronze/15 bg-obsidian">
                {EPISTEMIC_TIERS.map((t) => (
                  <tr key={t.id}>
                    <td className="px-5 py-4 align-top whitespace-nowrap">
                      <span
                        className={`inline-block border px-2.5 py-1 font-mono text-[10px] ${t.badgeStyle}`}
                      >
                        {t.shortCode}
                      </span>
                    </td>
                    <td className="px-5 py-4 align-top text-parchment-muted">
                      {t.definition}
                    </td>
                    <td className="px-5 py-4 align-top text-xs text-slate-archival">
                      {t.exampleInEp01}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* INSTITUTIONAL VERIFICATION BOX */}
        <section className="mt-16 border border-bronze/45 bg-bathymetry p-7 sm:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-gold uppercase">
                <Building2 className="h-4 w-4" />
                Direct Producer &amp; Institutional Verification
              </div>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
                Damein Donald — Executive Producer, The Testament Archive
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
                Produced by <strong>Power Digital Media LLC</strong> (Jackson,
                Mississippi, USA ·{" "}
                <a
                  href="https://powerdigitalmedia.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold underline decoration-gold/65 underline-offset-4 hover:decoration-gold"
                >
                  powerdigitalmedia.org
                </a>
                ). Scholars, university press offices, and museum licensing departments
                wishing to confirm an inquiry or request sample visual dossiers may write
                or call directly.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <a
                href="mailto:damein@testamentarchive.org"
                className="inline-flex items-center justify-center gap-2 border border-gold bg-bronze/20 px-5 py-3 font-mono text-xs tracking-wider text-gold hover:bg-bronze/30"
              >
                <Mail className="h-4 w-4" />
                damein@testamentarchive.org
              </a>
              <Link
                href="/episodes/before-paul/"
                className="inline-flex items-center justify-center border border-bronze/30 bg-obsidian px-5 py-3 font-mono text-xs tracking-wider text-parchment-muted uppercase hover:text-parchment"
              >
                View Episode 01 Dossier
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
