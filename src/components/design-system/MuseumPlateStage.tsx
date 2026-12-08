import Link from "next/link";
import type { CuratedVisualPlate } from "@/lib/visualCurator";
import { cn } from "@/lib/utils";

/**
 * Renders an artifact or 3D reconstruction plate inside a warm raking-light
 * museum vitrine with engraved brass corner fiducials and honest provenance badges.
 */
export function MuseumPlateStage({
  plate,
  aspectClass = "aspect-[16/10]",
  href,
  showCaptionBar = false,
  className,
}: {
  plate: CuratedVisualPlate;
  aspectClass?: string;
  href?: string;
  showCaptionBar?: boolean;
  className?: string;
}) {
  const inner = (
    <div
      className={cn(
        "group relative min-w-0 max-w-full overflow-hidden border border-bronze/30 bg-obsidian",
        className
      )}
    >
      <div
        className={cn(
          "museum-spotlight-stage relative flex w-full items-center justify-center overflow-hidden",
          aspectClass,
          plate.isSceneCover ? "p-0" : "p-4 sm:p-5"
        )}
      >
        {/* Brass Corner Fiducials */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 z-10 h-2.5 w-2.5 border-t border-l border-gold/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 z-10 h-2.5 w-2.5 border-t border-r border-gold/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 z-10 h-2.5 w-2.5 border-b border-l border-gold/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-2 z-10 h-2.5 w-2.5 border-r border-b border-gold/60"
        />

        <img
          src={plate.thumbUrl ?? plate.imageUrl}
          srcSet={
            plate.thumbUrl
              ? `${plate.thumbUrl} 560w, ${plate.imageUrl} ${plate.width}w`
              : undefined
          }
          sizes={
            plate.thumbUrl
              ? "(max-width: 640px) 48vw, (max-width: 1024px) 45vw, 320px"
              : undefined
          }
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          loading="lazy"
          decoding="async"
          className={cn(
            "h-full w-full transition-transform duration-500 group-hover:scale-[1.04]",
            plate.isSceneCover
              ? "object-cover"
              : "object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)]"
          )}
        />

        {/* Subtle Dark Edge Vignette so bright museum studio grays blend softly into Obsidian */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_38px_rgba(7,10,15,0.72)]"
        />

        {/* Top-left Provenance Pill */}
        <span className="absolute top-2 left-2 z-10 max-w-[calc(100%-1rem)] truncate border border-bronze/45 bg-obsidian/90 px-1.5 py-0.5 font-mono text-[8px] tracking-wider text-gold uppercase backdrop-blur-xs sm:top-3 sm:left-3 sm:px-2.5 sm:text-[10px]">
          {plate.badge}
        </span>

        {/* Bottom-right Shelfmark (hidden on tiny <sm cards where footer shows accession) */}
        {!showCaptionBar && (
          <span className="absolute right-3 bottom-2.5 z-10 hidden max-w-[78%] truncate border border-bronze/30 bg-obsidian/88 px-2 py-0.5 font-mono text-[10px] text-parchment-muted sm:inline-block">
            {plate.accessionOrRef.slice(0, 34)}
          </span>
        )}
      </div>

      {showCaptionBar && (
        <div className="flex min-w-0 items-center justify-between gap-3 border-t border-bronze/20 bg-obsidian/95 px-3.5 py-2 font-mono text-[11px]">
          <span className="min-w-0 flex-1 truncate text-parchment-muted">
            {plate.caption}
          </span>
          <span className="shrink-0 text-gold uppercase">Plate →</span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block focus:outline-none">
        {inner}
      </Link>
    );
  }
  return inner;
}

/**
 * Engraved Classical Calligraphic / Epigraphic Medallion for primary textual sources
 * or un-photographed inscriptions so cards carry authentic ancient script character.
 */
export function ArchivalScriptEmblem({
  scriptGlyphs,
  kicker,
  label,
  className,
}: {
  scriptGlyphs: string;
  kicker: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "museum-spotlight-stage relative flex flex-col justify-between overflow-hidden border border-bronze/30 p-4",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -bottom-3 select-none font-serif text-6xl tracking-widest text-gold/12 sm:text-7xl"
      >
        {scriptGlyphs}
      </span>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
          {kicker}
        </span>
        <span className="h-1.5 w-1.5 bg-gold/70" />
      </div>
      <div className="mt-3 font-serif text-lg tracking-wide text-parchment/90">
        {scriptGlyphs}
      </div>
      <div className="mt-2 font-mono text-[10px] tracking-wider text-slate-archival uppercase">
        {label}
      </div>
    </div>
  );
}
