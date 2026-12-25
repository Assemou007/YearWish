// Génère une image PNG de la carte de vœux, sans serveur ni service externe.
import { CARD_CONTENT, cardTexts } from "./cardContent.js";

const W = 1080;
const H = 1350;

export const CARD_STYLES = [
  {
    id: "royale",
    label: "Minuit",
    swatch: "linear-gradient(155deg, #1a2438 0%, #243252 48%, #0c1220 100%)",
  },
  {
    id: "ivoire",
    label: "Brume",
    swatch: "linear-gradient(155deg, #f8fafc 0%, #eef2f8 55%, #e2e8f2 100%)",
  },
  {
    id: "aurore",
    label: "Aurore",
    swatch: "linear-gradient(155deg, #10262c 0%, #1b4a52 45%, #0c1a26 100%)",
  },
  {
    id: "ecarlate",
    label: "Sable",
    swatch: "linear-gradient(155deg, #2a231c 0%, #4a3c2c 52%, #15110d 100%)",
  },
];

const PALETTES = {
  royale: {
    bg: ["#142447", "#1e3566", "#081226"],
    glow: "rgba(82, 130, 255, 0.26)",
    frame: ["#ffffff", "#82a8ff", "#cfe0ff"],
    frameAlpha: 0.72,
    star: "rgba(230, 238, 250, 0.68)",
    starAccent: "#cfe0ff",
    monogram: "rgba(207, 224, 255, 0.64)",
    kicker: "#a9c6ff",
    name: "#ffffff",
    body: "rgba(238, 243, 252, 0.92)",
    wish: "rgba(206, 220, 245, 0.8)",
    signature: "#a9c6ff",
    footer: "rgba(196, 214, 242, 0.5)",
    divider: "rgba(207, 224, 255, 0.6)",
    arch: false,
  },
  ivoire: {
    bg: ["#f8fafc", "#eef2f8", "#e2e8f2"],
    glow: "rgba(255, 255, 255, 0.85)",
    frame: ["#94a3b8", "#4a5fd0", "#cbd5e1"],
    frameAlpha: 0.85,
    star: "rgba(74, 95, 208, 0.24)",
    starAccent: "#4a5fd0",
    monogram: "rgba(74, 95, 208, 0.42)",
    kicker: "#4a5fd0",
    name: "#0f172a",
    body: "#334155",
    wish: "#475569",
    signature: "#4a5fd0",
    footer: "#64748b",
    divider: "rgba(82, 101, 143, 0.45)",
    arch: false,
  },
  aurore: {
    bg: ["#0f3a42", "#17636e", "#081b2b"],
    glow: "rgba(94, 234, 212, 0.2)",
    frame: ["#f2fbf9", "#7fe8da", "#cfe0ff"],
    frameAlpha: 0.78,
    star: "rgba(225, 245, 242, 0.68)",
    starAccent: "#8ce9dd",
    monogram: "rgba(190, 240, 232, 0.62)",
    kicker: "#8ce9dd",
    name: "#f4fdfb",
    body: "rgba(225, 245, 242, 0.92)",
    wish: "rgba(202, 232, 228, 0.8)",
    signature: "#8ce9dd",
    footer: "rgba(190, 225, 222, 0.5)",
    divider: "rgba(155, 232, 220, 0.5)",
    aurora: true,
  },
  ecarlate: {
    bg: ["#33291f", "#55442f", "#18130e"],
    glow: "rgba(242, 214, 162, 0.18)",
    frame: ["#fbf6ee", "#e5cda8", "#f2d6a2"],
    frameAlpha: 0.74,
    star: "rgba(245, 238, 228, 0.64)",
    starAccent: "#f2d6a2",
    monogram: "rgba(242, 222, 184, 0.62)",
    kicker: "#f2d6a2",
    name: "#fdf9f2",
    body: "rgba(245, 238, 228, 0.92)",
    wish: "rgba(230, 218, 200, 0.8)",
    signature: "#f2d6a2",
    footer: "rgba(225, 212, 192, 0.5)",
    divider: "rgba(240, 220, 195, 0.5)",
    arch: false,
  },
};

function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function archPath(ctx, inset) {
  const radius = (W - inset * 2) / 2;
  const spring = inset + radius;
  ctx.beginPath();
  ctx.moveTo(inset, H - inset);
  ctx.lineTo(inset, spring);
  ctx.arc(W / 2, spring, radius, Math.PI, Math.PI * 2);
  ctx.lineTo(W - inset, H - inset);
  ctx.closePath();
}

function star4(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.3;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function tracked(ctx, text, x, y, spacing) {
  const chars = [...text];
  const widths = chars.map((char) => ctx.measureText(char).width);
  const total =
    widths.reduce((sum, width) => sum + width, 0) +
    spacing * Math.max(0, chars.length - 1);
  let cursor = x - total / 2;
  ctx.save();
  ctx.textAlign = "left";
  chars.forEach((char, index) => {
    ctx.fillText(char, cursor, y);
    cursor += widths[index] + spacing;
  });
  ctx.restore();
}

function wrap(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines;
}

export async function ensureFonts() {
  if (!document.fonts || !document.fonts.load) return;
  try {
    await Promise.all([
      document.fonts.load('400 100px "Instrument Serif"'),
      document.fonts.load('italic 400 100px "Instrument Serif"'),
      document.fonts.load('400 30px "Inter"'),
      document.fonts.load('500 30px "Inter"'),
      document.fonts.load('600 30px "Inter"'),
    ]);
    await document.fonts.ready;
  } catch {
    // Polices de secours : l'image reste lisible.
  }
}

function paintBackground(ctx, palette, seed) {
  const base = ctx.createLinearGradient(0, 0, W * 0.35, H);
  base.addColorStop(0, palette.bg[0]);
  base.addColorStop(0.52, palette.bg[1]);
  base.addColorStop(1, palette.bg[2]);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W / 2, H * 0.2, 0, W / 2, H * 0.2, W * 0.75);
  glow.addColorStop(0, palette.glow);
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  if (palette.aurora) {
    ctx.save();
    ctx.translate(W * 0.5, H * 0.24);
    ctx.rotate(-0.42);
    [
      { y: -20, h: 190, color: "rgba(155, 232, 220, 0.2)" },
      { y: 150, h: 120, color: "rgba(157, 184, 255, 0.14)" },
      { y: -170, h: 100, color: "rgba(240, 220, 190, 0.1)" },
    ].forEach((band) => {
      const gradient = ctx.createLinearGradient(0, 0, W * 1.3, 0);
      gradient.addColorStop(0, "rgba(0, 0, 0, 0)");
      gradient.addColorStop(0.45, band.color);
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(-W * 0.8, band.y, W * 1.8, band.h);
    });
    ctx.restore();
  }

  {
    const halo = ctx.createRadialGradient(W / 2, H * 0.92, 0, W / 2, H * 0.92, W * 0.6);
    halo.addColorStop(0, "rgba(157, 184, 255, 0.12)");
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, H);
  }

  const rand = random(seed);
  const starCount = palette.aurora ? 84 : 56;
  for (let i = 0; i < starCount; i += 1) {
    const x = rand() * W;
    const y = rand() * H;
    const radius = 1.2 + rand() * 2.6;
    ctx.fillStyle = palette.star;
    ctx.globalAlpha = 0.25 + rand() * 0.6;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  for (let i = 0; i < 7; i += 1) {
    star4(
      ctx,
      W * (0.1 + rand() * 0.8),
      H * (0.08 + rand() * 0.84),
      7 + rand() * 10,
      palette.starAccent,
    );
  }
}

function paintFrame(ctx, palette, styleId) {
  const stroke = ctx.createLinearGradient(0, 0, W, H);
  stroke.addColorStop(0, palette.frame[0]);
  stroke.addColorStop(0.5, palette.frame[1]);
  stroke.addColorStop(1, palette.frame[2]);

  ctx.save();
  ctx.globalAlpha = palette.frameAlpha;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 3;
  roundRect(ctx, 46, 46, W - 92, H - 92, 30);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = palette.frameAlpha * 0.55;
  roundRect(ctx, 66, 66, W - 132, H - 132, 22);
  ctx.stroke();
  ctx.restore();

  // Coins encrés : équerre fine et étoile, comme sur la carte à l'écran.
  const corners = [
    { x: 90, y: 90, sx: 1, sy: 1 },
    { x: W - 90, y: 90, sx: -1, sy: 1 },
    { x: 90, y: H - 90, sx: 1, sy: -1 },
    { x: W - 90, y: H - 90, sx: -1, sy: -1 },
  ];
  corners.forEach(({ x, y, sx, sy }) => {
    ctx.save();
    ctx.strokeStyle = palette.monogram;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x + sx * 34, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * 34);
    ctx.stroke();
    ctx.restore();
    star4(ctx, x + sx * 17, y + sy * 17, 9, palette.starAccent);
  });
}

function paintText(ctx, palette, card) {
  const C = CARD_CONTENT;
  const T = cardTexts(card);
  const name = card.name;
  ctx.textBaseline = "alphabetic";

  // Médaillon
  ctx.save();
  ctx.strokeStyle = palette.monogram;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(W / 2, 116, 38, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  star4(ctx, W / 2, 116, 15, palette.starAccent);

  // Bonne Année
  ctx.textAlign = "center";
  ctx.font = '400 84px "Instrument Serif", Georgia, serif';
  ctx.fillStyle = palette.kicker;
  ctx.fillText(C.title, W / 2, 246);

  // pour
  ctx.font = '600 19px "Inter", Arial, sans-serif';
  ctx.fillStyle = palette.signature;
  tracked(ctx, C.kicker.toUpperCase(), W / 2, 300, 7);

  // Prénom, ajusté pour tenir sur une ligne.
  const nameMax = W - 240;
  let nameSize = 132;
  do {
    ctx.font = `400 ${nameSize}px "Instrument Serif", Georgia, serif`;
    if (ctx.measureText(name).width <= nameMax) break;
    nameSize -= 6;
  } while (nameSize > 52);
  ctx.textAlign = "center";
  ctx.fillStyle = palette.name;
  ctx.fillText(name, W / 2, 428, nameMax);

  // Séparateur
  const dividerY = 478;
  ctx.save();
  ctx.strokeStyle = palette.divider;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 170, dividerY);
  ctx.lineTo(W / 2 - 32, dividerY);
  ctx.moveTo(W / 2 + 32, dividerY);
  ctx.lineTo(W / 2 + 170, dividerY);
  ctx.stroke();
  ctx.restore();
  star4(ctx, W / 2, dividerY, 14, palette.starAccent);

  // Message, vœux et signature : mesurés puis répartis entre le séparateur et le pied.
  const bodyFont = '400 34px "Inter", Arial, sans-serif';
  const wishFont = '400 27px "Inter", Arial, sans-serif';
  const bodyLineH = 52;
  const wishLineH = 42;
  const wishGap = 10;
  const bodyMax = W - 220;
  const wishMax = W - 250;

  ctx.font = bodyFont;
  const bodyLines = wrap(ctx, T.message, bodyMax);
  ctx.font = wishFont;
  const wishBlocks = T.wishes.map((wish) => wrap(ctx, wish, wishMax));

  const bodyH = bodyLines.length * bodyLineH;
  const wishesH =
    wishBlocks.reduce((sum, lines) => sum + lines.length * wishLineH, 0) +
    wishGap * (wishBlocks.length - 1);
  const sigGapTop = 44;
  const sigH = 52;
  const totalH = bodyH + 26 + wishesH + sigGapTop + sigH;

  const zoneTop = dividerY + 48;
  const zoneBottom = H - 196;
  let y = zoneTop + Math.max(0, (zoneBottom - zoneTop - totalH) / 2);

  ctx.textBaseline = "middle";
  ctx.textAlign = "center";

  // Message
  ctx.font = bodyFont;
  ctx.fillStyle = palette.body;
  bodyLines.forEach((line) => {
    ctx.fillText(line, W / 2, y + bodyLineH / 2);
    y += bodyLineH;
  });
  y += 26;

  // Vœux
  ctx.font = wishFont;
  ctx.fillStyle = palette.wish;
  wishBlocks.forEach((lines, index) => {
    lines.forEach((line, lineIndex) => {
      ctx.fillText(line, W / 2, y + wishLineH / 2);
      if (lineIndex === 0) {
        const lineWidth = ctx.measureText(line).width;
        star4(
          ctx,
          W / 2 - lineWidth / 2 - 22,
          y + wishLineH / 2,
          9,
          palette.starAccent,
        );
      }
      y += wishLineH;
    });
    if (index < wishBlocks.length - 1) y += wishGap;
  });
  y += sigGapTop;

  // Signature
  ctx.font = 'italic 400 42px "Instrument Serif", Georgia, serif';
  ctx.fillStyle = palette.signature;
  ctx.fillText(T.signature, W / 2, y + sigH / 2);
  ctx.textBaseline = "alphabetic";

  // Pied de carte
  ctx.font = '500 17px "Inter", Arial, sans-serif';
  ctx.fillStyle = palette.footer;
  tracked(ctx, C.fineprint.toUpperCase(), W / 2, H - 104, 5);
}

export function renderCardCanvas(card, styleId, scale = 1) {
  const style = CARD_STYLES.find((item) => item.id === styleId) ?? CARD_STYLES[0];
  const palette = PALETTES[style.id];
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(W * scale);
  canvas.height = Math.round(H * scale);
  const ctx = canvas.getContext("2d");
  if (scale !== 1) ctx.scale(scale, scale);
  paintBackground(ctx, palette, 20270101 + style.id.length * 97);
  paintFrame(ctx, palette, style.id);
  paintText(ctx, palette, card);
  return canvas;
}

function safeFileName(name, styleId) {
  const clean = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
  return `carte-bonne-annee-${clean || "voeu"}-${styleId}.png`;
}

export async function downloadCardImage(card, styleId) {
  await ensureFonts();
  const canvas = renderCardCanvas(card, styleId);
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error("toBlob"))),
      "image/png",
    );
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = safeFileName(card.name, styleId);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  return blob.size;
}
