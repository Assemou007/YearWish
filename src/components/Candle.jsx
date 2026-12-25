export default function Candle({ blown }) {
  return (
    <div className={`candle${blown ? " is-blown" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 120 172" className="candle__svg">
        <defs>
          <linearGradient id="candle-wax" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.5" stopColor="#eef2f8" />
            <stop offset="1" stopColor="#c9d4e4" />
          </linearGradient>
          <linearGradient id="candle-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#eaf2ff" />
            <stop offset="0.5" stopColor="#a9c6ff" />
            <stop offset="1" stopColor="#5f8af5" />
          </linearGradient>
          <radialGradient id="candle-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff6dc" stopOpacity="0.95" />
            <stop offset="0.5" stopColor="#f5c26b" stopOpacity="0.42" />
            <stop offset="1" stopColor="#f5c26b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="60" cy="160" rx="44" ry="8" fill="#000" opacity="0.35" />

        <circle className="candle__halo" cx="60" cy="74" r="54" fill="url(#candle-glow)" />

        <g className="candle__smoke">
          <path d="M60 52 C54 42 66 34 58 24 C53 17 62 12 60 4" />
          <path d="M66 54 C62 46 72 40 66 30" />
        </g>

        <g className="candle__flame">
          <path
            d="M60 34 C70 47 73 57 70 66 C67 76 53 76 50 66 C47 57 50 47 60 34 Z"
            fill="#f5c26b"
          />
          <path
            d="M60 44 C65 52 66 60 64 66 C62 71 58 71 56 66 C54 60 55 52 60 44 Z"
            fill="#fff6e0"
          />
        </g>

        <line
          x1="60"
          y1="74"
          x2="60"
          y2="86"
          stroke="#334155"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        <rect
          x="43"
          y="86"
          width="34"
          height="64"
          rx="7"
          fill="url(#candle-wax)"
          stroke="#b9c6d8"
          strokeWidth="1"
        />
        <path
          d="M43 96 C43 90 48 90 48 96 L48 106 C48 110 43 110 43 106 Z"
          fill="#ffffff"
          opacity="0.9"
        />
        <path
          d="M74 100 L74 112 C74 116 70 116 70 112 L70 102 Z"
          fill="#dbe4f2"
        />
        <path d="M60 86 C64 92 64 100 60 104 C56 100 56 92 60 86 Z" fill="#cbd5e1" opacity="0.7" />

        <rect x="34" y="148" width="52" height="8" rx="4" fill="url(#candle-gold)" />
        <rect x="40" y="142" width="40" height="9" rx="4" fill="url(#candle-gold)" opacity="0.9" />
      </svg>
    </div>
  );
}
