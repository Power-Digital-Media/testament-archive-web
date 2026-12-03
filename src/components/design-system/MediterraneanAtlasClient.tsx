"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { TierBadge } from "@/components/design-system/EpistemicBadges";
import type { CanonicalPlace } from "@/lib/archiveRepository";
import { cn } from "@/lib/utils";

const LON_MIN = 29.0;
const LON_MAX = 40.0;
const LAT_MIN = 26.0;
const LAT_MAX = 38.5;
const SVG_W = 1000;
const SVG_H = 680;

function project(lon: number, lat: number): [number, number] {
  const x = ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * SVG_W;
  const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * SVG_H;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

export function MediterraneanAtlasClient({
  places,
  romanRoads,
  hypothesisCorridors,
  attribution,
}: {
  places: CanonicalPlace[];
  romanRoads: number[][][];
  hypothesisCorridors: {
    id: string;
    label: string;
    certainty: string;
    coordinates: number[][];
  }[];
  attribution: string;
}) {
  const [selectedId, setSelectedId] = useState<string>(
    places.find((p) => p.id === "GEO-TARSUS-648789")?.id ?? places[0]?.id ?? ""
  );
  const [showRoads, setShowRoads] = useState(true);
  const [showCorridors, setShowCorridors] = useState(true);
  const [zoom, setZoom] = useState(1);

  const selected = places.find((p) => p.id === selectedId) ?? places[0] ?? null;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* CARTOGRAPHIC STAGE */}
      <div className="border border-bronze/35 bg-bathymetry p-4 sm:p-5 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bronze/20 pb-3.5">
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-bronze uppercase">
            <Compass className="h-4 w-4 text-gold" />
            Eastern Mediterranean, Cilicia, Syria, Judea &amp; Nabataea
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowRoads((v) => !v)}
              className={cn(
                "border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase",
                showRoads
                  ? "border-gold bg-bronze/20 text-gold"
                  : "border-bronze/25 bg-obsidian text-parchment-muted"
              )}
            >
              Roman Roads (Itiner-e)
            </button>
            <button
              type="button"
              onClick={() => setShowCorridors((v) => !v)}
              className={cn(
                "border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase",
                showCorridors
                  ? "border-gold bg-bronze/20 text-gold"
                  : "border-bronze/25 bg-obsidian text-parchment-muted"
              )}
            >
              Dashed Hypothesis Corridors
            </button>
          </div>
        </div>

        <div className="relative my-4 overflow-hidden border border-bronze/20 bg-obsidian">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            style={{ transform: `scale(${zoom})`, transformOrigin: "55% 42%" }}
            className="h-auto w-full transition-transform duration-300 select-none"
            role="img"
            aria-label="Interactive Pleiades Historical Atlas of the Eastern Mediterranean"
          >
            <defs>
              <radialGradient id="bathymetryGlow" cx="48%" cy="44%" r="65%">
                <stop offset="0%" stopColor="#111b27" />
                <stop offset="100%" stopColor="#070a0f" />
              </radialGradient>
            </defs>
            <rect width={SVG_W} height={SVG_H} fill="url(#bathymetryGlow)" />

            {/* Subtle Graticule Lines */}
            {[30, 32, 34, 36, 38].map((lon) => {
              const [x] = project(lon, 32);
              return (
                <g key={`lon-${lon}`}>
                  <line x1={x} y1={0} x2={x} y2={SVG_H} stroke="rgba(200,155,84,0.08)" strokeWidth={1} />
                  <text x={x + 6} y={18} fill="rgba(148,163,184,0.45)" fontSize={10} fontFamily="monospace">
                    {lon}°E
                  </text>
                </g>
              );
            })}
            {[28, 30, 32, 34, 36, 38].map((lat) => {
              const [, y] = project(30, lat);
              return (
                <g key={`lat-${lat}`}>
                  <line x1={0} y1={y} x2={SVG_W} y2={y} stroke="rgba(200,155,84,0.08)" strokeWidth={1} />
                  <text x={10} y={y - 6} fill="rgba(148,163,184,0.45)" fontSize={10} fontFamily="monospace">
                    {lat}°N
                  </text>
                </g>
              );
            })}

            {/* Cleared Itiner-e Roman Roads */}
            {showRoads &&
              romanRoads.map((line, idx) => {
                const pts = line
                  .map(([lon, lat]) => project(lon, lat).join(","))
                  .join(" ");
                return (
                  <polyline
                    key={`rd-${idx}`}
                    points={pts}
                    fill="none"
                    stroke="rgba(200,155,84,0.34)"
                    strokeWidth={1.35}
                  />
                );
              })}

            {/* Dashed Hypothesis Corridors */}
            {showCorridors &&
              hypothesisCorridors.map((cor) => {
                const pts = cor.coordinates
                  .map(([lon, lat]) => project(lon, lat).join(","))
                  .join(" ");
                return (
                  <polyline
                    key={cor.id}
                    points={pts}
                    fill="none"
                    stroke="#e5b45b"
                    strokeWidth={2.2}
                    strokeDasharray="7 6"
                    opacity={0.85}
                  />
                );
              })}

            {/* Verified Pleiades Gazetteer Pins */}
            {places.map((pl) => {
              const [cx, cy] = project(pl.longitude, pl.latitude);
              const active = pl.id === selected?.id;
              return (
                <g
                  key={pl.id}
                  onClick={() => setSelectedId(pl.id)}
                  className="cursor-pointer"
                >
                  {active && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={14}
                      fill="rgba(229,180,91,0.16)"
                      stroke="#e5b45b"
                      strokeWidth={1}
                    />
                  )}
                  <rect
                    x={cx - (active ? 5 : 4)}
                    y={cy - (active ? 5 : 4)}
                    width={active ? 10 : 8}
                    height={active ? 10 : 8}
                    fill={active ? "#e5b45b" : "#0b121b"}
                    stroke={active ? "#ffffff" : "#c89b54"}
                    strokeWidth={1.5}
                  />
                  <text
                    x={cx + 10}
                    y={cy + 4}
                    fill={active ? "#e5b45b" : "#eae2d0"}
                    fontSize={active ? 13 : 11.5}
                    fontFamily="Georgia, serif"
                    fontWeight={active ? "700" : "600"}
                  >
                    {pl.ancientName}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Zoom Controls */}
          <div className="absolute top-3 right-3 flex items-center gap-1 border border-bronze/35 bg-obsidian/92 p-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.3).toFixed(2)))}
              aria-label="Zoom in atlas"
              className="p-1.5 text-parchment-muted hover:text-gold"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, +(z - 0.3).toFixed(2)))}
              aria-label="Zoom out atlas"
              className="p-1.5 text-parchment-muted hover:text-gold"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset atlas zoom"
              className="p-1.5 text-parchment-muted hover:text-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-slate-archival">
          <span>{attribution}</span>
          <span className="text-gold">Dashed Gold = Uncertain Ancient Route Hypotheses</span>
        </div>
      </div>

      {/* CURATORIAL GAZETTEER PLAQUE */}
      <aside className="flex flex-col justify-between border border-bronze/35 bg-bathymetry p-6 lg:col-span-4">
        {selected ? (
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-bronze/20 pb-3.5">
              <span className="font-mono text-[11px] text-bronze uppercase">
                {selected.placeType.replace(/_/g, " ")} · Pleiades {selected.pleiadesId ?? "—"}
              </span>
              <TierBadge tier={selected.coordinateConfidence} />
            </div>

            <h2 className="mt-4 font-serif text-3xl font-semibold text-parchment">
              {selected.ancientName}
            </h2>
            <p className="mt-1 font-mono text-xs text-slate-archival">
              Modern: {selected.modernName}, {selected.modernCountry} ·{" "}
              {selected.latitude.toFixed(3)}°N, {selected.longitude.toFixed(3)}°E
            </p>
            <p className="mt-2 font-mono text-[11px] text-gold">
              {selected.province1stC}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-parchment-muted">
              {selected.archaeologicalSummary}
            </p>

            <div className="mt-4 border-l-2 border-gold bg-obsidian p-3.5 text-xs leading-relaxed text-parchment-muted">
              <strong className="text-parchment">Route &amp; Border Uncertainty:</strong>{" "}
              {selected.routeUncertainty}
            </div>
          </div>
        ) : null}

        {selected && (
          <div className="mt-6 space-y-3 border-t border-bronze/20 pt-4">
            <Link
              href={`/places/${selected.slug}/`}
              className="flex items-center justify-between border border-gold bg-bronze/20 px-4 py-3 font-mono text-xs tracking-wider text-gold uppercase hover:bg-bronze/30"
            >
              <span>Open Site Research Dossier</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
