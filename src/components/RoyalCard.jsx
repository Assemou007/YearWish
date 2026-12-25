import { CARD_CONTENT, cardTexts } from "../lib/cardContent.js";
import Candle from "./Candle.jsx";

const SPARKLES = [
  { left: "3%", top: "14%", char: "✦", size: "0.85rem" },
  { left: "12%", top: "4%", char: "✧", size: "0.6rem" },
  { left: "28%", top: "10%", char: "✦", size: "0.55rem" },
  { left: "48%", top: "2%", char: "✦", size: "0.75rem" },
  { left: "67%", top: "8%", char: "✧", size: "0.6rem" },
  { left: "86%", top: "3%", char: "✦", size: "0.9rem" },
  { left: "95%", top: "18%", char: "✧", size: "0.55rem" },
  { left: "2%", top: "44%", char: "✧", size: "0.65rem" },
  { left: "97%", top: "48%", char: "✦", size: "0.7rem" },
  { left: "8%", top: "76%", char: "✦", size: "0.6rem" },
  { left: "24%", top: "94%", char: "✧", size: "0.7rem" },
  { left: "52%", top: "98%", char: "✦", size: "0.55rem" },
  { left: "76%", top: "92%", char: "✦", size: "0.8rem" },
  { left: "93%", top: "78%", char: "✧", size: "0.6rem" },
];

export default function RoyalCard({
  card,
  styleId = "ivoire",
  reducedMotion,
  opened,
  blown,
  onBlow,
  cardRef,
  coverLeftRef,
  coverRightRef,
  plaqueRef,
}) {
  const C = CARD_CONTENT;
  const T = cardTexts(card);
  const name = card.name;

  return (
    <article
      ref={cardRef}
      className={`royal-card royal-card--${styleId}${
        opened ? " is-open" : ""
      }${blown ? " is-blown" : ""}${
        reducedMotion ? " is-static-open" : ""
      }`}
      aria-label={`Carte de bonne année pour ${name}`}
    >
      <div className="royal-card__inner">
        <div className="royal-card__content">
          <div data-reveal className="card-monogram" aria-hidden="true">
            ✦
          </div>
          <p data-reveal className="card-noel">
            {C.title}
          </p>
          <p data-reveal className="card-kicker">
            {C.kicker}
          </p>
          <h2 data-reveal className="card-name">
            {name}
          </h2>
          <div data-reveal className="card-divider" aria-hidden="true">
            <span>✦</span>
          </div>

          <div data-reveal className="card-candle-stage">
            <Candle blown={blown} />
            {!blown ? (
              <>
                <p className="card-wish-hint">
                  Fais un vœu… puis souffle la bougie
                </p>
                <button
                  type="button"
                  className="candle-blow"
                  onClick={onBlow}
                  disabled={!opened}
                  tabIndex={opened ? 0 : -1}
                >
                  Souffler la bougie <span aria-hidden="true">✦</span>
                </button>
              </>
            ) : (
              <p className="card-wish-sent" role="status">
                Vœu soufflé ✦
              </p>
            )}
          </div>

          <div
            className={`card-blessing${blown ? " is-visible" : ""}`}
            aria-hidden={!blown}
          >
            <div className="card-blessing__inner">
              <p className="card-message">{T.message}</p>
              <ul className="card-wishes">
                {T.wishes.map((wish) => (
                  <li key={wish}>{wish}</li>
                ))}
              </ul>
              <p className="card-signature">{T.signature}</p>
            </div>
          </div>

          <p className="card-fineprint">{C.fineprint}</p>
        </div>

        <span className="ink-corner ink-corner--tl" aria-hidden="true">
          <span>✦</span>
        </span>
        <span className="ink-corner ink-corner--tr" aria-hidden="true">
          <span>✦</span>
        </span>
        <span className="ink-corner ink-corner--bl" aria-hidden="true">
          <span>✦</span>
        </span>
        <span className="ink-corner ink-corner--br" aria-hidden="true">
          <span>✦</span>
        </span>
      </div>

      <div
        ref={coverLeftRef}
        className="cover-half cover-half--left"
        aria-hidden="true"
      >
        <div className="cover-face cover-face--front">
          <span className="cover-corner cover-corner--top">✦</span>
          <span className="cover-corner cover-corner--bottom">✦</span>
        </div>
        <div className="cover-face cover-face--back">
          <span className="absolute inset-0 grid place-items-center text-4xl text-gold-300/25">
            ✦
          </span>
        </div>
      </div>

      <div
        ref={coverRightRef}
        className="cover-half cover-half--right"
        aria-hidden="true"
      >
        <div className="cover-face cover-face--front">
          <span className="cover-corner cover-corner--top">✦</span>
          <span className="cover-corner cover-corner--bottom">✦</span>
        </div>
        <div className="cover-face cover-face--back">
          <span className="absolute inset-0 grid place-items-center text-4xl text-gold-300/25">
            ✦
          </span>
        </div>
      </div>

      <div ref={plaqueRef} className="cover-overlay" aria-hidden="true">
        <p className="cover-brand">{C.brand}</p>
        <div className="cover-cartouche">
          <p className="cover-kicker">{C.title}</p>
          <p className="cover-for">{C.kicker}</p>
          <p className="cover-name">{name}</p>
          <span className="wax-seal">✦</span>
        </div>
        <p className="cover-footer">Une attention qui brille</p>
      </div>

      <div className="card-sparkles" aria-hidden="true">
        {SPARKLES.map((sparkle, index) => (
          <span
            key={`${sparkle.left}-${sparkle.top}-${index}`}
            className="card-sparkle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              fontSize: sparkle.size,
              animationDelay: `${index * 0.07}s`,
            }}
          >
            {sparkle.char}
          </span>
        ))}
      </div>
    </article>
  );
}
