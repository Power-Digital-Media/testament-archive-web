"use client";

import { useState } from "react";
import { ActsCommaWidget } from "@/components/ActsCommaWidget";
import { cn } from "@/lib/utils";

export function PhilologicalExhibit({ widgetKey }: { widgetKey: string }) {
  const [psephonMode, setPsephonMode] = useState<"GREEK" | "LITERAL" | "IDIOM">("GREEK");

  if (widgetKey === "ACTS_22_3_COMMA") {
    return <ActsCommaWidget />;
  }

  if (widgetKey === "ACTS_26_10_PSEPHON") {
    return (
      <div className="border border-bronze/30 bg-bathymetry p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bronze/15 pb-5">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-bronze uppercase">
              Interactive Philological Exhibit · Acts 26:10
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-parchment">
              Katēnegka Psēphon: Sanhedrin Ballot Pebble or Koine Moral-Approval Idiom?
            </h3>
          </div>
          <span className="border border-tier-debated/40 bg-tier-debated/10 px-3 py-1 font-mono text-xs text-tier-debated">
            TIER III · DEBATED
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: "GREEK", label: "1. Koine Greek Text (Acts 26:10)" },
            { id: "LITERAL", label: "2. Reading A: Auxiliary Tribunal Ballot" },
            { id: "IDIOM", label: "3. Reading B: 4 Maccabees 15:26 Idiom" },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setPsephonMode(b.id as "GREEK" | "LITERAL" | "IDIOM")}
              className={cn(
                "border px-3.5 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
                psephonMode === b.id
                  ? "border-gold bg-bronze/20 text-gold"
                  : "border-bronze/25 bg-obsidian text-parchment-muted hover:text-parchment"
              )}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="mt-6 border border-bronze/20 bg-obsidian p-5 sm:p-6">
          {psephonMode === "GREEK" && (
            <div>
              <p className="font-mono text-sm leading-loose tracking-wider text-gold sm:text-base">
                ἀναιρουμένων τε αὐτῶν κατήνεγκα ψῆφον
              </p>
              <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
                Literally: “and when they were being put to death, I cast down a pebble (
                <span className="font-mono text-parchment">psēphon</span>).” Ancient Greek
                jurors voted with black and white pebbles—yet Hellenistic writers also used the
                exact phrase metaphorically.
              </p>
            </div>
          )}
          {psephonMode === "LITERAL" && (
            <p className="text-sm leading-relaxed text-parchment-muted">
              <strong className="text-parchment">Procedural Ballot Reading:</strong> Suggests
              Saul served as a junior assessor or voting member on an ad-hoc priestly or
              synagogue disciplinary council under High Priest Caiaphas—though not necessarily
              holding an elder’s seat on the seventy-one-member Great Sanhedrin.
            </p>
          )}
          {psephonMode === "IDIOM" && (
            <p className="text-sm leading-relaxed text-parchment-muted">
              <strong className="text-parchment">Koine Idiomatic Reading:</strong> First-century
              Jewish Greek text <em>4 Maccabees 15:26</em> uses the identical verb+noun phrase
              where no courtroom exists to mean “casting one’s wholehearted moral endorsement”—matching{" "}
              <span className="font-mono text-parchment">Acts 8:1; 22:20</span> (<em>syneudokōn</em>,
              approving Stephen’s killing).
            </p>
          )}
        </div>
      </div>
    );
  }

  return null;
}
