import type { Metadata } from "next";
import { Mail, Phone, MapPin, ShieldCheck } from "lucide-react";
import {
  SITE_URL,
  buildBreadcrumbNode,
  buildInstitutionalMetadata,
} from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Production Masthead & Official Contact",
  description:
    "Official correspondence desks, executive producer masthead, and institutional verification details for The Testament Archive (testamentarchive.org).",
  canonicalPath: "/contact/",
  ogType: "website",
  keywords: [
    "Contact The Testament Archive",
    "Damein Donald Executive Producer",
    "Power Digital Media LLC documentary",
    "Testament Archive scholarly outreach",
  ],
});

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Contact & Masthead", path: "/contact/" },
      ]),
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact/#contact`,
        name: "Contact & Institutional Masthead — The Testament Archive",
        description:
          "Official correspondence channels for academic specialists, archaeological missions, museum permissions desks, and press inquiries.",
        url: `${SITE_URL}/contact/`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#organization` },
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
        <div className="flex flex-col items-start justify-between gap-8 border-b border-bronze/25 pb-10 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              Production Masthead &amp; Correspondence
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              Contact The Testament Archive
            </h1>
            <p className="mt-4 text-base leading-relaxed text-parchment-muted">
              Direct correspondence channels for invited academic specialists, archaeological
              missions, museum archival permissions desks, and press inquiries.
            </p>
          </div>
          <img
            src="/brand/testament-archive-seal-full.webp"
            alt="The Testament Archive Official Institutional Seal"
            width={168}
            height={168}
            className="h-40 w-40 shrink-0 object-contain"
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="border border-bronze/30 bg-bathymetry p-7">
            <span className="font-mono text-[11px] tracking-wider text-gold uppercase">
              Executive Producer Desk
            </span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
              Damein Donald
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
              Series direction, production administration, fee approvals, and formal
              release execution.
            </p>
            <a
              href="mailto:damein@testamentarchive.org"
              className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-gold hover:underline"
            >
              <Mail className="h-4 w-4" />
              damein@testamentarchive.org
            </a>
          </div>

          <div className="border border-bronze/30 bg-bathymetry p-7">
            <span className="font-mono text-[11px] tracking-wider text-gold uppercase">
              Academic &amp; Scholarly Desk
            </span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
              Scholarly Outreach
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
              Remote academic interview scheduling, advance question briefs, honoraria,
              and pre-release context checks.
            </p>
            <a
              href="mailto:outreach@testamentarchive.org"
              className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-gold hover:underline"
            >
              <Mail className="h-4 w-4" />
              outreach@testamentarchive.org
            </a>
          </div>

          <div className="border border-bronze/30 bg-bathymetry p-7">
            <span className="font-mono text-[11px] tracking-wider text-gold uppercase">
              Museum &amp; Archive Licensing
            </span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
              Rights &amp; Permissions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-parchment-muted">
              Antiquities authorities, museum still/footage licensing, lecture excerpt
              clearances, and curatorial credit verification.
            </p>
            <a
              href="mailto:permissions@testamentarchive.org"
              className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-gold hover:underline"
            >
              <Mail className="h-4 w-4" />
              permissions@testamentarchive.org
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border border-bronze/25 bg-bathymetry p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-bronze uppercase">
              <ShieldCheck className="h-4 w-4" />
              Production Entity &amp; Legal Masthead
            </div>
            <h2 className="font-serif text-2xl font-semibold text-parchment">
              Power Digital Media LLC
            </h2>
            <p className="text-sm leading-relaxed text-parchment-muted">
              <em>The Testament Archive</em> is produced by Power Digital Media LLC, a
              digital media and documentary production studio headquartered in Jackson,
              Mississippi, USA. All official email correspondence originates exclusively
              from <span className="font-mono text-parchment">@testamentarchive.org</span>{" "}
              or <span className="font-mono text-parchment">@powerdigitalmedia.org</span>.
            </p>
          </div>

          <div className="space-y-3 border-t border-bronze/20 pt-6 text-sm text-parchment-muted lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-gold" />
              <span>Jackson, Mississippi, United States</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <a href="tel:+16014462393" className="hover:text-parchment">
                +1 (601) 446-2393
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold" />
              <a
                href="https://powerdigitalmedia.org"
                target="_blank"
                rel="noopener"
                className="text-gold hover:underline"
              >
                https://powerdigitalmedia.org
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
