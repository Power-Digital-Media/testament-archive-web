/**
 * Central Square Checkout, Crowdfunding Goal & Monthly Patronage configuration
 * for The Testament Archive (Produced by Power Digital Media LLC, Jackson, MS — Merchant MLGAF5PWQGAPM).
 */

export interface PatronageCampaignConfig {
  title: string;
  subtitle: string;
  raisedUsd: number;
  goalUsd: number;
  patronCount: number;
  lastUpdated: string;
  contributionsEmail: string;
}

export const PATRONAGE_CAMPAIGN: PatronageCampaignConfig = {
  title: "Episode 01 Scholar Honorarium Goal — Prof. N. T. Wright",
  subtitle:
    "Prof. Jodi Magness (UNC-Chapel Hill) has already filmed her Episode 01 segments. Help us reach $650 (£500 GBP) to cover Prof. N. T. Wright’s academic honorarium and book his Episode 01 interview.",
  raisedUsd: 150,
  goalUsd: 650,
  patronCount: 2,
  lastUpdated: "December 22, 2026",
  contributionsEmail: "contributions@testamentarchive.org",
};

export interface FoundingPatronInscription {
  creditName: string;
  tierBadge: string;
  episode: string;
  inscribedDate: string;
}

export const FOUNDING_PATRONS_ROLL: readonly FoundingPatronInscription[] = [
  {
    creditName: "The Newtons",
    tierBadge: "Founding Archivist",
    episode: "Episode 01 — “Before Paul”",
    inscribedDate: "December 2026",
  },
  {
    creditName: "All Things New Ministry",
    tierBadge: "Founding Archivist",
    episode: "Episode 01 — “Before Paul”",
    inscribedDate: "December 2026",
  },
];

export const PATRONAGE_SQUARE_LINKS = {
  // One-time support links (Power Digital Media LLC — MLGAF5PWQGAPM)
  reader10SquareUrl: "https://square.link/u/FW4vZK3Z",
  fellow25SquareUrl: "https://square.link/u/mkq1CRi8",
  archivist50SquareUrl: "https://square.link/u/LJ1ddYyV",
  customAmountSquareUrl: "https://square.link/u/PCxgCGHt",
  // Monthly recurring subscription links (API-managed with credit-roll custom field)
  monthlyReader10SquareUrl: "https://square.link/u/8iUD0pNo",
  monthlyFellow25SquareUrl: "https://square.link/u/LbUyHplx",
} as const;

export function resolveSquareTierHref(
  squareUrl: string,
  tierName: string,
  amountLabel: string
): { href: string; isDirectSquare: boolean } {
  const trimmed = squareUrl.trim();
  if (trimmed.startsWith("https://")) {
    return { href: trimmed, isDirectSquare: true };
  }
  const subject = encodeURIComponent(
    `Square Patronage Link Request — ${tierName} (${amountLabel}) | The Testament Archive`
  );
  const body = encodeURIComponent(
    `Hi Damein,\n\nI would like to support The Testament Archive at the ${tierName} (${amountLabel}) level.\nPlease reply with your direct Square checkout link.\n\nName for Founding Patrons Credit Roll (or 'Anonymous'): \n`
  );
  return {
    href: `mailto:${PATRONAGE_CAMPAIGN.contributionsEmail}?subject=${subject}&body=${body}`,
    isDirectSquare: false,
  };
}
