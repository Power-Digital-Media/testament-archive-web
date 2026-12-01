"use client";

import { useState } from "react";
import { X, ExternalLink, Shield } from "lucide-react";
import {
  VAULT_ARTIFACTS,
  EPISTEMIC_TIERS,
  type VaultArtifact,
  type VaultCategory,
} from "@/data/archiveData";
import { cn } from "@/lib/utils";

const CATEGORIES: { id: VaultCategory; label: string }[] = [
  { id: "ALL", label: "All Cleared Plates (11)" },
  { id: "PAPYRI", label: "Papyri" },
  { id: "EPIGRAPHY_STONE", label: "Epigraphy & Stone" },
  { id: "NUMISMATICS", label: "Numismatics" },
  { id: "ROMAN_LAW_CRAFT", label: "Roman Law & Craft" },
  { id: "RECONSTRUCTION", label: "3D Studio R&D" },
];

export function VaultBrowser() {
  const [selectedCategory, setSelectedCategory] = useState<VaultCategory>("ALL");
  const [activeArtifact, setActiveArtifact] = useState<VaultArtifact | null>(null);

  const filtered =
    selectedCategory === "ALL"
      ? VAULT_ARTIFACTS
      : VAULT_ARTIFACTS.filter((a) => a.category === selectedCategory);

  const getTierBadge = (tierId: VaultArtifact["epistemicTier"]) => {
    const found = EPISTEMIC_TIERS.find((t) => t.id === tierId);
    return found ?? EPISTEMIC_TIERS[0];
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-bronze/20 pb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={cn(
              "border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
              selectedCategory === cat.id
                ? "border-gold bg-bronze/20 text-gold"
                : "border-bronze/25 bg-bathymetry text-parchment-muted hover:border-bronze/50 hover:text-parchment"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const tier = getTierBadge(item.epistemicTier);
          return (
            <article
              key={item.id}
              className="group flex flex-col border border-bronze/25 bg-bathymetry transition-colors hover:border-bronze/60"
            >
              <button
                type="button"
                onClick={() => setActiveArtifact(item)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian text-left"
                aria-label={`Inspect ${item.title}`}
              >
                <img
                  src={item.imagePath}
                  alt={`${item.title} — ${item.accession}`}
                  className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 border border-bronze/40 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-gold uppercase">
                  {item.licenseBadge}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-bronze">
                    {item.dateLabel}
                  </span>
                  <span
                    className={cn(
                      "border px-2 py-0.5 font-mono text-[10px]",
                      tier.badgeStyle
                    )}
                  >
                    {tier.shortCode}
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-xl font-semibold text-parchment">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-slate-archival">
                  {item.accession}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-parchment-muted">
                  {item.historicalContext}
                </p>

                {item.comparativeDisclosure && (
                  <div className="mt-3 border-l-2 border-gold/60 bg-obsidian/70 px-3 py-2 text-xs leading-relaxed text-parchment-muted">
                    {item.comparativeDisclosure}
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-bronze/15 pt-3.5">
                  <span className="font-mono text-[11px] text-slate-archival">
                    {item.collection.split(",")[0]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveArtifact(item)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-gold hover:underline"
                  >
                    Inspect Plate
                    <ExternalLink className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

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
                  {activeArtifact.accession} · {activeArtifact.dateLabel}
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
                <img
                  src={activeArtifact.imagePath}
                  alt={activeArtifact.title}
                  className="max-h-[62vh] w-auto object-contain"
                />
              </div>

              <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-mono text-xs tracking-wider text-bronze uppercase">
                      Holding Institution
                    </h3>
                    <p className="mt-1 text-sm text-parchment">
                      {activeArtifact.collection}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs tracking-wider text-bronze uppercase">
                      Documentary Significance
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-parchment-muted">
                      {activeArtifact.historicalContext}
                    </p>
                  </div>

                  {activeArtifact.comparativeDisclosure && (
                    <div className="border border-gold/35 bg-obsidian p-3.5 text-xs leading-relaxed text-parchment">
                      {activeArtifact.comparativeDisclosure}
                    </div>
                  )}

                  <div>
                    <h3 className="font-mono text-xs tracking-wider text-bronze uppercase">
                      Episode Integration
                    </h3>
                    <p className="mt-1 font-mono text-xs text-parchment-muted">
                      {activeArtifact.episodeUsage}
                    </p>
                  </div>
                </div>

                <div className="border-t border-bronze/20 pt-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-tier-verified">
                    <Shield className="h-4 w-4" />
                    {activeArtifact.licenseBadge}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-archival">
                    {activeArtifact.attributionLine}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
