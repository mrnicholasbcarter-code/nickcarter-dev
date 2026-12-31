const nodes = [
  { label: "GM / OnStar", x: 120, y: 70 },
  { label: "Deloitte Symphony", x: 405, y: 58 },
  { label: "Blue Cross", x: 470, y: 238 },
  { label: "VF Corp", x: 405, y: 410 },
  { label: "Sysco", x: 120, y: 410 },
  { label: "Verdict", x: 58, y: 238, own: true },
] as const;

const cx = 270;
const cy = 238;

export function ClientMap() {
  return (
    <svg className="client-map" viewBox="0 0 540 480" role="img" aria-labelledby="client-map-title">
      <title id="client-map-title">Clients and work: GM/OnStar, Deloitte Symphony, Blue Cross Blue Shield of Michigan, VF Corporation, Sysco, and Verdict, my own project.</title>
      <defs>
        <linearGradient id="map-ring" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--lime)" />
          <stop offset="1" stopColor="var(--cyan)" />
        </linearGradient>
      </defs>
      {nodes.map((n) => {
        const mx = (cx + n.x) / 2 + (n.y - cy) * 0.12;
        const my = (cy + n.y) / 2 - (n.x - cx) * 0.12;
        return <path key={`l-${n.label}`} className="map-link" d={`M${cx},${cy} Q${mx},${my} ${n.x},${n.y}`} />;
      })}
      {nodes.map((n) => {
        const w = n.label.length * 9.6 + 38;
        return (
          <g key={n.label} className="map-node">
            <rect x={n.x - w / 2} y={n.y - 19} width={w} height="38" rx="9" />
            <circle cx={n.x - w / 2 + 13} cy={n.y} r="3.5" className={"own" in n ? "dot-own" : "dot"} />
            <text x={n.x - w / 2 + 24} y={n.y + 5.5}>{n.label}</text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="74" className="map-halo" />
      <circle cx={cx} cy={cy} r="58" className="map-core" stroke="url(#map-ring)" />
      <text x={cx} y={cy + 11} className="map-core-label" textAnchor="middle">NC</text>
    </svg>
  );
}
