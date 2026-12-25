export default function Skyline({ className = "" }) {
  return (
    <svg
      className={`skyline ${className}`}
      viewBox="0 0 900 170"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyline-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e335f" />
          <stop offset="1" stopColor="#091326" />
        </linearGradient>
        <linearGradient id="skyline-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#82a8ff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#82a8ff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="900" height="170" fill="url(#skyline-glow)" />

      <g
        fill="url(#skyline-fill)"
        stroke="#a9c6ff"
        strokeOpacity="0.24"
        strokeWidth="0.7"
      >
        <path d="M0 170V118h38v-18h30v24h26V92h44v30h22v-47h10v-16h6v16h10v47h30V88h46v34h26v-20h36v44z" />
        <path d="M282 170v-40h32V96h14V80h6V62h5v18h6v16h14v34h30v-28h40v26h24V86h12V74h7v12h12v46h32v-52h42v56h26v-34h36v22h26v-42h12v-12h6v12h12v42h30v-30h40v28h28v-46h10v-14h6v14h10v46h30v-34h36v22h26v-28h34v40h28v30H0V170z" />
      </g>

      <g fill="#e8f0ff">
        <rect x="18" y="128" width="4" height="5" opacity="0.7" />
        <rect x="30" y="128" width="4" height="5" opacity="0.35" />
        <rect x="52" y="122" width="4" height="5" opacity="0.6" />
        <rect x="64" y="122" width="4" height="5" opacity="0.3" />
        <rect x="104" y="106" width="4" height="5" opacity="0.65" />
        <rect x="118" y="106" width="4" height="5" opacity="0.35" />
        <rect x="104" y="120" width="4" height="5" opacity="0.3" />
        <rect x="168" y="116" width="4" height="5" opacity="0.6" />
        <rect x="182" y="116" width="4" height="5" opacity="0.4" />
        <rect x="206" y="78" width="4" height="5" opacity="0.75" />
        <rect x="206" y="94" width="4" height="5" opacity="0.35" />
        <rect x="236" y="80" width="4" height="5" opacity="0.55" />
        <rect x="262" y="104" width="4" height="5" opacity="0.6" />
        <rect x="276" y="104" width="4" height="5" opacity="0.35" />
        <rect x="330" y="112" width="4" height="5" opacity="0.7" />
        <rect x="344" y="112" width="4" height="5" opacity="0.4" />
        <rect x="398" y="96" width="4" height="5" opacity="0.65" />
        <rect x="412" y="96" width="4" height="5" opacity="0.35" />
        <rect x="462" y="102" width="4" height="5" opacity="0.6" />
        <rect x="476" y="102" width="4" height="5" opacity="0.4" />
        <rect x="518" y="100" width="4" height="5" opacity="0.55" />
        <rect x="532" y="100" width="4" height="5" opacity="0.35" />
        <rect x="592" y="108" width="4" height="5" opacity="0.65" />
        <rect x="606" y="108" width="4" height="5" opacity="0.35" />
        <rect x="666" y="104" width="4" height="5" opacity="0.6" />
        <rect x="680" y="104" width="4" height="5" opacity="0.4" />
        <rect x="736" y="92" width="4" height="5" opacity="0.75" />
        <rect x="750" y="92" width="4" height="5" opacity="0.4" />
        <rect x="736" y="108" width="4" height="5" opacity="0.35" />
        <rect x="804" y="108" width="4" height="5" opacity="0.6" />
        <rect x="818" y="108" width="4" height="5" opacity="0.3" />
        <rect x="860" y="122" width="4" height="5" opacity="0.65" />
        <rect x="874" y="122" width="4" height="5" opacity="0.4" />
      </g>

      <g fill="#7fe8da">
        <rect x="30" y="140" width="4" height="5" opacity="0.5" />
        <rect x="140" y="132" width="4" height="5" opacity="0.45" />
        <rect x="248" y="120" width="4" height="5" opacity="0.5" />
        <rect x="356" y="126" width="4" height="5" opacity="0.4" />
        <rect x="490" y="116" width="4" height="5" opacity="0.5" />
        <rect x="622" y="122" width="4" height="5" opacity="0.45" />
        <rect x="690" y="118" width="4" height="5" opacity="0.5" />
        <rect x="838" y="134" width="4" height="5" opacity="0.45" />
      </g>

      <g fill="#f2d6a2">
        <rect x="70" y="134" width="4" height="5" opacity="0.55" />
        <rect x="196" y="108" width="4" height="5" opacity="0.5" />
        <rect x="316" y="122" width="4" height="5" opacity="0.45" />
        <rect x="444" y="112" width="4" height="5" opacity="0.55" />
        <rect x="566" y="120" width="4" height="5" opacity="0.5" />
        <rect x="764" y="108" width="4" height="5" opacity="0.5" />
        <rect x="886" y="136" width="4" height="5" opacity="0.5" />
      </g>
    </svg>
  );
}
