/** Lightweight SVG mock screens used as project thumbnails. */
const Frame = ({ children }) => (
  <svg viewBox="0 0 400 220" className="project-visual" aria-hidden="true">
    <defs>
      <linearGradient id="pvBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#1c2658" />
        <stop offset="1" stopColor="#0d1432" />
      </linearGradient>
      <linearGradient id="pvAcc" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8b5cf6" />
        <stop offset="1" stopColor="#3b82f6" />
      </linearGradient>
    </defs>
    <rect width="400" height="220" fill="url(#pvBg)" />
    <rect x="0" y="0" width="400" height="26" fill="#0a1029" />
    <circle cx="16" cy="13" r="4" fill="#f87171" />
    <circle cx="30" cy="13" r="4" fill="#fbbf24" />
    <circle cx="44" cy="13" r="4" fill="#34d399" />
    {children}
  </svg>
)

function Dashboard() {
  return (
    <Frame>
      <rect x="0" y="26" width="76" height="194" fill="#0a1029" />
      {[72, 96, 120].map((y) => <rect key={y} x="14" y={y} width="48" height="10" rx="5" fill="#2a3470" />)}
      <rect x="14" y="48" width="48" height="10" rx="5" fill="url(#pvAcc)" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={92 + i * 100} y="40" width="90" height="44" rx="8" fill="#18214d" />
          <rect x={102 + i * 100} y="50" width="34" height="6" rx="3" fill="#6d78c8" />
          <rect x={102 + i * 100} y="62" width="52" height="12" rx="4" fill="url(#pvAcc)" />
        </g>
      ))}
      <rect x="92" y="98" width="190" height="108" rx="8" fill="#18214d" />
      {[18, 40, 28, 62, 48, 74, 56].map((h, i) => (
        <rect key={i} x={106 + i * 24} y={194 - h} width="14" height={h} rx="3" fill="url(#pvAcc)" opacity={0.55 + i * 0.06} />
      ))}
      <rect x="294" y="98" width="98" height="108" rx="8" fill="#18214d" />
      {[112, 132, 152, 172].map((y) => (
        <g key={y}>
          <circle cx="312" cy={y + 6} r="7" fill="#3a468c" />
          <rect x="326" y={y} width="54" height="6" rx="3" fill="#6d78c8" />
          <rect x="326" y={y + 10} width="34" height="5" rx="2.5" fill="#2a3470" />
        </g>
      ))}
    </Frame>
  )
}

function Store() {
  const colors = ['#6d4de0', '#2f6fe0', '#8b5cf6', '#3b82f6']
  return (
    <Frame>
      <rect x="20" y="38" width="360" height="22" rx="8" fill="#18214d" />
      <rect x="30" y="45" width="60" height="8" rx="4" fill="url(#pvAcc)" />
      <circle cx="362" cy="49" r="7" fill="#8b5cf6" />
      {colors.map((c, i) => (
        <g key={i}>
          <rect x={20 + i * 91} y="76" width="82" height="128" rx="10" fill="#18214d" />
          <rect x={28 + i * 91} y="84" width="66" height="60" rx="7" fill={c} opacity="0.75" />
          <rect x={28 + i * 91} y="152" width="52" height="6" rx="3" fill="#6d78c8" />
          <rect x={28 + i * 91} y="165" width="30" height="7" rx="3" fill="#a78bfa" />
          <rect x={28 + i * 91} y="180" width="66" height="14" rx="7" fill="url(#pvAcc)" />
        </g>
      ))}
    </Frame>
  )
}

function Company() {
  return (
    <Frame>
      <rect x="20" y="38" width="40" height="8" rx="4" fill="url(#pvAcc)" />
      {[220, 262, 304, 346].map((x) => <rect key={x} x={x} y="39" width="28" height="6" rx="3" fill="#3a468c" />)}
      <rect x="20" y="76" width="170" height="14" rx="5" fill="#e8ecff" opacity="0.9" />
      <rect x="20" y="98" width="130" height="14" rx="5" fill="#e8ecff" opacity="0.9" />
      <rect x="20" y="126" width="160" height="6" rx="3" fill="#6d78c8" />
      <rect x="20" y="138" width="140" height="6" rx="3" fill="#6d78c8" />
      <rect x="20" y="158" width="64" height="20" rx="10" fill="url(#pvAcc)" />
      <rect x="92" y="158" width="64" height="20" rx="10" fill="none" stroke="#6d78c8" />
      <rect x="220" y="70" width="160" height="110" rx="12" fill="url(#pvAcc)" opacity="0.8" />
      <circle cx="300" cy="125" r="28" fill="#fff" opacity="0.18" />
      {[0, 1, 2].map((i) => <rect key={i} x={20 + i * 122} y="192" width="110" height="20" rx="6" fill="#18214d" />)}
    </Frame>
  )
}

const visuals = { dashboard: Dashboard, store: Store, company: Company }

export default function ProjectVisual({ type }) {
  const Visual = visuals[type] || Dashboard
  return <Visual />
}
