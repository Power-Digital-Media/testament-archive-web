import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ChronologicalTimelineClient } from "@/components/design-system/ChronologicalTimelineClient";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildCollectionHubGraph, buildInstitutionalMetadata } from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "BC / AD Chronological Timeline & Epigraphic Synchronisms",
  description:
    "Chronological progression of Hellenistic, Republican Roman, Second Temple Judean, and Nabataean anchors with explicit date-precision classifications.",
  canonicalPath: "/timeline/",
  ogType: "website",
  keywords: [
    "biblical chronology",
    "New Testament timeline",
    "Second Temple chronology",
    "Aretas IV Damascus chronology",
    "Pontius Pilate prefecture dates",
  ],
});

export default function TimelinePage() {
  const events = ArchiveRepository.listEvents();
  const periods = ArchiveRepository.listPeriods();
  const jsonLd = buildCollectionHubGraph({
    title: "Historical Chronology & Epigraphic Synchronisms",
    description:
      "Astronomical BC / AD timeline of verified Roman, Judean, and Nabataean chronological anchors.",
    path: "/timeline/",
    items: events.map((ev) => ({
      name: `${ev.title} (${ev.dateDisplay})`,
      path: `/events/${ev.slug}/`,
    })),
  });

  return (
    <div className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-bronze/25 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              Chronological Instrument · Astronomical BC / AD Bounds
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              Historical Chronology &amp; Synchronisms
            </h1>
            <p className="mt-4 text-base leading-relaxed text-parchment-muted">
              Distinguishes exact consular/regnal years, narrow high-priestly windows, and{" "}
              <em>terminus ante quem</em> locks (such as King Aretas IV’s death in AD 40 on
              Papyrus 46) from approximate narrative ranges.
            </p>
          </div>

          <Link
            href="/map/"
            className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase hover:border-gold"
          >
            Open Interactive GIS Atlas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10">
          <ChronologicalTimelineClient events={events} periods={periods} />
        </div>
      </div>
    </div>
  );
}
