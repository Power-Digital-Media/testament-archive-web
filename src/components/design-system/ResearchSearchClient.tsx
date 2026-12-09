"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Box, Search } from "lucide-react";
import {
  EpistemicCategoryBadge,
  TierBadge,
} from "@/components/design-system/EpistemicBadges";
import type {
  CanonicalArtifact,
  ConfidenceTierId,
  SearchDocument,
} from "@/lib/archiveRepository";
import type { CuratedVisualPlate } from "@/lib/visualCurator";
import { cn } from "@/lib/utils";

const KIND_TABS = [
  { id: "ALL", label: "All Records" },
  { id: "OBJECTS", label: "Artifacts & Papyri" },
  { id: "RESEARCH_CLAIM", label: "Research Claims" },
  { id: "SOURCE", label: "Primary Sources" },
  { id: "PEOPLE_PLACES", label: "People & Places" },
  { id: "SCRIPTURE_TOPICS", label: "Passages & Topics" },
  { id: "EVENT", label: "Chronology" },
] as const;

export function ResearchSearchClient({
  documents,
  featuredArtifacts,
  paulUnknowns,
  visualMap,
}: {
  documents: SearchDocument[];
  featuredArtifacts: CanonicalArtifact[];
  paulUnknowns: string[];
  visualMap?: Record<string, CuratedVisualPlate>;
}) {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [selectedTier, setSelectedTier] = useState<string>("ALL");
  const [only3d, setOnly3d] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q") || params.get("query");
    const tabParam = params.get("tab");
    const tierParam = params.get("tier");
    if (qParam) setQuery(qParam);
    if (tabParam && KIND_TABS.some((t) => t.id === tabParam.toUpperCase())) {
      setActiveTab(tabParam.toUpperCase());
    }
    if (tierParam) setSelectedTier(tierParam.toUpperCase());
  }, []);

  const matchesByQueryAndTier = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    return documents.filter((doc) => {
      if (selectedTier !== "ALL" && doc.tier !== selectedTier) return false;
      if (only3d && !doc.has3d) return false;
      if (tokens.length === 0) return true;
      const hay = `${doc.id} ${doc.title} ${doc.subtitle} ${doc.summary} ${doc.keywords}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [documents, query, selectedTier, only3d]);

  const matches = useMemo(() => {
    return matchesByQueryAndTier.filter((doc) => {
      if (activeTab === "ALL") return true;
      if (activeTab === "OBJECTS") return doc.kind === "ARTIFACT" || doc.kind === "MANUSCRIPT";
      if (activeTab === "PEOPLE_PLACES") return doc.kind === "PERSON" || doc.kind === "PLACE";
      if (activeTab === "SCRIPTURE_TOPICS") return doc.kind === "PASSAGE" || doc.kind === "TOPIC";
      return doc.kind === activeTab;
    });
  }, [matchesByQueryAndTier, activeTab]);

  const countForTab = (tabId: string) =>
    matchesByQueryAndTier.filter((doc) => {
      if (tabId === "ALL") return true;
      if (tabId === "OBJECTS") return doc.kind === "ARTIFACT" || doc.kind === "MANUSCRIPT";
      if (tabId === "PEOPLE_PLACES") return doc.kind === "PERSON" || doc.kind === "PLACE";
      if (tabId === "SCRIPTURE_TOPICS") return doc.kind === "PASSAGE" || doc.kind === "TOPIC";
      return doc.kind === tabId;
    }).length;

  return (
    <div>
      {/* FULL-WIDTH CURATORIAL QUERY BAR (CONCEPT 01) */}
      <div className="border border-bronze/40 bg-bathymetry p-4 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 items-center gap-3">
            <Search className="h-4 w-4 shrink-0 text-gold" />
            <span className="hidden font-mono text-xs tracking-wider text-gold uppercase sm:inline">
              QUERY //
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search inscriptions, Greek terms (skēnopoios, akribeia), museum shelfmarks, figures, or places…"
              aria-label="Search the Testament Archive knowledge base"
              className="w-full bg-transparent font-serif text-xl text-parchment placeholder:text-parchment-muted/55 focus:outline-none sm:text-2xl"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-bronze/20 pt-3 lg:border-t-0 lg:pt-0">
            <label className="flex items-center gap-2 font-mono text-[11px] text-slate-archival">
              <span>TIER:</span>
              <select
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="border border-bronze/30 bg-obsidian px-2.5 py-1.5 font-mono text-[11px] text-gold focus:border-gold focus:outline-none"
              >
                <option value="ALL">All 5 Tiers</option>
                <option value="VERIFIED">Tier I · Verified</option>
                <option value="STRONGLY_SUPPORTED">Tier II · Strongly Supported</option>
                <option value="DEBATED">Tier III · Debated</option>
                <option value="PLAUSIBLE_HYPOTHESIS">Tier IV · Hypothesis</option>
                <option value="UNKNOWN">Tier V · [UNKNOWN]</option>
              </select>
            </label>

            <button
              type="button"
              onClick={() => setOnly3d((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase",
                only3d
                  ? "border-gold bg-bronze/20 text-gold"
                  : "border-bronze/30 bg-obsidian text-parchment-muted hover:text-parchment"
              )}
            >
              <Box className="h-3 w-3" />
              3D Study Available
            </button>

            <span className="border border-gold/50 bg-bronze/15 px-3 py-1.5 font-mono text-[11px] tracking-wider text-gold uppercase">
              {matches.length} Matching Records
            </span>
          </div>
        </div>
      </div>

      {/* QUIET HORIZONTAL COLLECTION FILTER STRIP */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-bronze/20 pb-5">
        <div className="flex flex-wrap gap-2">
          {KIND_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "border px-3.5 py-2 font-mono text-[11px] tracking-wider uppercase transition-colors",
                activeTab === tab.id
                  ? "border-gold bg-bronze/20 text-gold"
                  : "border-bronze/25 bg-bathymetry text-parchment-muted hover:border-bronze/50 hover:text-parchment"
              )}
            >
              {tab.label} ({countForTab(tab.id)})
            </button>
          ))}
        </div>

        <span className="font-mono text-[11px] tracking-wider text-parchment-muted uppercase">
          Sort: <span className="text-gold">Evidentiary Weight</span>
        </span>
      </div>

      {/* ASYMMETRIC EDITORIAL RESULTS + MUSEUM APPARATUS */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Research Dossiers, Primary Sources &amp; Catalog Entries
          </div>

          {matches.length === 0 ? (
            <div className="border border-bronze/25 bg-bathymetry p-8 text-center">
              <p className="font-serif text-2xl text-parchment">
                No verified records match the active filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveTab("ALL");
                  setSelectedTier("ALL");
                  setOnly3d(false);
                }}
                className="mt-4 border border-gold bg-bronze/20 px-4 py-2 font-mono text-xs text-gold uppercase"
              >
                Reset Curatorial Filters
              </button>
            </div>
          ) : (
            matches.slice(0, 32).map((doc) => {
              const plate = visualMap?.[doc.id];
              return (
                <article
                  key={`${doc.kind}-${doc.id}`}
                  className="museum-card-sheen overflow-hidden border border-bronze/25 bg-bathymetry transition-colors hover:border-gold/60"
                >
                  <div className="grid sm:grid-cols-12">
                    {plate && (
                      <Link
                        href={doc.href}
                        className="museum-spotlight-stage group relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-bronze/20 sm:col-span-4 sm:aspect-auto sm:border-r sm:border-b-0"
                      >
                        <img
                          src={plate.imageUrl}
                          alt={plate.alt}
                          width={plate.width}
                          height={plate.height}
                          loading="lazy"
                          className={cn(
                            "h-full w-full transition-transform duration-500 group-hover:scale-105",
                            plate.isSceneCover ? "object-cover" : "object-contain p-3.5"
                          )}
                        />
                        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(7,10,15,0.68)]" />
                      </Link>
                    )}

                    <div className={cn("p-6", plate ? "sm:col-span-8" : "sm:col-span-12")}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider text-bronze uppercase">
                          <span>{doc.kind.replace(/_/g, " ")}</span>
                          <span>·</span>
                          <span className="text-slate-archival">{doc.id}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <EpistemicCategoryBadge category={doc.epistemic} />
                          <TierBadge tier={doc.tier as ConfidenceTierId} />
                        </div>
                      </div>

                      <h2 className="mt-3 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
                        <Link href={doc.href} className="hover:text-gold">
                          {doc.title}
                        </Link>
                      </h2>

                      <p className="mt-1 font-mono text-xs text-slate-archival">
                        {doc.subtitle}
                      </p>

                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-parchment-muted">
                        {doc.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-bronze/15 pt-3.5 font-mono text-xs">
                        <span className="text-slate-archival">
                          {doc.has3d ? "3D Raking-Light Study Available" : doc.dateLabel}
                        </span>
                        <Link
                          href={doc.href}
                          className="inline-flex items-center gap-1.5 text-gold hover:underline"
                        >
                          Open Record Dossier
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* RIGHT CURATORIAL SIDEBAR: FEATURED EXHIBITS & [UNKNOWN] GUARDRAIL LEDGER */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
            Featured Museum Catalog Plates
          </div>

          <div className="space-y-4">
            {featuredArtifacts.slice(0, 3).map((art) => (
              <Link
                key={art.id}
                href={`/artifacts/${art.slug}/`}
                className="grid grid-cols-12 gap-4 border border-bronze/25 bg-bathymetry p-3.5 transition-colors hover:border-gold"
              >
                <div className="col-span-4 flex h-24 items-center justify-center border border-bronze/20 bg-obsidian p-1.5">
                  {art.imageUrl && (
                    <img
                      src={art.imageUrl}
                      alt={art.title}
                      width={art.imageWidth ?? 1200}
                      height={art.imageHeight ?? 1200}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full object-contain"
                    />
                  )}
                </div>
                <div className="col-span-8 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-bronze">
                      {art.dateDisplay.slice(0, 28)}
                    </span>
                    <h3 className="mt-0.5 font-serif text-lg leading-snug font-semibold text-parchment">
                      {art.title}
                    </h3>
                  </div>
                  <span className="mt-2 font-mono text-[10px] text-gold uppercase">
                    Catalog &amp; 3D Study →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="border border-bronze/35 bg-bathymetry p-6">
            <div className="font-mono text-[11px] tracking-[0.2em] text-bronze uppercase">
              Biographical Guardrail Ledger · PER-PAUL-OF-TARSUS
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-parchment">
              Explicitly Stamped [UNKNOWN]
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
              Where surviving first-century evidence is silent, The Testament Archive
              refuses speculative lore:
            </p>
            <ul className="mt-3 space-y-2 font-mono text-[11px] text-slate-archival">
              {paulUnknowns.map((u) => (
                <li key={u}>[UNKNOWN] {u}</li>
              ))}
            </ul>
            <Link
              href="/people/paul-of-tarsus/"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-gold uppercase hover:underline"
            >
              Open Full Saul/Paul Prosopography
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
