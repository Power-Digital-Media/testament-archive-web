import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TierBadge } from "@/components/design-system/EpistemicBadges";
import { MuseumPlateStage } from "@/components/design-system/MuseumPlateStage";
import { ArchiveRepository } from "@/lib/archiveRepository";
import { buildCollectionHubGraph, buildInstitutionalMetadata } from "@/lib/seoSchema";
import { resolvePersonVisual } from "@/lib/visualCurator";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Historical & Biblical Figures — Prosopographical Directory",
  description:
    "Prosopographical dossiers on first-century biblical, Roman, Second Temple Jewish, Nabataean, and ancient historiographical figures—with explicit [UNKNOWN] biographical guardrails.",
  canonicalPath: "/people/",
  ogType: "website",
  keywords: ["biblical historical figures", "Saul of Tarsus", "Joseph Caiaphas", "Pontius Pilate", "King Aretas IV"],
});

export default function PeopleIndexPage() {
  const people = ArchiveRepository.listPeople();
  const places = ArchiveRepository.listPlaces();
  const jsonLd = buildCollectionHubGraph({
    title: "Historical & Biblical Figures — Ancient Prosopography",
    description:
      "Evidence-graded biographical dossiers separating attested ancient history from unattested [UNKNOWN] slots.",
    path: "/people/",
    items: people.map((p) => ({
      name: `${p.canonicalName} (${p.lifespanDisplay})`,
      path: `/people/${p.slug}/`,
    })),
  });

  return (
    <div className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-bronze/25 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              Department B · Ancient Prosopography &amp; Gazetteer
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
              Historical &amp; Biblical Figures
            </h1>
            <p className="mt-4 text-base leading-relaxed text-parchment-muted">
              Strictly separated from our modern academic contributors directory: every
              ancient figure dossier documents attested primary texts, geographical
              horizons, physical-likeness disclaimers, and explicit{" "}
              <span className="font-mono text-xs text-parchment">[UNKNOWN]</span>{" "}
              boundaries where surviving evidence is silent.
            </p>
          </div>

          <Link
            href="/places/"
            className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-5 py-3 font-mono text-xs tracking-wider text-gold uppercase hover:border-gold"
          >
            Browse {places.length} Archaeological Locations
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {people.map((person) => {
            const plate = resolvePersonVisual(person);
            return (
              <article
                key={person.id}
                className="museum-card-sheen flex flex-col justify-between overflow-hidden border border-bronze/25 bg-bathymetry transition-colors hover:border-gold/60"
              >
                <div>
                  {plate && (
                    <MuseumPlateStage
                      plate={plate}
                      href={`/people/${person.slug}/`}
                      aspectClass="aspect-[16/10]"
                      className="border-0 border-b border-bronze/25"
                    />
                  )}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-bronze uppercase">
                        {person.lifespanDisplay}
                      </span>
                      <TierBadge tier={person.confidenceLevel} />
                    </div>

                    <h2 className="mt-3 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
                      <Link href={`/people/${person.slug}/`} className="hover:text-gold">
                        {person.canonicalName}
                      </Link>
                    </h2>

                    <p className="mt-1 font-mono text-xs text-slate-archival">
                      {person.rolesAndTitles.join(" · ")}
                    </p>

                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-parchment-muted">
                      {person.historicalBiography}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-bronze/15 px-6 py-4 font-mono text-xs">
                  <span className="text-slate-archival">
                    {person.explicitUnknowns.length > 0
                      ? `${person.explicitUnknowns.length} [UNKNOWN] Guardrails`
                      : person.id}
                  </span>
                  <Link
                    href={`/people/${person.slug}/`}
                    className="inline-flex items-center gap-1.5 text-gold uppercase hover:underline"
                  >
                    Open Prosopography
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
