import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ChronologicalTimelineClient } from "@/components/design-system/ChronologicalTimelineClient";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  SITE_URL,
  buildCollectionHubGraph,
  buildInstitutionalMetadata,
} from "@/lib/seoSchema";
import { resolveEventVisual, type CuratedVisualPlate } from "@/lib/visualCurator";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "BC / AD Chronological Timeline & Historical Strata",
  description:
    "Astronomical BC / AD chronological periods, ceramic and numismatic horizons, and epigraphic synchronisms across the Hellenistic, Roman, and Second Temple eras.",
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
  const eventVisualMap: Record<string, CuratedVisualPlate> = {};
  for (const ev of events) {
    const vp = resolveEventVisual(ev);
    if (vp) eventVisualMap[ev.id] = vp;
  }
  const jsonLd = buildCollectionHubGraph({
    title: "Historical Chronology, Stratigraphic Horizons & Synchronisms",
    description:
      "Astronomical BC / AD periods, archaeological markers, and dated epigraphic synchronisms across the ancient Mediterranean and Second Temple Judea.",
    path: "/timeline/",
    items: [
      ...events.map((ev) => ({
        name: `${ev.title} (${ev.dateDisplay})`,
        path: `/events/${ev.slug}/`,
      })),
      ...periods.map((prd) => ({
        name: `${prd.title} (${prd.dateDisplay})`,
        path: `/timeline/#${prd.slug}`,
      })),
    ],
    includeDataset: true,
    extraNodes: periods.map((prd) => ({
      "@type": "DefinedTerm",
      "@id": `${SITE_URL}/timeline/#${prd.slug}`,
      termCode: prd.id,
      name: `${prd.title} (${prd.dateDisplay})`,
      description: `${prd.historicalOverview} Archaeological markers: ${prd.archaeologicalMarkers}`,
      url: `${SITE_URL}/timeline/#${prd.slug}`,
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
              Historical Chronology &amp; Stratigraphic Horizons
            </h1>
            <p className="mt-4 text-base leading-relaxed text-parchment-muted">
              Distinguishes macro-historical periods and archaeological horizons from exact
              consular/regnal years, narrow high-priestly windows, and{" "}
              <em>terminus ante quem</em> locks (such as King Aretas IV’s death in AD 40 on
              Papyrus 46).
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

        {/* MACRO-HISTORICAL & ARCHAEOLOGICAL PERIOD HORIZONS (DISTINCT FROM /events/) */}
        <section className="mt-12 border-b border-bronze/25 pb-14">
          <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Stratigraphic &amp; Political Horizons ({periods.length} Indexed Eras)
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-parchment">
            Archaeological Periods &amp; Biblical Era Correlations
          </h2>

          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {periods.map((prd) => (
              <article
                key={prd.id}
                id={prd.slug}
                className="scroll-mt-24 flex flex-col justify-between border border-bronze/25 bg-bathymetry p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-gold uppercase">{prd.dateDisplay}</span>
                    <span className="text-slate-archival">{prd.civilizationOrPolity}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-parchment">
                    {prd.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-parchment-muted">
                    {prd.historicalOverview}
                  </p>
                  <div className="mt-4 space-y-2 border-t border-bronze/15 pt-3.5 text-xs leading-relaxed text-parchment-muted">
                    <p>
                      <strong className="font-mono text-[10px] text-bronze uppercase">
                        Material &amp; Stratigraphic Markers:
                      </strong>{" "}
                      {prd.archaeologicalMarkers}
                    </p>
                    <p>
                      <strong className="font-mono text-[10px] text-gold uppercase">
                        Biblical Correlation:
                      </strong>{" "}
                      {prd.biblicalEraCorrelation}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-12">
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
