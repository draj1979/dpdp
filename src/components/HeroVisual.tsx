// Enterprise data ecosystem: sources -> governance layer (consent, security, rights, monitoring) -> AI automation.
const SOURCES = ["CRM", "ERP", "HRMS", "Cloud Apps", "Data Warehouse"];
const CONTROLS = [
  { label: "Consent", x: 0, y: -62 },
  { label: "Security", x: 62, y: 0 },
  { label: "Rights", x: 0, y: 62 },
  { label: "Monitoring", x: -62, y: 0 },
];

export function HeroVisual() {
  return (
    <svg viewBox="0 0 560 440" role="img" className="h-auto w-full"
      aria-label="Diagram: enterprise data sources feed a central governance layer with consent, security, rights and monitoring controls, which drives AI-powered compliance automation.">
      <defs>
        <linearGradient id="hv-g" x1="0" x2="1">
          <stop offset="0" stopColor="#14b8c4" stopOpacity="0.15" />
          <stop offset="1" stopColor="#14b8c4" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="558" height="438" rx="18" fill="#0f2747" stroke="#ffffff" strokeOpacity="0.1" />
      <text x="28" y="38" fill="#94a3b8" fontSize="11" letterSpacing="1.5">ENTERPRISE DATA SOURCES</text>
      <text x="318" y="38" fill="#94a3b8" fontSize="11" letterSpacing="1.5">GOVERNANCE LAYER</text>
      {SOURCES.map((s, i) => {
        const y = 62 + i * 68;
        return (
          <g key={s}>
            <rect x="28" y={y} width="118" height="44" rx="8" fill="#173660" stroke="#ffffff" strokeOpacity="0.14" />
            <circle cx="46" cy={y + 22} r="4" fill="#3fd0da" />
            <text x="60" y={y + 26} fill="#e2e8f0" fontSize="12.5">{s}</text>
            <path d={`M146 ${y + 22} C 200 ${y + 22}, 200 220, 256 220`} fill="none" stroke="#3fd0da" strokeOpacity="0.55" strokeWidth="1.4" className="flow-line" />
          </g>
        );
      })}
      <g transform="translate(330 220)">
        <circle r="104" fill="none" stroke="#3fd0da" strokeOpacity="0.2" strokeDasharray="2 6" />
        <circle r="76" fill="url(#hv-g)" stroke="#3fd0da" strokeOpacity="0.7" />
        <text y="-4" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Data</text>
        <text y="13" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Governance</text>
        {CONTROLS.map((c) => (
          <g key={c.label} transform={`translate(${c.x * 1.5} ${c.y * 1.5})`}>
            <rect x="-34" y="-12" width="68" height="24" rx="12" fill="#0a1b33" stroke="#3fd0da" strokeOpacity="0.8" />
            <text textAnchor="middle" y="4" fill="#3fd0da" fontSize="10.5" fontWeight="600">{c.label}</text>
          </g>
        ))}
      </g>
      <path d="M434 220 H 470" stroke="#3fd0da" strokeWidth="1.6" className="flow-line" />
      <g transform="translate(470 188)">
        <rect width="62" height="64" rx="10" fill="#14b8c4" />
        <text x="31" y="28" textAnchor="middle" fill="#060f1f" fontSize="12" fontWeight="700">AI</text>
        <text x="31" y="44" textAnchor="middle" fill="#060f1f" fontSize="9.5" fontWeight="600">Agents</text>
      </g>
      <text x="28" y="420" fill="#94a3b8" fontSize="10.5">Illustrative architecture. Actual design depends on your systems.</text>
    </svg>
  );
}
