import { motion } from "motion/react";
import Skyline from "./Skyline.jsx";
import { CARD_CONTENT, cardTexts } from "../lib/cardContent.js";

function Burst({ x, y, radius, color, delay }) {
  const rays = Array.from({ length: 12 }, (_, index) => {
    const angle = (index / 12) * Math.PI * 2;
    return {
      x1: Math.cos(angle) * radius * 0.28,
      y1: Math.sin(angle) * radius * 0.28,
      x2: Math.cos(angle) * radius,
      y2: Math.sin(angle) * radius,
    };
  });
  return (
    <g
      className="preview-burst"
      transform={`translate(${x} ${y})`}
      style={{ animationDelay: `${delay}s` }}
      opacity="0.75"
    >
      {rays.map((ray, index) => (
        <line
          key={index}
          x1={ray.x1}
          y1={ray.y1}
          x2={ray.x2}
          y2={ray.y2}
          stroke={color}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      ))}
      <circle r="2.2" fill={color} />
    </g>
  );
}

export default function RoyalPreview({ card, reducedMotion }) {
  const name = card?.name || "Camille";
  const texts = cardTexts(card);

  return (
    <div className="preview-wrap">
      <motion.div
        animate={
          reducedMotion ? undefined : { y: [0, -8, 0], rotate: [0, -0.6, 0] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="preview-halo" aria-hidden="true" />
        <div
          className="royal-arch"
          role="img"
          aria-label={`Aperçu d'une carte de bonne année pour ${name}`}
        >
          <div className="royal-arch__inner">
            <span className="arch-ornament" aria-hidden="true">
              ✦
            </span>
            <span className="arch-star arch-star--a" aria-hidden="true">
              ✦
            </span>
            <span className="arch-star arch-star--b" aria-hidden="true">
              ✧
            </span>
            <span className="arch-star arch-star--c" aria-hidden="true">
              ✦
            </span>
            <span className="preview-bokeh preview-bokeh--a" aria-hidden="true" />
            <span className="preview-bokeh preview-bokeh--b" aria-hidden="true" />
            <span className="preview-bokeh preview-bokeh--c" aria-hidden="true" />

            <svg
              className="preview-fireworks"
              viewBox="0 0 400 300"
              aria-hidden="true"
            >
              <Burst x={84} y={92} radius={32} color="#a9c6ff" delay={0} />
              <Burst x={318} y={70} radius={24} color="#5eead4" delay={0.9} />
              <Burst x={300} y={170} radius={18} color="#f2d6a2" delay={1.7} />
            </svg>

            <Skyline className="preview-skyline" />

            <div className="preview-card" aria-hidden="true">
              <span className="preview-card__brand">{CARD_CONTENT.brand}</span>
              <div className="preview-card__name-block">
                <span className="preview-card__kicker">
                  {CARD_CONTENT.title}
                </span>
                <p className="preview-card__name">{name}</p>
              </div>
              <p className="preview-card__note">{texts.message}</p>
              <span className="preview-card__seal">✦</span>
            </div>
          </div>
        </div>

        <p className="preview-caption">Aperçu de votre carte</p>
      </motion.div>
    </div>
  );
}
