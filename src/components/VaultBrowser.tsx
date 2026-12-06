"use client";

import { useState } from "react";
import Link from "next/link";
import { X, ArrowRight, Shield, Box } from "lucide-react";
import {
  AuthenticityBadge,
  TierBadge,
} from "@/components/design-system/EpistemicBadges";
import type { CanonicalArtifact } from "@/lib/archiveRepository";
import { cn } from "@/lib/utils";

type FilterGroup =
  | "ALL"
  | "PAPYRUS_MANUSCRIPT"
  | "EPIGRAPHY_OSSUARY"
  | "COIN"
  | "LAW_CRAFT_TEXTILE"
  | "WITH_3D";

const GROUPS: { id: FilterGroup; label: string }[] = [
  { id: "ALL", label: "All Cataloged Objects" },
  { id: "PAPYRUS_MANUSCRIPT", label: "Papyri & Codices" },
  { id: "EPIGRAPHY_OSSUARY", label: "Epigraphy, Stone & Architecture" },
  { id: "COIN", label: "Numismatics" },
  { id: "LAW_CRAFT_TEXTILE", label: "Roman Law, Craft & Textiles" },
  { id: "WITH_3D", label: "3D Raking-Light Study" },
];

function matchesGroup(item: VaultBrowserItem, g: FilterGroup): boolean {
  if (g === "ALL") return true;
  if (g === "WITH_3D") return item.models3d.length > 0;
  if (g === "PAPYRUS_MANUSCRIPT") return item.artifactClass === "PAPYRUS_MANUSCRIPT";
  if (g === "COIN") return item.artifactClass === "COIN";
  if (g === "EPIGRAPHY_OSSUARY") {
    return ["INSCRIPTION", "OSSUARY_BURIAL", "ARCHITECTURE"].includes(item.artifactClass);
  }
  return ["LEGAL_DIPLOMA_TABLET", "TOOL_IMPLEMENT", "TEXTILE", "TENT_LEATHER_GEAR"].includes(
    item.artifactClass
  );
}

export type VaultBrowserItem = Omit<CanonicalArtifact, "studyDossier">;

export function VaultBrowser({ artifacts }: { artifacts: VaultBrowserItem[] }) {
  const [selectedGroup, setSelectedGroup] = useState<FilterGroup>("ALL");
  const [activeArtifact, setActiveArtifact] = useState<VaultBrowserItem | null>(null);

  const filtered = artifacts.filter((a) => matchesGroup(a, selectedGroup));

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-bronze/20 pb-6">
        {GROUPS.map((grp) => {
          const count = artifacts.filter((a) => matchesGroup(a, grp.id)).length;
          return (
            <button
              key={grp.id}
              type="button"
              onClick={() => setSelectedGroup(grp.id)}
              className={cn(
                "border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
                selectedGroup === grp.id
                  ? "border-gold bg-bronze/20 text-gold"
                  : "border-bronze/25 bg-bathymetry text-parchment-muted hover:border-bronze/50 hover:text-parchment"
              )}
            >
              {grp.label} ({count})
            </button>
          );
        })}
      </div>

      <h2 className="sr-only">Cataloged Archaeological Objects and Manuscripts</h2>

      <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="museum-card-sheen group flex flex-col border border-bronze/25 bg-bathymetry transition-colors hover:border-gold/60"
          >
            <Link
              href={`/artifacts/${item.slug}/`}
              className={cn(
                "museum-spotlight-stage relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden",
                item.id.startsWith("ART-REC-3D-") || item.imageUrl?.includes("ue57-")
                  ? "p-0"
                  : "p-5"
              )}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 z-10 h-2.5 w-2.5 border-t border-l border-gold/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-2 z-10 h-2.5 w-2.5 border-t border-r border-gold/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-2 z-10 h-2.5 w-2.5 border-b border-l border-gold/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-2 z-10 h-2.5 w-2.5 border-r border-b border-gold/55"
              />

              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={`${item.title} — ${item.accession}`}
                  width={item.imageWidth ?? 1200}
                  height={item.imageHeight ?? 900}
                  decoding="async"
                  className={cn(
                    "h-full w-full transition-transform duration-500 group-hover:scale-105",
                    item.id.startsWith("ART-REC-3D-") || item.imageUrl.includes("ue57-")
                      ? "object-cover"
                      : "object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)]"
                  )}
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-5 text-left">
                  <span className="self-start border border-bronze/40 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] text-gold uppercase">
                    Verified Epigraphic / Field Entry
                  </span>
                  <p className="line-clamp-3 font-serif text-lg leading-snug tracking-wide text-gold/90">
                    {item.inscriptionOrObjectText || item.accession}
                  </p>
                  <p className="font-mono text-[10px] leading-relaxed text-slate-archival uppercase">
                    {item.originalLanguage} · External Plate Held
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 shadow-[inset_0_0_38px_rgba(7,10,15,0.72)]"
              />

              <span className="absolute top-3 left-3 z-10 border border-bronze/40 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-gold uppercase">
                {item.licenseBadge.slice(0, 28)}
              </span>

              {item.models3d.length > 0 && (
                <span className="absolute right-3 bottom-3 z-10 inline-flex items-center gap-1 border border-gold/45 bg-obsidian/90 px-2 py-0.5 font-mono text-[9px] text-gold uppercase">
                  <Box className="h-3 w-3" />
                  3D Raking Study
                </span>
              )}
            </Link>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-bronze">
                  {item.dateDisplay.split("(")[0].trim()}
                </span>
                <TierBadge tier={item.confidenceLevel} />
              </div>

              <h3 className="mt-2.5 font-serif text-xl font-semibold text-parchment">
                <Link href={`/artifacts/${item.slug}/`} className="hover:text-gold">
                  {item.title}
                </Link>
              </h3>
              <p className="mt-1 font-mono text-[11px] text-slate-archival">
                {item.accession}
              </p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-parchment-muted">
                {item.whatItDemonstrates}
              </p>

              {item.comparativeContextNote && (
                <div className="mt-3 border-l-2 border-gold/60 bg-obsidian/70 px-3 py-2 text-xs leading-relaxed text-parchment-muted">
                  {item.comparativeContextNote}
                </div>
              )}

              <div className="mt-4 flex items-center justify-between border-t border-bronze/15 pt-3.5">
                <button
                  type="button"
                  onClick={() => setActiveArtifact(item)}
                  className="font-mono text-[11px] text-parchment-muted uppercase hover:text-parchment"
                >
                  Quick Plate View
                </button>
                <Link
                  href={`/artifacts/${item.slug}/`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-gold uppercase hover:underline"
                >
                  Catalog Entry
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* PRESERVED QUICK-INSPECT MODAL + FULL CATALOG BRIDGE */}
      {activeArtifact && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-artifact-title"
          onClick={() => setActiveArtifact(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-bronze/50 bg-bathymetry"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-bronze/20 px-6 py-4">
              <div>
                <p className="font-mono text-xs text-bronze">
                  {activeArtifact.id} · {activeArtifact.accession}
                </p>
                <h2
                  id="modal-artifact-title"
                  className="font-serif text-2xl font-semibold text-parchment"
                >
                  {activeArtifact.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveArtifact(null)}
                className="border border-bronze/30 p-2 text-parchment hover:border-gold hover:text-gold"
                aria-label="Close plate inspector"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-6 p-6 lg:grid-cols-12">
              <div className="flex items-center justify-center border border-bronze/20 bg-obsidian p-4 lg:col-span-7">
                {activeArtifact.imageUrl ? (
                  <img
                    src={activeArtifact.imageUrl}
                    alt={activeArtifact.title}
                    width={activeArtifact.imageWidth ?? 1200}
                    height={activeArtifact.imageHeight ?? 1200}
                    decoding="async"
                    className="max-h-[60vh] w-auto object-contain"
                  />
                ) : (
                  <p className="p-8 text-center text-sm text-parchment-muted">
                    {activeArtifact.imageWithheldNotice}
                  </p>
                )}
              </div>

              <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
                <div className="space-y-4">
                  <AuthenticityBadge
                    authenticityClass={activeArtifact.objectAuthenticityClass}
                  />
                  <div>
                    <h3 className="font-mono text-xs tracking-wider text-bronze uppercase">
                      Holding Institution
                    </h3>
                    <p className="mt-1 text-sm text-parchment">
                      {activeArtifact.holdingInstitution}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs tracking-wider text-bronze uppercase">
                      What This Demonstrates
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-parchment-muted">
                      {activeArtifact.whatItDemonstrates}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-bronze/20 pt-4">
                  <Link
                    href={`/artifacts/${activeArtifact.slug}/`}
                    className="flex items-center justify-between border border-gold bg-bronze/20 px-4 py-3 font-mono text-xs tracking-wider text-gold uppercase hover:bg-bronze/30"
                  >
                    <span>Open Full Catalog &amp; 3D Study</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="flex items-center gap-2 font-mono text-xs text-tier-verified">
                    <Shield className="h-4 w-4" />
                    {activeArtifact.licenseBadge}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
