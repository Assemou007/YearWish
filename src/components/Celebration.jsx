import { useEffect, useRef } from "react";

const CONFETTI_COLORS = [
  "#ffffff",
  "#dbe8ff",
  "#a9c6ff",
  "#6f9bff",
  "#5eead4",
  "#f2d6a2",
  "#cfe0ff",
];

const FIREWORK_COLORS = [
  "#ffffff",
  "#dbe8ff",
  "#a9c6ff",
  "#6f9bff",
  "#5eead4",
  "#f2d6a2",
  "#cfe0ff",
];

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// Feux d'artifice et confettis dessinés sur un canvas plein écran.
// Le canvas ne bloque aucun clic : il est en pointer-events: none.
export default function Celebration({
  active,
  confetti = true,
  reducedMotion = false,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active || reducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;
    let startedAt = performance.now();
    let lastRocket = startedAt - 1000;
    let lastConfetti = startedAt - 1000;

    const rockets = [];
    const sparks = [];
    const ribbons = [];

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const launchRocket = () => {
      const x = rand(width * 0.12, width * 0.88);
      const targetY = rand(height * 0.12, height * 0.45);
      rockets.push({
        x,
        y: height + 14,
        vx: rand(-42, 42),
        vy: -(height - targetY) / rand(0.75, 1.05),
        targetY,
        color: pick(FIREWORK_COLORS),
      });
    };

    const explode = (rocket) => {
      const count = 48 + Math.floor(Math.random() * 22);
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + rand(-0.09, 0.09);
        const speed = rand(50, 190) * (Math.random() > 0.5 ? 1 : 0.72);
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: rand(0.55, 1.05),
          color:
            Math.random() > 0.22 ? rocket.color : pick(FIREWORK_COLORS),
          size: rand(1.2, 2.6),
        });
      }
    };

    const burstConfetti = (amount) => {
      for (let i = 0; i < amount; i += 1) {
        ribbons.push({
          x: rand(width * 0.08, width * 0.92),
          y: rand(-height * 0.28, height * 0.2),
          vx: rand(-70, 70),
          vy: rand(20, 120),
          w: rand(6, 11),
          h: rand(10, 18),
          rot: rand(0, Math.PI * 2),
          vr: rand(-5, 5),
          drift: rand(-30, 30),
          color: pick(CONFETTI_COLORS),
          life: 1,
          decay: rand(0.14, 0.24),
          phase: rand(0, Math.PI * 2),
        });
      }
    };

    const frame = (time) => {
      if (!running) return;
      const dt = Math.min(
        0.05,
        frame.prev ? (time - frame.prev) / 1000 : 0.016,
      );
      frame.prev = time;
      const elapsed = (time - startedAt) / 1000;

      ctx.clearRect(0, 0, width, height);

      // Lancement des fusées et des confettis pendant les premières secondes.
      if (elapsed < 9 && time - lastRocket > rand(460, 860)) {
        lastRocket = time;
        launchRocket();
        if (Math.random() > 0.55) launchRocket();
      }
      if (confetti) {
        if (elapsed < 1.2 && ribbons.length < 80) burstConfetti(80);
        if (elapsed < 7 && time - lastConfetti > 2200) {
          lastConfetti = time;
          burstConfetti(26);
        }
      }

      // Fusées
      ctx.globalCompositeOperation = "lighter";
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 24 * dt;
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - r.vx * 0.06, r.y - r.vy * 0.06);
        ctx.stroke();
        if (r.y <= r.targetY || r.vy >= -30) {
          explode(r);
          rockets.splice(i, 1);
        }
      }

      // Étincelles des explosions
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.life -= s.decay * dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        s.vx *= 1 - 1.4 * dt;
        s.vy *= 1 - 1.4 * dt;
        s.vy += 46 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (0.4 + s.life * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }

      // Confettis
      ctx.globalCompositeOperation = "source-over";
      for (let i = ribbons.length - 1; i >= 0; i -= 1) {
        const c = ribbons[i];
        c.life -= c.decay * dt;
        if (c.life <= 0 || c.y > height + 30) {
          ribbons.splice(i, 1);
          continue;
        }
        c.phase += dt * 6;
        c.vy = Math.min(c.vy + 130 * dt, 240);
        c.x += (c.vx + Math.sin(c.phase) * 26 + c.drift) * dt;
        c.y += c.vy * dt;
        c.rot += c.vr * dt;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(1, 0.55 + Math.abs(Math.cos(c.phase)) * 0.45);
        ctx.globalAlpha = Math.min(1, c.life * 1.6);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      const finished =
        elapsed > 10 &&
        rockets.length === 0 &&
        sparks.length === 0 &&
        ribbons.length === 0;
      if (finished) {
        running = false;
        ctx.clearRect(0, 0, width, height);
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    // Premier bouquet immédiat.
    launchRocket();
    launchRocket();
    launchRocket();
    if (confetti) burstConfetti(90);
    raf = requestAnimationFrame(frame);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [active, confetti, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas ref={canvasRef} className="celebration-canvas" aria-hidden="true" />
  );
}
