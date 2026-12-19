/**
 * Desktop / phone wallpaper: "blueprint of a full-stack app".
 * A drafting-sheet grid, a component tree flowing from the UI down to the
 * data layer (the stack on the résumé), and a floor-plan sketch that nods to
 * the AI Home Planner. Pure SVG, decorative only.
 */

type N = { id: string; x: number; y: number; label: string; tier: 0 | 1 | 2 | 3 };

const NODES: N[] = [
  { id: "app", x: 520, y: 210, label: "<App />", tier: 0 },
  { id: "layout", x: 330, y: 360, label: "app/layout.tsx", tier: 1 },
  { id: "booking", x: 560, y: 380, label: "booking/[unit]", tier: 1 },
  { id: "planner", x: 790, y: 350, label: "planner/3d", tier: 1 },
  { id: "store", x: 230, y: 520, label: "redux store", tier: 2 },
  { id: "hooks", x: 440, y: 545, label: "useCrud()", tier: 2 },
  { id: "api", x: 650, y: 560, label: "/api · express", tier: 2 },
  { id: "gemini", x: 880, y: 520, label: "gemini → json", tier: 2 },
  { id: "graphql", x: 520, y: 720, label: "graphql", tier: 3 },
  { id: "mongo", x: 330, y: 740, label: "mongodb", tier: 3 },
  { id: "mysql", x: 720, y: 760, label: "mysql", tier: 3 },
  { id: "shopify", x: 560, y: 880, label: "shopify storefront", tier: 3 },
  { id: "sanity", x: 870, y: 700, label: "sanity · groq", tier: 3 },
];

const EDGES: [string, string][] = [
  ["app", "layout"], ["app", "booking"], ["app", "planner"],
  ["layout", "store"], ["layout", "hooks"], ["booking", "hooks"], ["booking", "api"],
  ["planner", "gemini"], ["planner", "api"],
  ["hooks", "graphql"], ["api", "graphql"], ["api", "mysql"], ["store", "mongo"],
  ["graphql", "shopify"], ["gemini", "sanity"], ["api", "mongo"],
];

const TIER = ["#ffd166", "#7cc7ff", "#b49cff", "#ff8a6b"];
/** The device's own monospace font: the wallpaper never waits on a web font. */
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

/** Gentle S-curve between two nodes, like a wire on a schematic. */
function wire(a: N, b: N) {
  const my = (a.y + b.y) / 2;
  return `M${a.x} ${a.y} C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
}

/**
 * `animated`: data packets travel along the wires. They live on their own SVG
 * layer so the (large, static) drawing is painted once and never repainted.
 * Phones pass `animated={false}`: a still wallpaper keeps scrolling smooth and
 * saves battery, and the frosted-glass widgets on top never need re-blurring.
 */
export function Wallpaper({ animated = true }: { animated?: boolean }) {
  return (
    <>
    <svg className="wallpaper" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="wp-glow-a" cx="18%" cy="82%" r="60%">
          <stop offset="0" stopColor="#ff6b4a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ff6b4a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wp-glow-b" cx="82%" cy="12%" r="55%">
          <stop offset="0" stopColor="#5b6cff" stopOpacity=".6" />
          <stop offset="1" stopColor="#5b6cff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wp-glow-c" cx="45%" cy="45%" r="40%">
          <stop offset="0" stopColor="#2ad1c9" stopOpacity=".16" />
          <stop offset="1" stopColor="#2ad1c9" stopOpacity="0" />
        </radialGradient>
        <pattern id="wp-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#9fb6ff" strokeOpacity=".06" />
        </pattern>
        <pattern id="wp-grid-major" width="200" height="200" patternUnits="userSpaceOnUse">
          <rect width="200" height="200" fill="url(#wp-grid)" />
          <path d="M200 0H0V200" fill="none" stroke="#9fb6ff" strokeOpacity=".1" />
        </pattern>
        <radialGradient id="wp-node-0">
          <stop offset="0" stopColor="#ffd166" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wp-node-1">
          <stop offset="0" stopColor="#7cc7ff" stopOpacity=".5" />
          <stop offset="1" stopColor="#7cc7ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wp-node-2">
          <stop offset="0" stopColor="#b49cff" stopOpacity=".5" />
          <stop offset="1" stopColor="#b49cff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wp-node-3">
          <stop offset="0" stopColor="#ff8a6b" stopOpacity=".5" />
          <stop offset="1" stopColor="#ff8a6b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* base + light */}
      <rect width="1600" height="1000" fill="#0d1230" />
      <rect width="1600" height="1000" fill="url(#wp-glow-b)" />
      <rect width="1600" height="1000" fill="url(#wp-glow-a)" />
      <rect width="1600" height="1000" fill="url(#wp-glow-c)" />
      <rect width="1600" height="1000" fill="url(#wp-grid-major)" />

      {/* floor-plan sketch (AI Home Planner) */}
      <g className="wp-plan" fill="none" stroke="#9fe3ff" strokeOpacity=".32" strokeWidth="1.5" transform="translate(1080 560)">
        <rect x="0" y="0" width="380" height="260" />
        <path d="M160 0V120H0M160 120H380M260 120V260M160 120V180M160 220V260" />
        <path d="M60 120a40 40 0 0 1 40-40" strokeDasharray="4 4" />
        <path d="M260 160a36 36 0 0 0 36 36" strokeDasharray="4 4" />
        <path d="M0 -24H380M0 -30V-18M380 -30V-18" strokeOpacity=".5" />
        <path d="M404 0V260M398 0H410M398 260H410" strokeOpacity=".5" />
        <g fill="#9fe3ff" fillOpacity=".45" stroke="none" fontFamily={MONO} fontSize="12">
          <text x="150" y="-34">12.4 m</text>
          <text x="20" y="60">living</text>
          <text x="190" y="60">kitchen · se</text>
          <text x="20" y="200">bedroom · e</text>
          <text x="290" y="200">pooja · ne</text>
        </g>
        {/* compass: Vastu directions */}
        <g transform="translate(450 -60)" strokeOpacity=".45">
          <circle r="22" />
          <path d="M0 -30V30M-30 0H30" />
          <text y="-36" textAnchor="middle" fill="#9fe3ff" fillOpacity=".55" stroke="none" fontSize="11" fontFamily={MONO}>N</text>
        </g>
      </g>

      {/* component tree → data layer */}
      <g className="wp-tree">
        {EDGES.map(([a, b]) => (
          <path key={`${a}-${b}`} d={wire(byId[a], byId[b])} fill="none" stroke="#c9d6ff" strokeOpacity=".22" strokeWidth="1.2" />
        ))}
        {NODES.map((n) => (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
            <circle r="22" fill={`url(#wp-node-${n.tier})`} />
            <circle r="5" fill="#0d1230" stroke={TIER[n.tier]} strokeWidth="2" />
            <text x="12" y="-10" fill="#e6ecff" fillOpacity=".55" fontSize="13" fontFamily={MONO}>
              {n.label}
            </text>
          </g>
        ))}
      </g>

      {/* title block, like a drawing sheet */}
      <g fontFamily={MONO} fill="#c9d6ff" fillOpacity=".3" fontSize="12">
        <text x="40" y="975">SHEET 01 · FULL-STACK · UI → API → DATA</text>
      </g>
    </svg>
    {animated && (
      <svg className="wallpaper wp-packets" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          {EDGES.map(([a, b]) => <path key={`${a}-${b}`} id={`wp-e-${a}-${b}`} d={wire(byId[a], byId[b])} />)}
        </defs>
        {EDGES.map(([a, b], i) => (
          <circle key={`p-${a}-${b}`} r="2.6" fill={TIER[byId[b].tier]} className="wp-packet">
            <animateMotion dur={`${5 + (i % 5)}s`} begin={`${(i * 0.7) % 5}s`} repeatCount="indefinite">
              <mpath href={`#wp-e-${a}-${b}`} />
            </animateMotion>
          </circle>
        ))}
      </svg>
    )}
    </>
  );
}
