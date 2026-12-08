"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TierBadge, EpistemicCategoryBadge } from "@/components/design-system/EpistemicBadges";
import type { CanonicalEvent, CanonicalPeriod } from "@/lib/archiveRepository";
import type { CuratedVisualPlate } from "@/lib/visualCurator";
import { cn } from "@/lib/utils";

export function ChronologicalTimelineClient({
  events,
  periods,
  visualMap,
}: {
  events: CanonicalEvent[];
  periods: CanonicalPeriod[];
  visualMap?: Record<string, CuratedVisualPlate>;
}) {
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>("ALL");

  const filtered =
    selectedPeriodId === "ALL"
      ? events
      : events.filter((e) => e.periodId === selectedPeriodId);

  return (
    <div>
      {/* QUIET CURATORIAL PERIOD STRIP */}
      <div className="flex flex-wrap gap-2 border-b border-bronze/20 pb-6">
        <button
          type="button"
          onClick={() => setSelectedPeriodId("ALL")}
          className={cn(
            "border px-3.5 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
            selectedPeriodId === "ALL"
              ? "border-gold bg-bronze/20 text-gold"
              : "border-bronze/25 bg-bathymetry text-parchment-muted hover:text-parchment"
          )}
        >
          All Eras ({events.length})
        </button>
        {periods.map((prd) => (
          <button
            key={prd.id}
            type="button"
            onClick={() => setSelectedPeriodId(prd.id)}
            className={cn(
              "border px-3.5 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
              selectedPeriodId === prd.id
                ? "border-gold bg-bronze/20 text-gold"
                : "border-bronze/25 bg-bathymetry text-parchment-muted hover:text-parchment"
            )}
          >
            {prd.dateDisplay} · {prd.title.split("&")[0].trim()}
          </button>
        ))}
      </div>

      {/* ENGRAVED VERTICAL CHRONOLOGY AXIS */}
      <h2 className="sr-only">Chronological Sequence of Anchored Historical Events</h2>
      <div className="relative mt-10 space-y-6 border-l border-bronze/40 pl-6 sm:pl-10">
        {filtered.map((ev) => {
          const plate = visualMap?.[ev.id];
          return (
            <article
              key={ev.id}
              className="museum-card-sheen relative overflow-hidden border border-bronze/25 bg-bathymetry transition-colors hover:border-gold/60"
            >
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[29px] h-2.5 w-2.5 border border-gold bg-obsidian sm:-left-[45px]"
              />

              <div className="grid lg:grid-cols-12">
                {plate && (
                  <Link
                    href={`/events/${ev.slug}/`}
                    className="museum-spotlight-stage group relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-bronze/20 lg:col-span-4 lg:aspect-auto lg:border-r lg:border-b-0"
                  >
                    <img
                      src={plate.imageUrl}
                      alt={plate.alt}
                      width={plate.width}
                      height={plate.height}
                      loading="lazy"
                      className={cn(
                        "h-full w-full transition-transform duration-500 group-hover:scale-105",
                        plate.isSceneCover ? "object-cover" : "object-contain p-4"
                      )}
                    />
                    <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_rgba(7,10,15,0.7)]" />
                    <span className="absolute top-2.5 left-2.5 border border-bronze/45 bg-obsidian/90 px-2 py-0.5 font-mono text-[9px] tracking-wider text-gold uppercase">
                      {plate.badge}
                    </span>
                  </Link>
                )}

                <div className={cn("p-6", plate ? "lg:col-span-8" : "lg:col-span-12")}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold tracking-wider text-gold uppercase">
                        {ev.dateDisplay}
                      </span>
                      <span className="border border-bronze/30 bg-obsidian px-2 py-0.5 font-mono text-[10px] text-slate-archival uppercase">
                        {ev.datePrecision.replace(/_/g, " ")}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <EpistemicCategoryBadge category={ev.epistemicCategory} />
                      <TierBadge tier={ev.confidenceLevel} />
                    </div>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
                    <Link href={`/events/${ev.slug}/`} className="hover:text-gold">
                      {ev.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-parchment-muted">
                    {ev.eventSummary}
                  </p>

                  <div className="mt-4 border-l-2 border-bronze/50 bg-obsidian px-4 py-2.5 text-xs leading-relaxed text-parchment-muted">
                    <strong className="text-parchment">Chronological Anchor Basis:</strong>{" "}
                    {ev.chronologicalAnchorBasis}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-bronze/15 pt-3.5 font-mono text-xs">
                    <span className="text-slate-archival">Record ID: {ev.id}</span>
                    <Link
                      href={`/events/${ev.slug}/`}
                      className="inline-flex items-center gap-1.5 text-gold hover:underline"
                    >
                      Open Chronological Dossier
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
