/** Inline SVG developer-at-desk illustration (no external image needed). */
export default function DeveloperIllustration() {
  return (
    <svg viewBox="0 0 480 440" role="img" aria-label="Illustration of a developer working on a laptop" className="dev-illustration">
      <defs>
        <linearGradient id="gA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="gScreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2554" />
          <stop offset="1" stopColor="#0e1535" />
        </linearGradient>
      </defs>

      <circle cx="240" cy="210" r="190" fill="url(#gA)" opacity="0.14" />
      <circle cx="240" cy="210" r="140" fill="url(#gA)" opacity="0.12" />

      <rect x="110" y="190" width="260" height="170" rx="14" fill="url(#gScreen)" stroke="#6d73d9" strokeOpacity="0.6" strokeWidth="2" />
      <rect x="70" y="360" width="340" height="16" rx="8" fill="#252f63" />
      <rect x="205" y="360" width="70" height="6" rx="3" fill="#3a468c" />
      <g strokeLinecap="round" strokeWidth="7">
        <line x1="135" y1="218" x2="195" y2="218" stroke="#a78bfa" />
        <line x1="207" y1="218" x2="262" y2="218" stroke="#60a5fa" />
        <line x1="150" y1="242" x2="225" y2="242" stroke="#60a5fa" />
        <line x1="237" y1="242" x2="290" y2="242" stroke="#34d399" />
        <line x1="150" y1="266" x2="190" y2="266" stroke="#f472b6" />
        <line x1="202" y1="266" x2="280" y2="266" stroke="#a78bfa" />
        <line x1="135" y1="290" x2="170" y2="290" stroke="#facc15" />
        <line x1="182" y1="290" x2="250" y2="290" stroke="#60a5fa" />
        <line x1="135" y1="314" x2="215" y2="314" stroke="#a78bfa" />
        <line x1="227" y1="314" x2="262" y2="314" stroke="#34d399" />
      </g>

      <path d="M170 190 C170 140 310 140 310 190 Z" fill="#1d2760" />
      <circle cx="240" cy="108" r="46" fill="#f3c7a6" />
      <path d="M192 104 C190 56 290 50 290 104 C290 86 262 74 240 76 C218 74 194 86 192 104 Z" fill="#241a4d" />
      <path d="M194 100 C186 150 196 170 206 176 C200 150 202 126 214 104 Z" fill="#241a4d" />
      <path d="M286 100 C294 150 284 170 274 176 C280 150 278 126 266 104 Z" fill="#241a4d" />
      <circle cx="225" cy="116" r="4" fill="#241a4d" />
      <circle cx="255" cy="116" r="4" fill="#241a4d" />
      <path d="M229 132 Q240 142 251 132" stroke="#b4604a" strokeWidth="3" fill="none" strokeLinecap="round" />

      <g className="float-a">
        <rect x="46" y="96" width="78" height="40" rx="12" fill="#161f42" stroke="#8b5cf6" strokeOpacity="0.6" />
        <text x="85" y="122" textAnchor="middle" fontFamily="monospace" fontSize="16" fill="#a78bfa">&lt;/&gt;</text>
      </g>
      <g className="float-b">
        <rect x="372" y="132" width="76" height="40" rx="12" fill="#161f42" stroke="#3b82f6" strokeOpacity="0.6" />
        <text x="410" y="158" textAnchor="middle" fontFamily="monospace" fontSize="15" fill="#60a5fa">React</text>
      </g>
      <g className="float-c">
        <rect x="352" y="300" width="84" height="40" rx="12" fill="#161f42" stroke="#34d399" strokeOpacity="0.6" />
        <text x="394" y="326" textAnchor="middle" fontFamily="monospace" fontSize="15" fill="#34d399">MongoDB</text>
      </g>
      <g className="float-b">
        <rect x="28" y="270" width="68" height="40" rx="12" fill="#161f42" stroke="#f472b6" strokeOpacity="0.6" />
        <text x="62" y="296" textAnchor="middle" fontFamily="monospace" fontSize="15" fill="#f472b6">Node</text>
      </g>
    </svg>
  )
}
