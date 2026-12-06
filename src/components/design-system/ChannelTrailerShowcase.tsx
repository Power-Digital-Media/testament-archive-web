"use client";

import { useState } from "react";
import { ExternalLink, Play, ShieldCheck } from "lucide-react";

export const OFFICIAL_YOUTUBE_CHANNEL_URL =
  "https://www.youtube.com/@TheTestamentArchive";
export const OFFICIAL_TRAILER_VIDEO_ID = "2aJBiW4cyPA";
export const OFFICIAL_TRAILER_SHORT_URL = "https://youtu.be/2aJBiW4cyPA";

export function ChannelTrailerShowcase({
  kicker = "Official Channel Trailer · Season 01 Preview (0:55)",
  heading = "Explore the Ancient World — Official Series Introduction",
  compact = false,
}: {
  kicker?: string;
  heading?: string;
  compact?: boolean;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="border border-bronze/35 bg-bathymetry p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bronze/20 pb-4">
        <div className="font-mono text-xs tracking-[0.18em] text-gold uppercase">
          {kicker}
        </div>
        <a
          href={OFFICIAL_YOUTUBE_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-parchment-muted uppercase transition-colors hover:text-gold"
        >
          YouTube · @TheTestamentArchive
          <ExternalLink className="h-3.5 w-3.5 text-gold" />
        </a>
      </div>

      <div
        className={`mt-6 grid items-center gap-8 ${
          compact ? "lg:grid-cols-12" : "lg:grid-cols-12"
        }`}
      >
        {/* 16:9 PRIVACY-ENHANCED VIDEO VITRINE */}
        <div className={compact ? "lg:col-span-7" : "lg:col-span-7"}>
          <div className="relative aspect-video w-full overflow-hidden border border-bronze/40 bg-obsidian shadow-2xl">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${OFFICIAL_TRAILER_VIDEO_ID}?autoplay=1&rel=0`}
                title="The Testament Archive | Explore the Ancient World — Official Channel Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play Official Channel Trailer — The Testament Archive"
                className="group absolute inset-0 flex h-full w-full items-end justify-center pb-11 text-left focus:outline-none"
              >
                <img
                  src={`https://i.ytimg.com/vi/${OFFICIAL_TRAILER_VIDEO_ID}/maxresdefault.jpg`}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.src.includes("hqdefault.jpg")) {
                      img.src = `https://i.ytimg.com/vi/${OFFICIAL_TRAILER_VIDEO_ID}/hqdefault.jpg`;
                    }
                  }}
                  alt="The Testament Archive — Official Channel Trailer Preview"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-90 transition-all duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent" />

                {/* Sculpted Gold Play Trigger positioned cleanly below bust centerpiece */}
                <div className="relative z-10 flex items-center gap-3 border border-gold bg-obsidian/90 px-5 py-2.5 font-mono text-xs tracking-[0.2em] text-gold uppercase shadow-xl transition-colors group-hover:bg-bronze/30">
                  <Play className="h-4 w-4 fill-gold text-gold" />
                  <span>Watch Official Trailer (0:55)</span>
                </div>

                <div className="absolute right-4 bottom-2.5 left-4 z-10 flex items-center justify-between font-mono text-[11px] text-parchment-muted">
                  <span>SEASON 01 · EPISODE 01 PREVIEW</span>
                  <span className="text-gold">HD · 16:9</span>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* EDITORIAL & SCHOLARLY CONTEXT PANEL */}
        <div className="lg:col-span-5">
          <h3 className="font-serif text-2xl leading-snug font-semibold text-parchment sm:text-3xl">
            {heading}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-parchment-muted sm:text-base">
            History is more than the stories we inherit—it is the inscriptions,
            papyri, excavated streets, and primary witnesses that remain. Preview
            our visual and historical approach to the first-century Mediterranean
            world ahead of Episode 01 (<em>Before Paul: The Making of Saul of Tarsus</em>).
          </p>

          <div className="mt-5 border-l-2 border-gold bg-obsidian p-4 text-xs leading-relaxed text-parchment-muted">
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-gold uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              Visual Reconstruction &amp; Evidentiary Standard
            </div>
            <p className="mt-1.5">
              While our short trailer highlights our 3D architectural and
              cinematographic craft, every full episode enforces our five-tier
              evidentiary standard—explicitly distinguishing excavated artifacts
              and primary texts from scholarly debate and historical{" "}
              <span className="font-mono text-parchment">[UNKNOWN]</span> boundaries.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs">
            <a
              href={OFFICIAL_TRAILER_SHORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-gold/60 bg-bronze/15 px-4 py-2.5 text-gold uppercase transition-colors hover:bg-bronze/25"
            >
              Open on YouTube
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={OFFICIAL_YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-parchment-muted uppercase underline decoration-bronze/50 underline-offset-4 hover:text-gold"
            >
              Subscribe on YouTube →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
