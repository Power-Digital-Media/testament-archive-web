"use client";

import { useState } from "react";
import { Check, Copy, Quote, X } from "lucide-react";
import { cn } from "@/lib/utils";

type CiteStyle = "sbl" | "chicago" | "bibtex";

function buildAcademicCitations(params: {
  id: string;
  title: string;
  subtitleOrAccession?: string;
  urlPath: string;
}) {
  const fullUrl = `https://testamentarchive.org${params.urlPath}`;
  const year = "2026";
  const sub = params.subtitleOrAccession ? ` (${params.subtitleOrAccession})` : "";
  return {
    sbl: `The Testament Archive, “${params.title}${sub},” Record ${params.id}, ${year}, ${fullUrl}.`,
    chicago: `The Testament Archive. “${params.title}${sub}.” Permanent Archive Record ${params.id}. Last verified December ${year}. ${fullUrl}.`,
    bibtex: `@misc{testamentarchive_${params.id.toLowerCase().replace(/[^a-z0-9]+/g, "_")},\n  author = {{The Testament Archive}},\n  title = {${params.title}${sub}},\n  note = {Permanent Record ID: ${params.id}},\n  year = {${year}},\n  url = {${fullUrl}}\n}`,
  };
}

export function CitationExportDrawer({
  recordId,
  title,
  subtitleOrAccession,
  urlPath,
}: {
  recordId: string;
  title: string;
  subtitleOrAccession?: string;
  urlPath: string;
}) {
  const [open, setOpen] = useState(false);
  const [style, setStyle] = useState<CiteStyle>("sbl");
  const [copied, setCopied] = useState(false);

  const citations = buildAcademicCitations({
    id: recordId,
    title,
    subtitleOrAccession,
    urlPath,
  });

  const handleCopy = async () => {
    await navigator.clipboard.writeText(citations[style]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 border border-bronze/35 bg-bathymetry px-3 py-1.5 font-mono text-[11px] tracking-wider text-gold uppercase transition-colors hover:border-gold"
      >
        <Quote className="h-3.5 w-3.5" />
        Cite Record (SBL · Chicago · BibTeX)
      </button>

      {open && (
        <div className="mt-3 border border-bronze/45 bg-bathymetry p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bronze/20 pb-3">
            <div className="font-mono text-xs text-bronze uppercase">
              Permanent Record ID: <span className="text-parchment">{recordId}</span>
            </div>
            <div className="flex items-center gap-2">
              {(["sbl", "chicago", "bibtex"] as CiteStyle[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStyle(st)}
                  className={cn(
                    "border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase",
                    style === st
                      ? "border-gold bg-bronze/20 text-gold"
                      : "border-bronze/25 bg-obsidian text-parchment-muted hover:text-parchment"
                  )}
                >
                  {st === "sbl" ? "SBL 2nd Ed." : st === "chicago" ? "Chicago 17th" : "BibTeX"}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close citation drawer"
                className="border border-bronze/25 p-1 text-parchment-muted hover:text-parchment"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <pre className="mt-3 overflow-x-auto border border-bronze/20 bg-obsidian p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-parchment">
            {citations[style]}
          </pre>

          <div className="mt-3 flex items-center justify-between">
            <span className="font-mono text-[11px] text-slate-archival">
              URI: https://testamentarchive.org{urlPath}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 border border-gold bg-bronze/20 px-3.5 py-1.5 font-mono text-[11px] text-gold uppercase hover:bg-bronze/30"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy Citation"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
