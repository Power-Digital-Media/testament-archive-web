import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ArtifactVitrineInspector } from "@/components/design-system/ArtifactVitrineInspector";
import { CitationExportDrawer } from "@/components/design-system/CitationExportDrawer";
import { CuratorialFaqLedger } from "@/components/design-system/CuratorialFaqLedger";
import {
  EpistemicCategoryBadge,
  TierBadge,
} from "@/components/design-system/EpistemicBadges";
import { ScholarlyStudyMonograph } from "@/components/design-system/ScholarlyStudyMonograph";
import { ArchiveRepository } from "@/lib/archiveRepository";
import {
  buildArtifactFaqAndGraph,
  buildInstitutionalMetadata,
  extractDossierKeywords,
  extractDossierLeadAbstract,
} from "@/lib/seoSchema";

export function generateStaticParams() {
  return ArchiveRepository.listArtifacts().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artifact = ArchiveRepository.getArtifactBySlug(slug);
  if (!artifact) return { title: "Artifact Not Found" };
  const asOfDate = ArchiveRepository.getAsOfDate();
  return buildInstitutionalMetadata({
    title: `${artifact.title} (${artifact.accession})`,
    fullScholarlyTitle: `${artifact.title} (${artifact.accession}) — ${artifact.holdingInstitution}`,
    description: `${artifact.whatItDemonstrates} (${artifact.holdingInstitution}).`,
    fallbackDescriptions: [
      extractDossierLeadAbstract(artifact.studyDossier),
      artifact.historicalSignificance,
    ],
    canonicalPath: `/artifacts/${artifact.slug}/`,
    recordId: artifact.id,
    section: "Material Culture, Epigraphy & Manuscripts",
    publishedDate: asOfDate,
    modifiedDate: asOfDate,
    keywords: [
      artifact.title,
      artifact.accession,
      artifact.holdingInstitution,
      artifact.originalLanguage,
      artifact.dateDisplay,
      artifact.id,
      ...extractDossierKeywords(artifact.studyDossier),
    ],
  });
}

export default async function ArtifactDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artifact = ArchiveRepository.getArtifactBySlug(slug);
  if (!artifact) notFound();

  const place = ArchiveRepository.getPlaceById(artifact.placeId);
  const period = ArchiveRepository.getPeriodById(artifact.periodId);
  const primarySource = ArchiveRepository.getSourceById(artifact.primarySourceId);
  const linkedPeople = artifact.personLinks
    .map((pl) => ({
      person: ArchiveRepository.getPersonById(pl.personId),
      role: pl.role,
    }))
    .filter((x) => x.person !== null);
  const linkedPassages = artifact.passageLinks
    .map((pl) => ({
      passage: ArchiveRepository.getPassageById(pl.passageId),
      note: pl.note,
    }))
    .filter((x) => x.passage !== null);
  const linkedClaims = artifact.relatedClaimIds
    .map((cid) => ArchiveRepository.getClaimById(cid))
    .filter((x) => x !== null);
  const linkedEpisodes = artifact.episodeIds
    .map((eid) => ArchiveRepository.getEpisodeById(eid))
    .filter((x) => x !== null);

  const asOfDate = ArchiveRepository.getAsOfDate();
  const { faqs, jsonLd } = buildArtifactFaqAndGraph(artifact, asOfDate, {
    place,
    primarySource,
    linkedPeople: linkedPeople
      .map((lp) => lp.person)
      .filter((p): p is NonNullable<typeof p> => p !== null),
    linkedClaims: linkedClaims.filter((c): c is NonNullable<typeof c> => c !== null),
  });

  return (
    <div className="py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* TOP ARCHIVAL BREADCRUMB & CITATION EXPORT BAR (CANONICAL CONCEPT 02) */}
        <div className="flex flex-col justify-between gap-4 border-b border-bronze/20 pb-4 lg:flex-row lg:items-center">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider text-slate-archival uppercase"
          >
            <Link href="/artifacts/" className="hover:text-gold">
              Artifact Vault
            </Link>
            <span>/</span>
            {period && (
              <>
                <Link href="/timeline/" className="hover:text-gold">
                  {period.title}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-parchment">{artifact.id}</span>
          </nav>

          <CitationExportDrawer
            recordId={artifact.id}
            title={artifact.title}
            subtitleOrAccession={artifact.accession}
            urlPath={`/artifacts/${artifact.slug}/`}
          />
        </div>

        {/* UPPER 7:5 VITRINE & CURATORIAL IDENTIFICATION SPLIT */}
        <section className="grid items-start gap-10 border-b border-bronze/25 py-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ArtifactVitrineInspector
              artifact={artifact}
              initialRakingDeg={artifact.museumExhibit?.rakingLightDefaultDeg ?? 26}
            />
          </div>

          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.2em] text-bronze uppercase">
                  {artifact.artifactClass.replace(/_/g, " ")} ·{" "}
                  {artifact.dateDisplay.split("(")[0].trim()}
                </span>
                <div className="flex items-center gap-2">
                  <EpistemicCategoryBadge category={artifact.epistemicCategory} />
                  <TierBadge tier={artifact.confidenceLevel} />
                </div>
              </div>

              <h1 className="mt-4 font-serif text-3xl leading-[1.08] font-semibold text-parchment sm:text-5xl">
                {artifact.title}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-parchment-muted sm:text-base">
                {artifact.discoveryProvenance}
              </p>

              {artifact.comparativeContextNote && (
                <div className="mt-4 border-l-2 border-gold bg-bathymetry px-4 py-3 text-xs leading-relaxed text-parchment">
                  {artifact.comparativeContextNote}
                </div>
              )}

              {/* ORIGINAL-LANGUAGE EPIGRAPHIC & TRANSLATION PANEL */}
              <div className="mt-6 border border-bronze/30 bg-bathymetry p-5">
                <div className="font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
                  {artifact.originalLanguage !== "Uninscribed"
                    ? `Original ${artifact.originalLanguage} Text & Scholarly Translation`
                    : "Physical Object & Structural Description"}
                </div>
                <p className="mt-2.5 font-mono text-sm leading-relaxed tracking-wide text-gold sm:text-base">
                  {artifact.inscriptionOrObjectText}
                </p>
                {artifact.scholarlyTranslation &&
                  !artifact.scholarlyTranslation.startsWith("Not inscribed") && (
                    <p className="mt-2 font-serif text-lg italic text-parchment">
                      “{artifact.scholarlyTranslation}”
                    </p>
                  )}
              </div>

              {/* EXCAVATION, PROVENANCE & DATING DEFINITION LIST */}
              <dl className="mt-6 grid gap-5 border-t border-bronze/20 pt-5 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
                    Holding Collection &amp; Shelfmark
                  </dt>
                  <dd className="mt-1 text-sm leading-snug text-parchment">
                    {artifact.holdingInstitution}
                    <div className="mt-0.5 font-mono text-xs text-slate-archival">
                      {artifact.accession}
                    </div>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
                    Historical Period &amp; Dating
                  </dt>
                  <dd className="mt-1 text-sm leading-snug text-parchment">
                    {artifact.dateDisplay}
                    {period && (
                      <div className="mt-0.5 font-mono text-xs text-slate-archival">
                        {period.title}
                      </div>
                    )}
                  </dd>
                </div>

                {artifact.excavatorAndCampaign && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
                      Excavation &amp; Publication Provenance
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-parchment-muted">
                      {artifact.excavatorAndCampaign}
                    </dd>
                  </div>
                )}

                <div>
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
                    Authenticity &amp; Rights Status
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-parchment-muted">
                    {artifact.authenticityDisclosure}
                  </dd>
                </div>
              </dl>
            </div>

            {/* DIRECT ACCESS TO CORRESPONDING UNREAL 5.8 MUSEUM EXHIBIT */}
            <div className="space-y-2.5 pt-2">
              {artifact.museumExhibit ? (
                <Link
                  href={artifact.museumExhibit.museumDeepLink}
                  className="flex items-center justify-between border border-gold bg-bronze/20 px-5 py-3.5 font-mono text-xs tracking-wider text-gold uppercase transition-colors hover:bg-bronze/30"
                >
                  <span>
                    Inspect in WebGL Museum Vitrine →{" "}
                    {artifact.museumExhibit.galleryTitle.split("—")[0].trim()} ·{" "}
                    {artifact.museumExhibit.exhibitId.split("-").slice(-2).join(" ")}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              ) : (
                <Link
                  href="/museum/world-of-saul/"
                  className="flex items-center justify-between border border-bronze/40 bg-bathymetry px-5 py-3 font-mono text-xs tracking-wider text-parchment uppercase hover:border-gold hover:text-gold"
                >
                  <span>Explore Exhibition 01 in Virtual Museum</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              )}

              <a
                href={artifact.institutionalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-archival hover:text-gold"
              >
                Verify Official Holding Institution Record
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </section>

        {/* THREE-COLUMN CURATORIAL EVIDENTIARY & RELATIONAL LEDGER (CANONICAL CONCEPT 02) */}
        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* 1. WHAT THIS DEMONSTRATES */}
          <div className="border border-bronze/25 border-t-2 border-t-tier-verified bg-bathymetry p-6">
            <div className="font-mono text-[10px] tracking-[0.18em] text-tier-verified uppercase">
              Evidentiary Scope · What This Demonstrates
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
              Verified Historical Anchor
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
              {artifact.whatItDemonstrates}
            </p>
          </div>

          {/* 2. WHAT THIS DOES NOT DEMONSTRATE */}
          <div className="border border-bronze/25 border-t-2 border-t-gold bg-bathymetry p-6">
            <div className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
              Critical Boundary · What This Does Not Demonstrate
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
              Epigraphic &amp; Chronological Limits
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
              {artifact.whatItDoesNotDemonstrate}
            </p>
          </div>

          {/* 3. INTERCONNECTED RESEARCH GRAPH */}
          <div className="border border-bronze/25 bg-bathymetry p-6">
            <div className="font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
              Connected Across the Archive
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-parchment">
              Interlinked Research Graph
            </h2>

            <ul className="mt-4 space-y-2.5 font-mono text-xs text-parchment-muted">
              {linkedPeople.map(
                ({ person, role }) =>
                  person && (
                    <li key={person.id}>
                      → <span className="text-gold">PERSON:</span>{" "}
                      <Link href={`/people/${person.slug}/`} className="hover:underline">
                        {person.canonicalName}
                      </Link>{" "}
                      <span className="text-slate-archival">({role})</span>
                    </li>
                  )
              )}

              {place && (
                <li>
                  → <span className="text-gold">PLACE:</span>{" "}
                  <Link href={`/places/${place.slug}/`} className="hover:underline">
                    {place.ancientName} (Pleiades {place.pleiadesId ?? "Verified"})
                  </Link>
                </li>
              )}

              {linkedPassages.map(
                ({ passage }) =>
                  passage && (
                    <li key={passage.id}>
                      → <span className="text-gold">PASSAGE:</span>{" "}
                      <Link
                        href={`/topics/?passage=${passage.slug}`}
                        className="hover:underline"
                      >
                        {passage.reference}
                      </Link>
                    </li>
                  )
              )}

              {primarySource && (
                <li>
                  → <span className="text-gold">SOURCE:</span>{" "}
                  <Link
                    href={`/sources/${primarySource.slug}/`}
                    className="hover:underline"
                  >
                    {primarySource.authorOrInstitution} ({primarySource.locator})
                  </Link>
                </li>
              )}

              {linkedClaims.slice(0, 3).map(
                (clm) =>
                  clm && (
                    <li key={clm.id}>
                      → <span className="text-gold">CLAIM:</span>{" "}
                      <Link href={`/research/${clm.slug}/`} className="hover:underline">
                        {clm.subject}
                      </Link>
                    </li>
                  )
              )}

              {linkedEpisodes.map(
                (ep) =>
                  ep && (
                    <li key={ep.id}>
                      → <span className="text-gold">EPISODE:</span>{" "}
                      <Link href={`/episodes/${ep.slug}/`} className="hover:underline">
                        {ep.id} · {ep.title}
                      </Link>
                    </li>
                  )
              )}
            </ul>
          </div>
        </section>

        <ScholarlyStudyMonograph
          recordId={artifact.id}
          dossier={artifact.studyDossier}
        />

        <CuratorialFaqLedger
          recordId={artifact.id}
          lastVerifiedDate={asOfDate}
          faqs={faqs}
        />

        {/* ATTRIBUTION & PERMANENT RECORD FOOTER */}
        {artifact.attributionCredit && (
          <div className="mt-8 border border-bronze/20 bg-obsidian px-5 py-3.5 font-mono text-xs text-slate-archival">
            <strong className="text-parchment">Curatorial Credit &amp; Provenance:</strong>{" "}
            {artifact.attributionCredit} · Permanent Record ID: {artifact.id}
            {artifact.legacyIds.length > 0 && (
              <span> (Reconciled Legacy Alias: {artifact.legacyIds.join(", ")})</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
