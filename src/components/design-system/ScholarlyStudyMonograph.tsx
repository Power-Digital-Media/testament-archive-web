import type { ReactNode } from "react";
import Link from "next/link";
import type { CanonicalStudyDossier } from "@/lib/archiveRepository";

interface EntityLinkRule {
  targetRecordId: string;
  href: string;
  phrases: string[];
}

// Ordered longest-phrase-first so multi-word names match cleanly before shorter substrings
const ENTITY_AUTOLINK_RULES: EntityLinkRule[] = [
  {
    targetRecordId: "ART-CAESAREA-PILATE-TIBERIEUM-IAA1961",
    href: "/artifacts/pontius-pilate-tiberieum-inscription/",
    phrases: ["Pontius Pilate inscription", "Pilate Stone", "Tiberieum inscription"],
  },
  {
    targetRecordId: "ART-JERUSALEM-CAIAPHAS-OSSUARY-IAA1990",
    href: "/artifacts/caiaphas-ossuary/",
    phrases: ["Caiaphas ossuary", "Caiaphas family tomb", "Yehosef bar Qayafa"],
  },
  {
    targetRecordId: "ART-JERUSALEM-TEMPLE-SOREG-OGIS598",
    href: "/artifacts/temple-soreg-warning-inscription/",
    phrases: ["Temple Warning Inscription", "Soreg warning inscription", "Soreg inscription"],
  },
  {
    targetRecordId: "ART-JERUSALEM-THEODOTOS-SYNAGOGUE-CIJ1404",
    href: "/artifacts/theodotos-synagogue-inscription/",
    phrases: ["Theodotos inscription", "Theodotos synagogue inscription"],
  },
  {
    targetRecordId: "MS-P46-MICH-6238",
    href: "/artifacts/papyrus-46-2-cor-11-33/",
    phrases: ["Papyrus 46", "P.Mich.inv. 6238"],
  },
  {
    targetRecordId: "ART-DAMASCUS-VIA-RECTA-ARCH",
    href: "/artifacts/damascus-via-recta-roman-arch/",
    phrases: ["Via Recta", "Street Called Straight"],
  },
  {
    targetRecordId: "ART-TARSUS-ROMAN-STREET",
    href: "/artifacts/tarsus-basalt-colonnaded-street/",
    phrases: ["Cumhuriyet Alanı"],
  },
  {
    targetRecordId: "PER-GAMALIEL-ELDER",
    href: "/people/gamaliel-the-elder-rabban-gamaliel-i/",
    phrases: ["Rabban Gamaliel", "Gamaliel the Elder", "Gamaliel"],
  },
  {
    targetRecordId: "PER-CAIAPHAS-JOSEPH",
    href: "/people/joseph-bar-caiaphas/",
    phrases: ["Joseph bar Caiaphas", "High Priest Caiaphas"],
  },
  {
    targetRecordId: "PER-PONTIUS-PILATE",
    href: "/people/pontius-pilate/",
    phrases: ["Pontius Pilate"],
  },
  {
    targetRecordId: "PER-ARETAS-IV",
    href: "/people/king-aretas-iv-philopatris/",
    phrases: ["King Aretas IV", "Aretas IV"],
  },
  {
    targetRecordId: "PER-PAUL-OF-TARSUS",
    href: "/people/paul-of-tarsus/",
    phrases: ["Saul of Tarsus", "Apostle Paul"],
  },
  {
    targetRecordId: "PER-FLAVIUS-JOSEPHUS",
    href: "/people/flavius-josephus-yosef-ben-matityahu/",
    phrases: ["Flavius Josephus"],
  },
  {
    targetRecordId: "PER-JOHN-CHRYSOSTOM",
    href: "/people/john-chrysostom-of-antioch/",
    phrases: ["John Chrysostom"],
  },
  {
    targetRecordId: "PER-STRABO-AMASEIA",
    href: "/people/strabo-of-amaseia/",
    phrases: ["Strabo of Amaseia"],
  },
  {
    targetRecordId: "GEO-CAESAREA-MARITIMA-678401",
    href: "/places/caesarea-maritima-stratonos-pyrgos-caesarea/",
    phrases: ["Caesarea Maritima"],
  },
  {
    targetRecordId: "GEO-ANTIOCH-658381",
    href: "/places/antiocheia-epi-daphnei-syrian-antioch-antakya-hatay-province/",
    phrases: ["Syrian Antioch"],
  },
  {
    targetRecordId: "GEO-CILICIAN-GATES-648670",
    href: "/places/kilikiai-pylai-pylae-ciliciae-cilician-gates-g-lek-bo-az-taurus-mountains-mersin/",
    phrases: ["Cilician Gates"],
  },
  {
    targetRecordId: "GEO-HEGRA-MADAIN-SALIH",
    href: "/places/hegra-hijra-mada-in-salih-al-ula/",
    phrases: ["Mada'in Salih", "Hegra"],
  },
  {
    targetRecordId: "TOP-ACTS-22-3-COMMA-AND-GAMALIEL",
    href: "/topics/the-acts-22-3-majuscule-syntax-test-gamaliel-s-pharisaic-akribeia/",
    phrases: ["Acts 22:3"],
  },
  {
    targetRecordId: "TOP-DUAL-NAME-SAULOS-HO-KAI-PAULOS",
    href: "/topics/saul-and-paul-roman-dual-naming-vs-the-damascus-name-change-myth/",
    phrases: ["Saulos ho kai Paulos", "ho kai", "Acts 13:9"],
  },
  {
    targetRecordId: "TOP-SKENOPOIOS-LEATHERCRAFT-AND-PURITY",
    href: "/topics/sk-nopoios-portable-leather-tentmaking-second-temple-ritual-purity/",
    phrases: ["skēnopoios"],
  },
  {
    targetRecordId: "GEO-TARSUS-648789",
    href: "/places/tarsos-antiochia-ad-cydnum-tarsus-tarsus-mersin-province/",
    phrases: ["Tarsus in Cilicia", "city of Tarsus"],
  },
  {
    targetRecordId: "GEO-PETRA-697725",
    href: "/places/reqem-petra-wadi-musa-petra/",
    phrases: ["Petra"],
  },
];

function escapeRegex(lit: string): string {
  return lit.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderParagraphWithEntityLinks(
  text: string,
  currentRecordId: string,
  linkedTargets: Set<string>,
  maxLinksPerMonograph: number = 7
): ReactNode[] {
  if (linkedTargets.size >= maxLinksPerMonograph) return [text];

  const activeRules = ENTITY_AUTOLINK_RULES.filter(
    (r) => r.targetRecordId !== currentRecordId && !linkedTargets.has(r.targetRecordId)
  );
  if (activeRules.length === 0) return [text];

  const phraseToRule = new Map<string, EntityLinkRule>();
  const allPhrases: string[] = [];
  for (const rule of activeRules) {
    for (const ph of rule.phrases) {
      phraseToRule.set(ph.toLowerCase(), rule);
      allPhrases.push(ph);
    }
  }
  allPhrases.sort((a, b) => b.length - a.length);
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}])(${allPhrases.map(escapeRegex).join("|")})(?![\\p{L}\\p{N}])`,
    "giu"
  );

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = pattern.exec(text)) !== null) {
    const matchedText = match[0];
    const rule = phraseToRule.get(matchedText.toLowerCase());
    if (
      !rule ||
      linkedTargets.has(rule.targetRecordId) ||
      linkedTargets.size >= maxLinksPerMonograph
    ) {
      continue;
    }
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    linkedTargets.add(rule.targetRecordId);
    nodes.push(
      <Link
        key={`el-${rule.targetRecordId}-${keyCounter++}`}
        href={rule.href}
        className="text-parchment underline decoration-bronze/65 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
      >
        {matchedText}
      </Link>
    );
    lastIndex = match.index + matchedText.length;
  }

  if (nodes.length === 0) return [text];
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function estimateReadingMinutes(dossier: CanonicalStudyDossier): number {
  let words = 0;
  for (const s of dossier.studySections) {
    words += s.heading.split(/\s+/).length;
    for (const p of s.paragraphs) words += p.split(/\s+/).length;
  }
  for (const l of dossier.lexicalNotes) {
    words += l.analysis.split(/\s+/).length + 6;
  }
  for (const w of dossier.primaryWitnesses) {
    words += w.englishTranslation.split(/\s+/).length + w.studyNote.split(/\s+/).length;
  }
  return Math.max(3, Math.round(words / 210));
}

export function ScholarlyStudyMonograph({
  recordId,
  dossier,
}: {
  recordId: string;
  dossier?: CanonicalStudyDossier | null;
}) {
  if (!dossier || dossier.studySections.length === 0) return null;

  const readMins = estimateReadingMinutes(dossier);
  const linkedTargets = new Set<string>();

  return (
    <section
      aria-labelledby={`study-monograph-heading-${recordId}`}
      className="mt-14 border-t border-bronze/30 pt-12"
    >
      {/* MONOGRAPH MASTHEAD & JUMP-LINK INDEX BAR */}
      <div className="border border-bronze/35 bg-bathymetry p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bronze/20 pb-4">
          <div className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase">
            Scholarly Study Monograph · Record {recordId}
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-archival uppercase">
            <span>Est. Study Time: {readMins} Min</span>
            <span>·</span>
            <Link
              href="/scholars/"
              className="text-gold underline decoration-gold/65 underline-offset-4 hover:decoration-gold"
            >
              5-Tier Epistemic Charter
            </Link>
          </div>
        </div>

        <h2
          id={`study-monograph-heading-${recordId}`}
          className="mt-4 font-serif text-3xl font-semibold text-parchment sm:text-4xl"
        >
          In-Depth Historical, Archaeological &amp; Biblical Analysis
        </h2>

        <nav
          aria-label="Study Monograph Sections"
          className="mt-5 flex flex-wrap gap-2 pt-1 font-mono text-[11px]"
        >
          {dossier.studySections.map((sec, idx) => (
            <a
              key={sec.kicker}
              href={`#study-sec-${idx + 1}`}
              className="border border-bronze/30 bg-obsidian px-3 py-1.5 text-parchment-muted transition-colors hover:border-gold hover:text-gold"
            >
              {sec.kicker.split("·")[0]?.trim() || `0${idx + 1}`} ·{" "}
              {sec.kicker.split("·")[1]?.trim() || sec.heading.slice(0, 28)}
            </a>
          ))}
          {dossier.lexicalNotes.length > 0 && (
            <a
              href="#study-lexical-apparatus"
              className="border border-bronze/30 bg-obsidian px-3 py-1.5 text-parchment-muted transition-colors hover:border-gold hover:text-gold"
            >
              Lexical &amp; Technical Apparatus ({dossier.lexicalNotes.length})
            </a>
          )}
          {dossier.primaryWitnesses.length > 0 && (
            <a
              href="#study-primary-witnesses"
              className="border border-bronze/30 bg-obsidian px-3 py-1.5 text-parchment-muted transition-colors hover:border-gold hover:text-gold"
            >
              Primary Ancient Witnesses ({dossier.primaryWitnesses.length})
            </a>
          )}
          {dossier.bibliography.length > 0 && (
            <a
              href="#study-bibliography"
              className="border border-bronze/30 bg-obsidian px-3 py-1.5 text-parchment-muted transition-colors hover:border-gold hover:text-gold"
            >
              Bibliography ({dossier.bibliography.length})
            </a>
          )}
        </nav>
      </div>

      {/* LONG-FORM EDITORIAL STUDY SECTIONS */}
      <div className="mt-10 space-y-10">
        {dossier.studySections.map((sec, idx) => (
          <article
            key={sec.heading}
            id={`study-sec-${idx + 1}`}
            className="museum-card-sheen relative scroll-mt-24 overflow-hidden border border-bronze/25 bg-bathymetry/75 p-6 sm:p-9"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-5 select-none font-serif text-6xl font-semibold text-gold/8 sm:text-7xl"
            >
              0{idx + 1}
            </span>
            <div className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase">
              {sec.kicker}
            </div>
            <h3 className="mt-2 max-w-3xl font-serif text-2xl leading-snug font-semibold text-parchment sm:text-3xl">
              {sec.heading}
            </h3>
            <div className="mt-5 max-w-4xl space-y-4 text-[15.5px] leading-[1.82] text-parchment-muted sm:text-base">
              {sec.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className={idx === 0 && pIdx === 0 ? "editorial-dropcap" : undefined}
                >
                  {renderParagraphWithEntityLinks(para, recordId, linkedTargets)}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* LEXICAL, PALEOGRAPHIC & TECHNICAL APPARATUS */}
      {dossier.lexicalNotes.length > 0 && (
        <div
          id="study-lexical-apparatus"
          className="mt-12 scroll-mt-24 border border-bronze/35 bg-bathymetry p-6 sm:p-8"
        >
          <div className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase">
            Philological, Epigraphic &amp; Technical Apparatus
          </div>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
            Key Original-Language Terms &amp; Material Features
          </h3>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {dossier.lexicalNotes.map((item) => (
              <div
                key={`${item.termOriginal}-${item.gloss}`}
                className="border border-bronze/25 bg-obsidian p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-bronze/15 pb-2.5">
                  <span className="font-mono text-sm font-medium text-gold break-words">
                    {item.termOriginal}
                  </span>
                  <span className="font-mono text-xs text-bronze italic">
                    “{item.gloss}”
                  </span>
                </div>
                {item.transliteration &&
                  item.transliteration.toLowerCase() !==
                    item.termOriginal.toLowerCase() && (
                    <div className="mt-1.5 font-mono text-[11px] text-slate-archival">
                      Transliteration: {item.transliteration}
                    </div>
                  )}
                <p className="mt-2.5 text-sm leading-relaxed text-parchment-muted">
                  {item.analysis}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SIDE-BY-SIDE PRIMARY ANCIENT & BIBLICAL WITNESSES */}
      {dossier.primaryWitnesses.length > 0 && (
        <div
          id="study-primary-witnesses"
          className="mt-12 scroll-mt-24 border border-bronze/35 bg-bathymetry p-6 sm:p-8"
        >
          <div className="font-mono text-[11px] tracking-[0.2em] text-tier-verified uppercase">
            Side-by-Side Primary Textual &amp; Scriptural Witnesses
          </div>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
            Ancient Sources &amp; Biblical Passages for Direct Comparison
          </h3>

          <div className="mt-6 space-y-5">
            {dossier.primaryWitnesses.map((wit) => (
              <blockquote
                key={wit.sourceLabel}
                className="border border-bronze/25 border-l-2 border-l-gold bg-obsidian p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bronze/15 pb-3">
                  <cite className="font-serif text-xl font-semibold not-italic text-parchment">
                    {wit.sourceLabel}
                  </cite>
                  <span className="font-mono text-[11px] text-bronze uppercase">
                    {wit.dateAndLanguage}
                  </span>
                </div>

                {wit.originalText && (
                  <p className="mt-4 font-mono text-xs leading-relaxed text-gold sm:text-sm break-words">
                    {wit.originalText}
                  </p>
                )}

                <p className="mt-3 font-serif text-lg leading-relaxed italic text-parchment sm:text-xl">
                  “{wit.englishTranslation}”
                </p>

                <p className="mt-3 border-t border-bronze/15 pt-3 text-xs leading-relaxed text-parchment-muted sm:text-sm">
                  <strong className="font-mono text-[11px] text-bronze uppercase">
                    Evidentiary Note:
                  </strong>{" "}
                  {wit.studyNote}
                </p>
              </blockquote>
            ))}
          </div>
        </div>
      )}

      {/* FURTHER STUDY & CRITICAL BIBLIOGRAPHY */}
      {dossier.bibliography.length > 0 && (
        <div
          id="study-bibliography"
          className="mt-12 scroll-mt-24 border border-bronze/25 bg-obsidian p-6 sm:p-8"
        >
          <div className="font-mono text-[11px] tracking-[0.2em] text-bronze uppercase">
            Critical Editions, Excavation Reports &amp; Secondary Scholarship
          </div>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-parchment">
            Bibliography for Further Study
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-parchment-muted">
            {dossier.bibliography.map((entry, idx) => (
              <li
                key={idx}
                className="border-l border-bronze/30 pl-4 font-sans text-xs sm:text-sm"
              >
                {entry}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
