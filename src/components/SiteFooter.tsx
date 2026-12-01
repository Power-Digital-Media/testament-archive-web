import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-bronze/20 bg-bathymetry text-parchment-muted">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-serif text-xl font-semibold tracking-wide text-parchment">
              THE TESTAMENT ARCHIVE
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-parchment-muted">
              An evidence-first historical documentary series investigating the texts,
              inscriptions, excavations, and civic worlds of antiquity—grading every
              historical claim transparently from verified artifacts to explicit unknowns.
            </p>
            <p className="mt-4 font-mono text-xs text-slate-archival">
              Produced by Power Digital Media LLC · Jackson, Mississippi, USA
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-bronze uppercase">
              Archive &amp; Governance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/episodes/before-paul/" className="hover:text-parchment">
                  Episode 01 Production Dossier
                </Link>
              </li>
              <li>
                <Link href="/vault/" className="hover:text-parchment">
                  Cleared Artifact &amp; Papyrus Vault
                </Link>
              </li>
              <li>
                <Link href="/scholars/" className="hover:text-parchment">
                  For Scholars, Museums &amp; Archives
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-parchment">
                  Production Masthead &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-bronze uppercase">
              Official Correspondence Desks
            </h3>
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
            © {new Date().getFullYear()} The Testament Archive · A Production of Power Digital Media LLC.
          </p>
          <p>
            Non-Endorsement Notice: Cited scholarship reflects published academic work and never implies personal endorsement.
          </p>
        </div>
      </div>
    </footer>
  );
}
