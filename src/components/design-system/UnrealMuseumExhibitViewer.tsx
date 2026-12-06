"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ArtifactVitrineInspector } from "@/components/design-system/ArtifactVitrineInspector";
import { TierBadge } from "@/components/design-system/EpistemicBadges";
import type {
  CanonicalArtifact,
  CanonicalMuseumExhibition,
} from "@/lib/archiveRepository";
import { cn } from "@/lib/utils";

export function UnrealMuseumExhibitViewer({
  exhibition,
  artifactsById,
}: {
  exhibition: CanonicalMuseumExhibition;
  artifactsById: Record<string, CanonicalArtifact>;
}) {
  const searchParams = useSearchParams();
  const requestedExhibitId = searchParams.get("exhibit");

  // Default to Canonical Papyrus 46 Exhibit (EXP-GAL03-CASE-01) if no query param is passed!
  const allExhibits = exhibition.galleries.flatMap((g) =>
    g.exhibits.map((ex) => ({ gallery: g, exhibit: ex }))
  );
  const defaultPair =
    allExhibits.find((p) => p.exhibit.exhibitId === requestedExhibitId) ??
    allExhibits.find((p) => p.exhibit.exhibitId === "EXP-GAL03-CASE-01") ??
    allExhibits[0];

  const [activeExhibitId, setActiveExhibitId] = useState<string>(
    defaultPair?.exhibit.exhibitId ?? ""
  );

  useEffect(() => {
    if (
      requestedExhibitId &&
      exhibition.galleries.some((g) =>
        g.exhibits.some((ex) => ex.exhibitId === requestedExhibitId)
      )
    ) {
      setActiveExhibitId(requestedExhibitId);
    }
  }, [requestedExhibitId, exhibition.id]);

  const currentPair =
    allExhibits.find((p) => p.exhibit.exhibitId === activeExhibitId) ?? defaultPair;

  if (!currentPair) return null;

  const { gallery, exhibit } = currentPair;
  const targetArtifact = artifactsById[exhibit.targetRecordId];

  return (
    <div className="space-y-10">
      {/* GALLERY & VITRINE FLOORPLAN SELECTOR */}
      <div className="grid gap-4 lg:grid-cols-3">
        {exhibition.galleries.map((gal) => {
          const isCurrentGal = gal.id === gallery.id;
          return (
            <div
              key={gal.id}
              className={cn(
                "border p-5 transition-colors",
                isCurrentGal
                  ? "border-gold/70 bg-bathymetry"
                  : "border-bronze/25 bg-bathymetry/70"
              )}
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-bronze uppercase">
                <span>Gallery 0{gal.galleryNumber}</span>
                <span>{gal.lightingTemperatureKelvin}K Grazing Light</span>
              </div>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-parchment">
                {gal.title.replace(/^Gallery [IVX]+ — /, "")}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {gal.exhibits.map((ex) => (
                  <button
                    key={ex.exhibitId}
                    type="button"
                    onClick={() => {
                      setActiveExhibitId(ex.exhibitId);
                      if (typeof window !== "undefined") {
                        const nextUrl = new URL(window.location.href);
                        nextUrl.searchParams.set("exhibit", ex.exhibitId);
                        window.history.replaceState(null, "", nextUrl.toString());
                      }
                    }}
                    className={cn(
                      "border px-2.5 py-1.5 text-left font-mono text-[10px] tracking-wider uppercase transition-colors",
                      ex.exhibitId === exhibit.exhibitId
                        ? "border-gold bg-bronze/25 text-gold"
                        : "border-bronze/25 bg-obsidian text-parchment-muted hover:border-bronze/50 hover:text-parchment"
                    )}
                  >
                    Case 0{ex.exhibitNumber} · {ex.targetRecordId.split("-").slice(1, 3).join(" ")}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* CANONICAL UNREAL ENGINE 5.8 VITRINE & CURATORIAL PLAQUE EXPERIENCE (PAPYRUS 46 REFERENCE) */}
      <div className="border border-bronze/45 bg-obsidian">
        {/* TOP ARCHITECTURAL MUSEUM SYNCHRONIZATION BAR */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bronze/25 bg-bathymetry px-3.5 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src="/brand/testament-archive-crest.webp"
              alt="The Testament Archive Crest"
              width={42}
              height={42}
              className="h-9 w-9 shrink-0 object-contain sm:h-10.5 sm:w-10.5"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate font-mono text-[9.5px] tracking-[0.16em] text-bronze uppercase sm:text-[10px] sm:tracking-[0.2em]">
                WebGL Exhibition Vitrine · {exhibition.id}
              </div>
              <div className="font-serif text-base leading-snug font-semibold text-parchment sm:text-xl">
                {gallery.title}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[9.5px] sm:text-[10px]">
            <span className="border border-tier-verified/40 bg-tier-verified/10 px-2.5 py-1 text-tier-verified uppercase sm:px-3 sm:py-1.5">
              AGX 3D VITRINE LIVE
            </span>
            <span className="border border-gold/45 bg-bronze/15 px-2.5 py-1 text-gold uppercase sm:px-3 sm:py-1.5">
              9 WALKABLE 3D WORLDS: LIVE ABOVE
            </span>
          </div>
        </div>

        {/* MAIN 7:5 VITRINE + PLAQUE STAGE */}
        <div className="grid items-start gap-5 p-2.5 sm:gap-8 sm:p-6 lg:grid-cols-12 lg:p-8">
          <div className="min-w-0 lg:col-span-7">
            {targetArtifact && (
              <ArtifactVitrineInspector
                artifact={targetArtifact}
                defaultMode="RAKING_3D"
                initialRakingDeg={exhibit.rakingLightDefaultDeg}
              />
            )}
          </div>

          <aside className="min-w-0 border border-bronze/45 bg-bathymetry p-4 sm:p-8 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bronze/20 pb-3.5">
              <span className="font-mono text-[11px] tracking-wider text-bronze uppercase">
                {exhibit.targetRecordId} · {exhibit.mountType.replace(/_/g, " ")}
              </span>
              <TierBadge tier={exhibit.confidenceLevel} />
            </div>

            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-parchment">
              {exhibit.plaqueHeadline}
            </h2>
            <p className="mt-1.5 font-mono text-xs text-slate-archival">
              {exhibit.holdingInstitution} · {exhibit.accession}
            </p>

            {exhibit.inscriptionOrObjectText &&
              exhibit.originalLanguage !== "Uninscribed" && (
                <div className="mt-5 border border-bronze/25 bg-obsidian p-4">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-bronze uppercase">
                    Original {exhibit.originalLanguage} Text &amp; Translation
                  </div>
                  <p className="mt-2 font-mono text-xs leading-relaxed tracking-wide text-gold">
                    {exhibit.inscriptionOrObjectText.slice(0, 210)}
                    {exhibit.inscriptionOrObjectText.length > 210 ? "…" : ""}
                  </p>
                  <p className="mt-2 font-serif text-base italic text-parchment">
                    “{exhibit.scholarlyTranslation.slice(0, 220)}
                    {exhibit.scholarlyTranslation.length > 220 ? "…" : ""}”
                  </p>
                </div>
              )}

            <p className="mt-4 text-sm leading-relaxed text-parchment-muted">
              {exhibit.plaqueCuratorialNote}
            </p>

            <div className="mt-4 border-l-2 border-bronze pl-3.5 text-xs leading-relaxed text-slate-archival">
              <strong className="text-parchment">
                Authenticity &amp; Architectural Shell Disclosure:
              </strong>{" "}
              {exhibit.authenticityDisclosure} {gallery.architecturalShellDisclosure}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-bronze/20 pt-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-tier-verified">
                <ShieldCheck className="h-3.5 w-3.5" />
                {exhibit.licenseBadge}
              </span>

              <Link
                href={`${exhibit.webResearchRelativePath}?from=museum&exhibit=${exhibit.exhibitId}`}
                className="inline-flex items-center gap-2 border border-gold bg-bronze/20 px-4 py-2.5 font-mono text-xs tracking-wider text-gold uppercase transition-colors hover:bg-bronze/30"
              >
                [R] Open Website Research Dossier
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        {/* BOTTOM SHARED DESIGN & DATA CONTINUITY FOOTER */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-bronze/20 bg-bathymetry px-6 py-3 font-mono text-[10px] text-slate-archival">
          <span className="min-w-0 break-all">
            UNREAL 5.8 SOFT MESH: {exhibit.unrealSoftMeshPath || "2.5D Archival Plate Mount"} ·{" "}
            DATALAYER: {gallery.unrealDataLayer}
          </span>
          <span className="text-gold">
            ONE CANONICAL RECORD ID: {exhibit.targetRecordId}
          </span>
        </div>
      </div>
    </div>
  );
}
