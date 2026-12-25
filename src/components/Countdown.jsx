import { useEffect, useMemo, useRef, useState } from "react";
import {
  countdownParts,
  getNewYearTarget,
} from "../lib/countdown.js";

const pad = (value, size = 2) => String(value).padStart(size, "0");

export default function Countdown({ onZero }) {
  const [now, setNow] = useState(() => new Date());
  const zeroSentRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const target = useMemo(() => getNewYearTarget(now), [now]);
  const parts = target ? countdownParts(target, now) : null;

  useEffect(() => {
    if (!target || !parts || parts.total > 0 || zeroSentRef.current) return;
    zeroSentRef.current = true;
    onZero?.();
  }, [target, parts, onZero]);

  if (!target || !parts) {
    return (
      <div className="countdown countdown--passed" role="status">
        <p className="countdown__label">La nouvelle année est là</p>
        <p className="countdown__passed">Bonne Année ✦</p>
      </div>
    );
  }

  const cells = [
    { label: "Jours", value: parts.days < 100 ? pad(parts.days) : String(parts.days) },
    { label: "Heures", value: pad(parts.hours) },
    { label: "Min", value: pad(parts.minutes) },
    { label: "Sec", value: pad(parts.seconds) },
  ];

  return (
    <div
      className="countdown"
      role="timer"
      aria-label={`Compte à rebours avant ${target.getFullYear()}`}
    >
      <p className="countdown__label">
        Avant la nouvelle année {target.getFullYear()}
      </p>
      <div className="countdown__grid">
        {cells.map((cell) => (
          <div className="countdown__cell" key={cell.label}>
            <span className="countdown__value">{cell.value}</span>
            <span className="countdown__unit">{cell.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
