import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-bronze/20 bg-bathymetry text-parchment-muted">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-block">
              <img
                src="/brand/testament-archive-seal-full.webp"
                alt="The Testament Archive Official Institutional Seal"
                width={152}
                height={152}
                loading="lazy"
                className="h-36 w-36 object-contain"
              />
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-parchment-muted">
              An evidence-first historical and archaeological research institution
              investigating the texts, inscriptions, excavations, and civic worlds of
              antiquity—uniting our central knowledge base, documentary series, and
              Unreal Engine 5.8 virtual museum.
            </p>
            <p className="mt-4 font-mono text-xs text-slate-archival">
              Produced &amp; Engineered by{" "}
              <a
                href="https://powerdigitalmedia.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline decoration-gold/70 underline-offset-4 hover:decoration-gold"
              >
                Power Digital Media LLC
              </a>{" "}
              · Jackson, Mississippi, USA
            </p>
          </div>

          <div className="min-w-0 lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-bronze uppercase">
              Collections
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/artifacts/" className="hover:text-parchment">
                  Artifact &amp; Papyrus Catalog
                </Link>
              </li>
              <li>
                <Link href="/research/" className="hover:text-parchment">
                  Research Claims &amp; Debates
                </Link>
              </li>
              <li>
                <Link href="/sources/" className="hover:text-parchment">
                  Primary Historical Sources
                </Link>
              </li>
              <li>
                <Link href="/people/" className="hover:text-parchment">
                  Historical &amp; Biblical Figures
                </Link>
              </li>
              <li>
                <Link href="/places/" className="hover:text-parchment">
                  Archaeological Locations
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-bronze uppercase">
              Exploration &amp; Governance
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/museum/" className="hover:text-parchment">
                  Unreal 5.8 Virtual Museum
                </Link>
              </li>
              <li>
                <Link href="/map/" className="hover:text-parchment">
                  Mediterranean GIS Atlas
                </Link>
              </li>
              <li>
                <Link href="/timeline/" className="hover:text-parchment">
                  Chronological Timeline
                </Link>
              </li>
              <li>
                <Link href="/topics/" className="hover:text-parchment">
                  Biblical Passages &amp; Topics
                </Link>
              </li>
              <li>
                <Link href="/episodes/before-paul/" className="hover:text-parchment">
                  Episode 01 Production Dossier
                </Link>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@TheTestamentArchive"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:underline"
                >
                  Official YouTube (@TheTestamentArchive) ↗
                </a>
              </li>
              <li>
                <Link href="/scholars/" className="hover:text-parchment">
                  For Scholars, Museums &amp; Archives
                </Link>
              </li>
              <li>
                <Link href="/support/" className="text-gold hover:underline">
                  Support &amp; Episode Underwriting
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-parchment">
                  Production Masthead &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0 sm:col-span-2 lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-bronze uppercase">
              Official Correspondence Desks
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div>
                <dt className="font-mono text-[11px] text-slate-archival uppercase">
                  Executive Producer
                </dt>
                <dd>
                  <a
                    href="mailto:damein@testamentarchive.org"
                    className="text-parchment hover:text-gold"
                  >
                    damein@testamentarchive.org
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-slate-archival uppercase">
                  Academic &amp; Scholarly Outreach
                </dt>
                <dd>
                  <a
                    href="mailto:outreach@testamentarchive.org"
                    className="text-parchment hover:text-gold"
                  >
                    outreach@testamentarchive.org
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-slate-archival uppercase">
                  Museum &amp; Archival Permissions
                </dt>
                <dd>
                  <a
                    href="mailto:permissions@testamentarchive.org"
                    className="text-parchment hover:text-gold"
                  >
                    permissions@testamentarchive.org
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-bronze/15 pt-6 text-xs text-slate-archival sm:flex-row">
          <p>
            © {new Date().getFullYear()} The Testament Archive · A Production of{" "}
            <a
              href="https://powerdigitalmedia.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-parchment underline decoration-parchment/60 underline-offset-4 hover:text-gold hover:decoration-gold"
            >
              Power Digital Media LLC
            </a>
            .
          </p>
          <p>
            Non-Endorsement Notice: Cited scholarship reflects published academic work and never implies personal endorsement.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-bronze/10 pt-4 font-mono text-[11px] text-slate-archival">
          <span>
            OPEN SCHOLARLY &amp; AI AGENT DISCOVERY FEEDS:
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/llms.txt" className="hover:text-gold">
              llms.txt
            </a>
            <a href="/llms-full.txt" className="hover:text-gold">
              llms-full.txt
            </a>
            <a href="/api-static/ai-citation-graph.json" className="hover:text-gold">
              Schema.org Knowledge Graph
            </a>
            <a href="/feed.xml" className="hover:text-gold">
              Atom Feed
            </a>
            <a href="/sitemap-index.xml" className="hover:text-gold">
              Sitemap Index
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
