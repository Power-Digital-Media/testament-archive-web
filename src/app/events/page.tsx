import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ChronologicalTimelineClient } from "@/components/design-system/ChronologicalTimelineClient";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildCollectionHubGraph, buildInstitutionalMetadata } from "@/lib/seoSchema";
import { resolveEventVisual, type CuratedVisualPlate } from "@/lib/visualCurator";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Dated Historical & Biblical Events — Epigraphic Chronology",
  description:
    "Primary-source and epigraphically anchored historical and biblical events across the Hellenistic, Roman, Second Temple Judean, and Julio-Claudian eras.",
  canonicalPath: "/events/",
  ogType: "website",
  keywords: [
    "biblical chronology events",
    "New Testament timeline",
    "Pauline chronology",
    "Second Temple events",
  ],
});

export default function EventsIndexPage() {
  const events = ArchiveRepository.listEvents();
  const periods = ArchiveRepository.listPeriods();
  const eventVisualMap: Record<string, CuratedVisualPlate> = {};
  for (const ev of events) {
    const vp = resolveEventVisual(ev);
    if (vp) eventVisualMap[ev.id] = vp;
  }
  const jsonLd = buildCollectionHubGraph({
    title: "Dated Historical & Biblical Events",
    description:
      "Primary-source and epigraphically anchored historical and biblical events across the first-century Mediterranean and Second Temple Judea.",
    path: "/events/",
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
              Department B · Epigraphically Anchored Historical Events
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              Dated Historical &amp; Biblical Events
            </h1>
            <p className="mt-4 text-base leading-relaxed text-parchment-muted">
              Explore dated Roman provincial reorganizations, Judean prefecture and
              high-priestly windows, and Nabataean regnal synchronisms anchoring New
              Testament history.
            </p>
          </div>

          <Link
            href="/timeline/"
            className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase hover:border-gold"
          >
            View Astronomical BC / AD Timeline
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10">
          <ChronologicalTimelineClient
            events={events}
            periods={periods}
            visualMap={eventVisualMap}
          />
        </div>
      </div>
    </div>
  );
}
