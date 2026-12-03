"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type ReadingMode = "UNPUNCTUATED" | "JERUSALEM_INFANCY" | "TARSIAN_BOYHOOD";

export function ActsCommaWidget() {
  const [mode, setMode] = useState<ReadingMode>("UNPUNCTUATED");

  return (
    <div className="border border-bronze/30 bg-bathymetry p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bronze/15 pb-5">
        <div>
          <span className="font-mono text-[11px] tracking-[0.2em] text-bronze uppercase">
            Interactive Philological Exhibit · Acts 22:3
          </span>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-parchment">
            The Unpunctuated Greek Syntax Test: Tarsus or Jerusalem?
          </h3>
        </div>
        <span className="border border-tier-debated/40 bg-tier-debated/10 px-3 py-1 font-mono text-xs text-tier-debated">
          TIER III · DEBATED (50/50)
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-parchment-muted">
        First-century Greek majuscule manuscripts lacked commas. Depending on where a reader
        places a single pause in <span className="font-mono text-parchment">Acts 22:3</span>,
        Saul either moved to Jerusalem in early childhood or spent his formative boyhood in
        Hellenistic Tarsus before arriving to study under Gamaliel. Toggle the three views
        below to see how our documentary visualizes scholarly disagreement rather than hiding it:
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode("UNPUNCTUATED")}
          className={cn(
            "border px-3.5 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
            mode === "UNPUNCTUATED"
              ? "border-gold bg-bronze/20 text-gold"
              : "border-bronze/25 bg-obsidian text-parchment-muted hover:text-parchment"
          )}
        >
          1. Continuous 1st-c. Majuscule
        </button>
        <button
          type="button"
          onClick={() => setMode("JERUSALEM_INFANCY")}
          className={cn(
            "border px-3.5 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
            mode === "JERUSALEM_INFANCY"
              ? "border-gold bg-bronze/20 text-gold"
              : "border-bronze/25 bg-obsidian text-parchment-muted hover:text-parchment"
          )}
        >
          2. Reading A: Jerusalem Infancy (van Unnik / Hengel)
        </button>
        <button
          type="button"
          onClick={() => setMode("TARSIAN_BOYHOOD")}
          className={cn(
            "border px-3.5 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
            mode === "TARSIAN_BOYHOOD"
              ? "border-gold bg-bronze/20 text-gold"
              : "border-bronze/25 bg-obsidian text-parchment-muted hover:text-parchment"
          )}
        >
          3. Reading B: Tarsian Boyhood (Haenchen / Porter / Keener)
        </button>
      </div>

      <div className="mt-6 border border-bronze/20 bg-obsidian p-5 sm:p-6">
        {mode === "UNPUNCTUATED" && (
          <div>
            <p className="break-all font-mono text-sm leading-loose tracking-[0.14em] text-parchment sm:text-base">
              ΓΕΓΕΝΝΗΜΕΝΟϹΕΝΤΑΡϹΩΤΗϹΚΙΛΙΚΙΑϹΑΝΑΤΕΘΡΑΜΜΕΝΟϹΔΕΕΝΤΗΠΟΛΕΙΤΑΥΤΗΠΑΡΑΤΟΥϹΠΟΔΑϹΓΑΜΑΛΙΗΛΠΕΠΑΙΔΕΥΜΕΝΟϹ
            </p>
            <p className="mt-4 border-t border-bronze/15 pt-4 text-sm text-parchment-muted">
              <strong className="text-parchment">Manuscript Reality:</strong> Continuous{" "}
              <em>scriptio continua</em> offers three sequential perfect passive participles—
              <span className="font-mono text-gold">γεγεννημένος</span> (born),{" "}
              <span className="font-mono text-gold">ἀνατεθραμμένος</span> (reared/nurtured), and{" "}
              <span className="font-mono text-gold">πεπαιδευμένος</span> (educated)—without
              modern punctuation marks to lock the middle phrase.
            </p>
          </div>
        )}

        {mode === "JERUSALEM_INFANCY" && (
          <div>
            <p className="font-serif text-lg leading-relaxed text-parchment sm:text-xl">
              “Born in Tarsus of Cilicia,{" "}
              <span className="border-b-2 border-gold bg-bronze/15 px-1.5 text-gold">
                yet brought up in this city [Jerusalem],
              </span>{" "}
              educated at the feet of Gamaliel according to the strictness of the ancestral Law.”
            </p>
            <p className="mt-4 border-t border-bronze/15 pt-4 text-sm text-parchment-muted">
              <strong className="text-parchment">Proponents:</strong> W. C. van Unnik (
              <em>Tarsus or Jerusalem</em>, 1962), Martin Hengel (1991), Rainer Riesner.{" "}
              <strong className="text-parchment">Case:</strong> Hellenistic biometric triads
              distinguish birth (<em>gennasthai</em>), early childhood home nurture (
              <em>anatrephesthai</em>), and adolescent schooling (<em>paideuesthai</em>),
              implying Saul's family relocated to Jerusalem while he was still a young child.
            </p>
          </div>
        )}

        {mode === "TARSIAN_BOYHOOD" && (
          <div>
            <p className="font-serif text-lg leading-relaxed text-parchment sm:text-xl">
              “Born in Tarsus of Cilicia—and in this city [Jerusalem]{" "}
              <span className="border-b-2 border-tier-supported bg-tier-supported/10 px-1.5 text-tier-supported">
                brought up at the feet of Gamaliel, educated
              </span>{" "}
              according to the strictness of the ancestral Law.”
            </p>
            <p className="mt-4 border-t border-bronze/15 pt-4 text-sm text-parchment-muted">
              <strong className="text-parchment">Proponents:</strong> Ernst Haenchen, Stanley E.
              Porter, Craig S. Keener (<em>Acts</em> Vol. 3).{" "}
              <strong className="text-parchment">Case:</strong> Reads Lukes parallel balance as
              contrasting native Tarsian origin with adolescent Pharisaic formation in
              Jerusalem—accounting naturally for Paul's effortless urban Koine Greek and
              Septuagintal instincts.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
