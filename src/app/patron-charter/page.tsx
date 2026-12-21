"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";

function CharterRenderer() {
  const params = useSearchParams();
  const rawName = (params.get("name") || "").trim();
  const recipientName = rawName || "Founding Archive Patron";
  const edition = params.get("edition") || "gold_archivist";
  const registryNo = (params.get("id") || "").trim() || (edition === "bronze_monthly_reader" ? "TA-S01-MF-2026" : "TA-S01-FA-2026");
  const inscribedDate =
    (params.get("date") || "").trim() ||
    new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }).toUpperCase();

  const isBronze = edition === "bronze_monthly_reader";
  const primaryMetal = isBronze ? "#A8742A" : "#B8862D";
  const brightMetal = isBronze ? "#D6A35C" : "#E5B45B";
  const deepMetal = isBronze ? "#6E4816" : "#7A5310";

  let docTitle = "Charter of Founding Patronage";
  let tierRubric = "TIER III  ·  FOUNDING ARCHIVIST";
  let inscriptionVal = "EPISODE I 4K CREDITS & ARCHIVE ROLL";
  let citationNode = (
    <>
      is permanently inscribed in the archival registry of <em>The Testament Archive</em> as an inaugural{" "}
      <strong>Founding Archivist</strong> for{" "}
      <strong>
        Season One, Episode One (<em>“Before Paul: The Making of Saul of Tarsus”</em>)
      </strong>
      —directly underwriting open-access primary-source scholarship, museum epigraphic and manuscript permissions,
      visiting academic honorariums, and three-dimensional reconstructions of the first-century world, with permanent
      recognition in the 4K broadcast end credits and Founding Patrons Roll.
    </>
  );

  if (edition === "gold_monthly_fellow") {
    docTitle = "Charter of Season One Fellowship";
    tierRubric = "SEASON 01  ·  MONTHLY RESEARCH FELLOW";
    inscriptionVal = "SEASON 01 4K CREDITS & ARCHIVE ROLL";
    citationNode = (
      <>
        is permanently inscribed in the archival registry of <em>The Testament Archive</em> as a{" "}
        <strong>Season One Monthly Research Fellow</strong>—providing sustained monthly underwriting for primary-source
        historical research, archaeological photography permissions, companion study guides, and three-dimensional
        reconstructions, with permanent Founding Patron recognition across Season One.
      </>
    );
  } else if (isBronze) {
    docTitle = "Certificate of Open-Access Fellowship";
    tierRubric = "MONTHLY PATRON  ·  STUDY GUIDE FELLOWSHIP";
    inscriptionVal = "OPEN-ACCESS STUDY GUIDE FELLOWSHIP";
    citationNode = (
      <>
        is recognized in the fellowship registry of <em>The Testament Archive</em> as a{" "}
        <strong>Monthly Open-Access Study Guide Patron</strong>—providing sustained monthly support that keeps every
        primary-source historical dossier, companion study guide, and interactive three-dimensional reconstruction
        freely accessible without paywalls to students, pastors, and small groups worldwide.
      </>
    );
  }

  const namePt = recipientName.length <= 18 ? "44pt" : recipientName.length <= 28 ? "36pt" : "29pt";
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (!wrapRef.current) return;
      const avail = wrapRef.current.clientWidth;
      setScale(avail < 1056 ? Math.max(0.32, avail / 1056) : 1);
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <div className="min-h-screen bg-[#070A0F] py-10 px-4 print:p-0 print:min-h-0">
      <link
        href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Great+Vibes&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @media print {
          @page { size: letter landscape; margin: 0; }
          header, footer, nav, .no-print { display: none !important; }
          body { background: #070A0F !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .charter-scale-outer { height: auto !important; overflow: visible !important; }
          .charter-print-shell { transform: none !important; width: 11in !important; height: 8.5in !important; margin: 0 !important; box-shadow: none !important; }
        }
      `}</style>

      <div className="no-print mx-auto mb-6 flex max-w-[1056px] flex-wrap items-center justify-between gap-4 border border-bronze/30 bg-[#0B121B] px-5 py-3.5">
        <Link
          href="/support/#founding-patrons-roll"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-parchment-muted uppercase hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          Founding Patrons Ledger
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-xs text-parchment-muted sm:inline">
            US Letter Landscape (11&quot; &times; 8.5&quot;) &middot; Select &ldquo;Save as PDF&rdquo;
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 border border-gold bg-gold px-4 py-2 font-mono text-xs font-bold tracking-widest text-[#070A0F] uppercase transition hover:bg-gold/90"
          >
            <Printer className="h-4 w-4" />
            Save / Print Official PDF
          </button>
        </div>
      </div>

      <div
        ref={wrapRef}
        className="charter-scale-outer mx-auto max-w-[1056px] overflow-hidden"
        style={{ height: `${Math.round(816 * scale)}px` }}
      >
        <div
          className="charter-print-shell mx-auto flex shadow-2xl"
          style={{
            width: "1056px",
            height: "816px",
            padding: "29px",
            transform: scale < 1 ? `scale(${scale})` : undefined,
            transformOrigin: "top left",
            background: "radial-gradient(circle at 50% 45%, #0D131D 0%, #06080D 100%)",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
          }}
        >
          <div
            className="relative flex flex-1 flex-col items-center justify-between text-center"
            style={{
              background: "radial-gradient(ellipse at 50% 38%, #FBF8F1 0%, #F5EFE2 68%, #ECE3D0 100%)",
              border: `2px solid ${brightMetal}`,
              boxShadow: `inset 0 0 0 5px #F6F0E4, inset 0 0 0 6.5px ${primaryMetal}, inset 0 0 0 11px #F6F0E4, inset 0 0 0 12px rgba(184,134,45,0.42)`,
              padding: "31px 58px 32px 58px",
            }}
          >
            <div style={{ position: "absolute", top: 18, left: 18, width: 34, height: 34, borderTop: `2.5px solid ${deepMetal}`, borderLeft: `2.5px solid ${deepMetal}` }} />
            <div style={{ position: "absolute", top: 18, right: 18, width: 34, height: 34, borderTop: `2.5px solid ${deepMetal}`, borderRight: `2.5px solid ${deepMetal}` }} />
            <div style={{ position: "absolute", bottom: 18, left: 18, width: 34, height: 34, borderBottom: `2.5px solid ${deepMetal}`, borderLeft: `2.5px solid ${deepMetal}` }} />
            <div style={{ position: "absolute", bottom: 18, right: 18, width: 34, height: 34, borderBottom: `2.5px solid ${deepMetal}`, borderRight: `2.5px solid ${deepMetal}` }} />

            <div className="flex w-full flex-col items-center">
              <div className="mb-2.5 flex items-center justify-center gap-5">
                <div style={{ width: 155, height: 1, background: `linear-gradient(90deg, transparent 0%, ${primaryMetal} 50%, ${deepMetal} 100%)` }} />
                <div
                  className="flex items-center justify-center overflow-hidden rounded-full"
                  style={{
                    width: 96,
                    height: 96,
                    background: "#05070B",
                    border: `2.5px solid ${brightMetal}`,
                    boxShadow: `0 0 0 3px #F7F2E7, 0 0 0 4.5px ${primaryMetal}, 0 8px 20px rgba(7,10,15,0.22)`,
                  }}
                >
                  <img
                    src="/brand/email-crest-obsidian.png"
                    alt="The Testament Archive Official Crest"
                    style={{ width: 88, height: 88, objectFit: "cover", borderRadius: "50%" }}
                  />
                </div>
                <div style={{ width: 155, height: 1, background: `linear-gradient(90deg, ${deepMetal} 0%, ${primaryMetal} 50%, transparent 100%)` }} />
              </div>
              <div
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontSize: "8.6pt",
                  fontWeight: 600,
                  letterSpacing: "0.26em",
                  color: deepMetal,
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                The Testament Archive &nbsp;&middot;&nbsp; Open-Access Historical &amp; Archaeological Institution
              </div>
              <h1
                style={{
                  fontFamily: "'Cinzel', 'Cormorant Garamond', Georgia, serif",
                  fontSize: "27pt",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  color: "#11151E",
                  lineHeight: 1.08,
                }}
              >
                {docTitle}
              </h1>
              <div style={{ fontStyle: "italic", fontSize: "13.5pt", fontWeight: 500, color: "#5B4624", marginTop: 3 }}>
                Five-Tier Primary-Source Documentary &amp; Digital Museum Fellowship
              </div>
            </div>

            <div className="flex max-w-[800px] flex-col items-center">
              <div style={{ fontSize: "12.6pt", fontStyle: "italic", color: "#3D3529", marginBottom: 5 }}>
                Be it permanently recorded in the archival patron ledger that
              </div>
              <div
                style={{
                  position: "relative",
                  padding: "3px 46px 10px 46px",
                  marginBottom: 15,
                  borderBottom: `1.5px solid ${primaryMetal}`,
                }}
              >
                <div
                  style={{
                    fontSize: namePt,
                    fontWeight: 700,
                    color: "#090D15",
                    letterSpacing: "0.02em",
                    lineHeight: 1.04,
                  }}
                >
                  {recipientName}
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: "24%",
                    right: "24%",
                    bottom: "-5px",
                    height: "1px",
                    background: primaryMetal,
                  }}
                />
              </div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: 3,
                  padding: "4px 18px",
                  background: "#0A0E16",
                  color: brightMetal,
                  border: `1px solid ${primaryMetal}`,
                  fontFamily: "monospace",
                  fontSize: "7.4pt",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                {tierRubric}
              </div>
            </div>

            <div className="flex max-w-[775px] flex-col items-center">
              <p style={{ fontSize: "12.2pt", lineHeight: 1.5, color: "#26211A", maxWidth: "765px" }}>
                {citationNode}
              </p>
            </div>

            <div
              className="grid w-full items-end gap-4 pt-2.5"
              style={{
                gridTemplateColumns: "1.25fr 0.7fr 1.25fr",
                borderTop: "1px solid rgba(184,134,45,0.38)",
              }}
            >
              <div
                className="grid grid-cols-2 gap-x-3.5 gap-y-1 text-left"
                style={{
                  background: "rgba(235, 226, 208, 0.65)",
                  border: "1px solid #D3C3A3",
                  borderLeft: "3.5px solid #0A0E16",
                  padding: "8px 13px",
                }}
              >
                <div className="flex flex-col">
                  <span style={{ fontFamily: "monospace", fontSize: "6pt", fontWeight: 700, letterSpacing: "0.12em", color: deepMetal, textTransform: "uppercase" }}>
                    Charter Registry No.
                  </span>
                  <span style={{ fontFamily: "monospace", fontSize: "7.3pt", fontWeight: 700, color: "#121620" }}>
                    {registryNo}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span style={{ fontFamily: "monospace", fontSize: "6pt", fontWeight: 700, letterSpacing: "0.12em", color: deepMetal, textTransform: "uppercase" }}>
                    Date of Inscription
                  </span>
                  <span style={{ fontFamily: "monospace", fontSize: "7.3pt", fontWeight: 700, color: "#121620" }}>
                    {inscribedDate}
                  </span>
                </div>
                <div className="col-span-2 flex flex-col">
                  <span style={{ fontFamily: "monospace", fontSize: "6pt", fontWeight: 700, letterSpacing: "0.12em", color: deepMetal, textTransform: "uppercase" }}>
                    Permanent Honor Roll Standing
                  </span>
                  <span style={{ fontFamily: "monospace", fontSize: "7.3pt", fontWeight: 700, color: "#121620" }}>
                    {inscriptionVal}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center">
                <div
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: 94,
                    height: 94,
                    padding: 5,
                    background: `radial-gradient(circle at 35% 30%, #F6DC9F 0%, ${primaryMetal} 55%, ${deepMetal} 100%)`,
                    border: `1.5px solid ${deepMetal}`,
                    boxShadow: "0 4px 14px rgba(7,10,15,0.20)",
                  }}
                >
                  <div
                    className="flex h-full w-full items-center justify-center rounded-full"
                    style={{ border: "1.2px dashed #FAF3E3", padding: 2.5 }}
                  >
                    <div
                      className="flex h-full w-full items-center justify-center overflow-hidden rounded-full"
                      style={{ background: "#090C13", border: `1.2px solid ${brightMetal}` }}
                    >
                      <img
                        src="/brand/pauline-bust-seal-obsidian.png"
                        alt="Season One Pauline Marble Bust Seal"
                        style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end text-right">
                <div style={{ fontFamily: "'Great Vibes', cursive", fontSize: "26pt", color: "#131A29", lineHeight: 0.95, paddingRight: 6, marginBottom: 3 }}>
                  Damein Donald
                </div>
                <div style={{ width: 288, borderTop: "1px solid #7D5B26", paddingTop: 5 }}>
                  <div style={{ fontFamily: "'Cinzel', Georgia, serif", fontSize: "9.2pt", fontWeight: 700, letterSpacing: "0.08em", color: "#11151E" }}>
                    Damein Donald
                  </div>
                  <div style={{ fontStyle: "italic", fontSize: "10.2pt", color: "#4F4230", lineHeight: 1.18 }}>
                    Executive Producer &amp; Director &middot; The Testament Archive
                  </div>
                  <div style={{ fontFamily: "monospace", fontSize: "6.2pt", letterSpacing: "0.08em", color: deepMetal, marginTop: 2 }}>
                    testamentarchive.org/support/#founding-patrons-roll
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PatronCharterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070A0F]" />}>
      <CharterRenderer />
    </Suspense>
  );
}
