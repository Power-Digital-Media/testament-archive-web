import type { CuratorialFaqItem } from "@/lib/seoSchema";

export function CuratorialFaqLedger({
  recordId,
  lastVerifiedDate,
  faqs,
}: {
  recordId: string;
  lastVerifiedDate: string;
  faqs: CuratorialFaqItem[];
}) {
  if (faqs.length === 0) return null;

  return (
    <section
      aria-labelledby="curatorial-inquiry-heading"
      className="mt-14 border-t border-bronze/25 pt-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] tracking-[0.2em] text-bronze uppercase">
            Direct Scholarly Reference · Permanent Record {recordId}
          </div>
          <h2
            id="curatorial-inquiry-heading"
            className="mt-2 font-serif text-3xl font-semibold text-parchment"
          >
            Key Historical &amp; Biblical Questions Addressed
          </h2>
        </div>
        <div className="font-mono text-[11px] text-slate-archival uppercase">
          Last Verified: <time dateTime={lastVerifiedDate}>{lastVerifiedDate}</time>
        </div>
      </div>

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {faqs.map((item) => (
          <article
            key={item.question}
            className="border border-bronze/25 bg-bathymetry p-6"
          >
            <h3 className="font-serif text-xl leading-snug font-semibold text-parchment">
              {item.question}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-parchment-muted">
              {item.answer}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
