import { cn } from "@/lib/utils";
import type { ConfidenceTierId, EpistemicCategoryId } from "@/lib/archiveRepository";

const TIER_META: Record<
  ConfidenceTierId,
  { shortCode: string; label: string; style: string }
> = {
  VERIFIED: {
    shortCode: "TIER I · VERIFIED",
    label: "Verified Primary / Material",
    style: "border-tier-verified/40 bg-tier-verified/10 text-tier-verified",
  },
  STRONGLY_SUPPORTED: {
    shortCode: "TIER II · STRONGLY SUPPORTED",
    label: "Strongly Supported",
    style: "border-tier-supported/40 bg-tier-supported/10 text-tier-supported",
  },
  DEBATED: {
    shortCode: "TIER III · DEBATED",
    label: "Actively Debated",
    style: "border-tier-debated/40 bg-tier-debated/10 text-tier-debated",
  },
  PLAUSIBLE_HYPOTHESIS: {
    shortCode: "TIER IV · HYPOTHESIS",
    label: "Plausible Hypothesis",
    style: "border-tier-hypothesis/40 bg-tier-hypothesis/10 text-tier-hypothesis",
  },
  UNKNOWN: {
    shortCode: "TIER V · [UNKNOWN]",
    label: "Historically Unknown",
    style: "border-tier-unknown/40 bg-tier-unknown/10 text-tier-unknown",
  },
};

const CATEGORY_LABELS: Record<EpistemicCategoryId, string> = {
  EXPLICIT_BIBLICAL_STATEMENT: "Biblical Text",
  PRIMARY_HISTORICAL_EVIDENCE: "Primary Historical Source",
  ARCHAEOLOGICAL_EVIDENCE: "Archaeological Evidence",
  SCHOLARLY_INTERPRETATION: "Scholarly Interpretation",
  THEOLOGICAL_CONCLUSION: "Theological Synthesis",
  DOCUMENTARY_RECONSTRUCTION: "Historical Reconstruction",
};

const AUTHENTICITY_META: Record<string, { label: string; style: string }> = {
  GENUINE_ARCHAEOLOGICAL_OBJECT: {
    label: "GENUINE ARCHAEOLOGICAL OBJECT",
    style: "border-tier-verified/45 bg-tier-verified/10 text-tier-verified",
  },
  EXHIBITION_REPLICA_OF_GENUINE_OBJECT: {
    label: "EXHIBITION REPLICA · GENUINE INSCRIPTION",
    style: "border-gold/50 bg-bronze/15 text-gold",
  },
  HISTORICAL_CAST_OR_IMPRESSION: {
    label: "HISTORICAL CAST / IMPRESSION",
    style: "border-gold/50 bg-bronze/15 text-gold",
  },
  LOST_ATTESTED_ARCHIVAL_OBJECT: {
    label: "ARCHIVALLY ATTESTED OBJECT",
    style: "border-bronze/40 bg-bathymetry text-parchment-muted",
  },
  HISTORICALLY_INFORMED_3D_RECONSTRUCTION: {
    label: "3D HISTORICAL RECONSTRUCTION · PARALLEL ATTESTED",
    style: "border-gold/55 bg-bronze/15 text-gold",
  },
};

export function TierBadge({
  tier,
  className,
}: {
  tier: ConfidenceTierId;
  className?: string;
}) {
  const m = TIER_META[tier] ?? TIER_META.VERIFIED;
  return (
    <span
      className={cn(
        "inline-block border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase",
        m.style,
        className
      )}
    >
      {m.shortCode}
    </span>
  );
}

export function EpistemicCategoryBadge({
  category,
  className,
}: {
  category: EpistemicCategoryId;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block border border-bronze/35 bg-obsidian px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-bronze uppercase",
        className
      )}
    >
      {CATEGORY_LABELS[category] ?? category}
    </span>
  );
}

export function AuthenticityBadge({
  authenticityClass,
  className,
}: {
  authenticityClass: string;
  className?: string;
}) {
  const m = AUTHENTICITY_META[authenticityClass] ?? AUTHENTICITY_META.GENUINE_ARCHAEOLOGICAL_OBJECT;
  return (
    <span
      className={cn(
        "inline-block border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase",
        m.style,
        className
      )}
    >
      {m.label}
    </span>
  );
}
