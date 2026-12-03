import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  buildEpisodeDossierGraph,
  buildInstitutionalMetadata,
} from "@/lib/seoSchema";

export function generateStaticParams() {
  // `/episodes/before-paul/` is served by its preserved static route; generate all other KB episodes dynamically!
  return ArchiveRepository.listEpisodes()
    .filter((ep) => ep.slug !== "before-paul")
    .map((ep) => ({ slug: ep.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ep = ArchiveRepository.getEpisodeBySlug(slug);
  if (!ep) return { title: "Episode Not Found" };
  const asOfDate = ArchiveRepository.getAsOfDate();
  return buildInstitutionalMetadata({
    title: `${ep.id}: ${ep.title} — Production Dossier`,
    fullScholarlyTitle: `${ep.id}: ${ep.title} — Documentary Research & Production Dossier`,
    description: ep.centralQuestion,
    fallbackDescriptions: [ep.narrativePurpose],
    canonicalPath: `/episodes/${ep.slug}/`,
    recordId: ep.id,
    section: "Documentary Production Dossiers",
    publishedDate: asOfDate,
    modifiedDate: asOfDate,
    keywords: [ep.title, ep.id, "biblical documentary"],
  });
}

export default async function EpisodeDynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ep = ArchiveRepository.getEpisodeBySlug(slug);
  if (!ep) notFound();

  const artifacts = ep.artifactIds
    .map((id) => ArchiveRepository.getArtifactById(id))
    .filter((a) => a !== null);
  const places = ep.placeIds
    .map((id) => ArchiveRepository.getPlaceById(id))
    .filter((p) => p !== null);
  const asOfDate = ArchiveRepository.getAsOfDate();
  const epNumMatch = ep.id.match(/E(\d+)/i);
  const episodeNumber = epNumMatch ? parseInt(epNumMatch[1], 10) : 2;
  const jsonLd = buildEpisodeDossierGraph({
    episodeId: ep.id,
    episodeNumber,
    seasonNumber: 1,
    slug: ep.slug,
    title: ep.title,
    description: ep.centralQuestion,
    asOfDate,
    aboutArtifactPaths: artifacts
      .filter((a) => a !== null)
      .map((a) => ({
        name: a.title,
        path: `/artifacts/${a.slug}/`,
      })),
  });

  return (
    <div className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-4xl border-b border-bronze/25 pb-10">
          <div className="inline-flex items-center gap-2 border border-bronze/40 bg-bathymetry px-3 py-1 font-mono text-xs tracking-wider text-gold uppercase">
            {ep.id} · {ep.status.replace(/_/g, " ")}
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-parchment sm:text-5xl">
            {ep.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-parchment-muted sm:text-lg">
            <strong className="text-parchment">Central Historical Question:</strong>{" "}
            {ep.centralQuestion}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
            {ep.narrativePurpose}
          </p>
          <div className="mt-5 border border-gold/40 bg-bronze/10 p-4">
            <div className="font-mono text-[11px] tracking-wider text-gold uppercase">
              Studio Production Status · Film In Active Development · Research Dossier Live Today
            </div>
            <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
              Primary archaeological objects, geographical corridors, and scholarly research
              questions for {ep.id} are indexed below while the documentary broadcast film and
              Unreal Engine 5.8 environments are actively being built.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="font-mono text-xs tracking-[0.2em] text-bronze uppercase">
              Indexed Artifacts &amp; Manuscripts ({artifacts.length})
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {artifacts.map(
                (art) =>
                  art && (
                    <Link
                      key={art.id}
                      href={`/artifacts/${art.slug}/`}
                      className="border border-bronze/25 bg-bathymetry p-5 hover:border-gold"
                    >
                      <div className="font-mono text-[10px] text-gold">
                        {art.accession}
                      </div>
                      <h2 className="mt-1 font-serif text-xl font-semibold text-parchment">
                        {art.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-parchment-muted">
                        {art.whatItDemonstrates}
                      </p>
                    </Link>
                  )
              )}
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-bronze/30 bg-bathymetry p-6">
              <div className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
                Geographical Sites ({places.length})
              </div>
              <ul className="mt-4 space-y-2.5">
                {places.map(
                  (pl) =>
                    pl && (
                      <li key={pl.id}>
                        <Link
                          href={`/places/${pl.slug}/`}
                          className="font-serif text-lg text-parchment hover:text-gold"
                        >
                          → {pl.ancientName} ({pl.modernName})
                        </Link>
                      </li>
                    )
                )}
              </ul>
            </div>

            {ep.outstandingQuestions.length > 0 && (
              <div className="border border-bronze/30 bg-bathymetry p-6">
                <div className="font-mono text-xs tracking-[0.18em] text-gold uppercase">
                  Open Research Questions
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-parchment-muted">
                  {ep.outstandingQuestions.map((q) => (
                    <li key={q} className="border-l-2 border-gold/50 pl-3">
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
