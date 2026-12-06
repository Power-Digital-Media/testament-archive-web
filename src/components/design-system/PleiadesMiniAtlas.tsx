import { cn } from "@/lib/utils";

const ALL_ANCHOR_COORDS: { name: string; lat: number; lon: number }[] = [
  { name: "Tarsus", lat: 36.91, lon: 34.9 },
  { name: "Cilician Gates", lat: 37.29, lon: 34.79 },
  { name: "Antioch", lat: 36.2, lon: 36.16 },
  { name: "Seleucia", lat: 36.12, lon: 35.93 },
  { name: "Damascus", lat: 33.51, lon: 36.31 },
  { name: "Caesarea", lat: 32.5, lon: 34.89 },
  { name: "Joppa", lat: 32.05, lon: 34.75 },
  { name: "Jerusalem", lat: 31.78, lon: 35.24 },
  { name: "Petra", lat: 30.33, lon: 35.44 },
  { name: "Hegra", lat: 26.79, lon: 37.95 },
];

// Bounding box covering Eastern Mediterranean, Cilicia, Syria, Judea & Northern Nabataea:
// lon: 29.5°E .. 40.5°E, lat: 25.5°N .. 39.2°N -> SVG 360 x 210
function project(lat: number, lon: number): { x: number; y: number } {
  const minLon = 29.5;
  const maxLon = 40.5;
  const minLat = 25.5;
  const maxLat = 39.2;
  const x = ((lon - minLon) / (maxLon - minLon)) * 360;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 210;
  return {
    x: Math.max(14, Math.min(346, x)),
    y: Math.max(14, Math.min(196, y)),
  };
}

/**
 * Precision dark-bronze Eastern Mediterranean & Near Eastern cartographic locator
 * plotting ancient coastlines, provincial corridors, and the active Pleiades GIS pin.
 */
export function PleiadesMiniAtlas({
  latitude,
  longitude,
  siteLabel,
  pleiadesId,
  className,
}: {
  latitude: number;
  longitude: number;
  siteLabel: string;
  pleiadesId?: string | null;
  className?: string;
}) {
  const active = project(latitude, longitude);

  return (
    <div
      className={cn(
        "relative overflow-hidden border border-bronze/30 bg-obsidian",
        className
      )}
    >
      <svg
        viewBox="0 0 360 210"
        role="img"
        aria-label={`Eastern Mediterranean GIS locator map for ${siteLabel} (${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E)`}
        className="block h-full w-full"
      >
        <defs>
          <radialGradient id="medSeaGlow" cx="42%" cy="44%" r="68%">
            <stop offset="0%" stopColor="#132030" />
            <stop offset="100%" stopColor="#070a0f" />
          </radialGradient>
        </defs>

        {/* Sea Bathymetry Base */}
        <rect width="360" height="210" fill="url(#medSeaGlow)" />

        {/* Graticule Lines */}
        {[42, 84, 126, 168].map((gy) => (
          <line
            key={`gy-${gy}`}
            x1="0"
            y1={gy}
            x2="360"
            y2={gy}
            stroke="rgba(200,155,84,0.09)"
            strokeDasharray="2 4"
          />
        ))}
        {[60, 120, 180, 240, 300].map((gx) => (
          <line
            key={`gx-${gx}`}
            x1={gx}
            y1="0"
            x2={gx}
            y2="210"
            stroke="rgba(200,155,84,0.09)"
            strokeDasharray="2 4"
          />
        ))}

        {/* Stylized Anatolia + Levant + Sinai + Northern Arabia Landmass Silhouette */}
        <path
          d="M 0,12 L 360,12 L 360,210 L 148,210 L 136,168 L 118,154 L 88,156 L 44,160 L 0,164 L 0,142 L 62,144 L 116,142 L 154,132 L 176,104 L 194,68 L 210,48 L 182,42 L 146,49 L 106,52 L 64,46 L 22,38 L 0,32 Z"
          fill="#0f1824"
          stroke="rgba(200,155,84,0.38)"
          strokeWidth="1.15"
        />

        {/* Cyprus Island Silhouette */}
        <path
          d="M 108,76 L 136,72 L 152,66 L 142,80 L 116,85 Z"
          fill="#131f2e"
          stroke="rgba(200,155,84,0.42)"
          strokeWidth="1"
        />

        {/* Ancient Caravan & Via Maris / Tarsus-Antioch-Damascus-Jerusalem-Petra Vector */}
        <polyline
          points={ALL_ANCHOR_COORDS.map((c) => {
            const p = project(c.lat, c.lon);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(" ")}
          fill="none"
          stroke="rgba(229,180,91,0.28)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Neighboring Gazetteer Dots */}
        {ALL_ANCHOR_COORDS.map((c) => {
          const p = project(c.lat, c.lon);
          return (
            <circle
              key={c.name}
              cx={p.x}
              cy={p.y}
              r="2"
              fill="rgba(200,155,84,0.48)"
            />
          );
        })}

        {/* Regional Water Labels */}
        <text
          x="22"
          y="108"
          fill="rgba(148,163,184,0.45)"
          fontSize="7.5"
          fontFamily="monospace"
          letterSpacing="2.2"
        >
          MARE NOSTRUM
        </text>
        <text
          x="236"
          y="34"
          fill="rgba(200,155,84,0.42)"
          fontSize="7.5"
          fontFamily="monospace"
          letterSpacing="1.8"
        >
          CILICIA · SYRIA
        </text>
        <text
          x="238"
          y="162"
          fill="rgba(200,155,84,0.38)"
          fontSize="7.5"
          fontFamily="monospace"
          letterSpacing="1.8"
        >
          NABATAEA
        </text>

        {/* Active Site Crosshair & Glowing Gold Reticle */}
        <line
          x1={active.x - 16}
          y1={active.y}
          x2={active.x + 16}
          y2={active.y}
          stroke="rgba(229,180,91,0.55)"
          strokeWidth="0.9"
        />
        <line
          x1={active.x}
          y1={active.y - 16}
          x2={active.x}
          y2={active.y + 16}
          stroke="rgba(229,180,91,0.55)"
          strokeWidth="0.9"
        />
        <circle
          cx={active.x}
          cy={active.y}
          r="9.5"
          fill="rgba(229,180,91,0.14)"
          stroke="#e5b45b"
          strokeWidth="1.1"
        />
        <circle cx={active.x} cy={active.y} r="3.6" fill="#e5b45b" />
      </svg>

      {/* Corner GIS HUD Badges */}
      <span className="pointer-events-none absolute top-2.5 left-2.5 border border-bronze/40 bg-obsidian/90 px-2 py-0.5 font-mono text-[10px] tracking-wider text-gold uppercase">
        {pleiadesId ? `Pleiades #${pleiadesId}` : "GIS Verified"}
      </span>
      <span className="pointer-events-none absolute right-2.5 bottom-2.5 border border-bronze/30 bg-obsidian/90 px-2 py-0.5 font-mono text-[10px] text-parchment-muted">
        {latitude.toFixed(2)}°N · {longitude.toFixed(2)}°E
      </span>
    </div>
  );
}
