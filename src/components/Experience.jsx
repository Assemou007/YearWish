import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Celebration from "./Celebration.jsx";
import Countdown from "./Countdown.jsx";
import RoyalCard from "./RoyalCard.jsx";
import SharePanel from "./SharePanel.jsx";
import Skyline from "./Skyline.jsx";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

export default function Experience({ card, onMakeAnother }) {
  const name = card.name;
  const scopeRef = useRef(null);
  const theatreRef = useRef(null);
  const stageFrameRef = useRef(null);
  const cardRef = useRef(null);
  const coverLeftRef = useRef(null);
  const coverRightRef = useRef(null);
  const plaqueRef = useRef(null);
  const timelineRef = useRef(null);
  const [opened, setOpened] = useState(false);
  const [settled, setSettled] = useState(false);
  const [blown, setBlown] = useState(false);
  const [midnight, setMidnight] = useState(false);
  const [cardStyle, setCardStyle] = useState("royale");
  const reducedMotion = usePrefersReducedMotion();
  const cardOpen = opened || settled || reducedMotion;

  // GSAP n'est chargé que sur la page carte, jamais sur l'accueil.
  useEffect(() => {
    if (reducedMotion) {
      setOpened(true);
      return undefined;
    }

    let cancelled = false;
    let context = null;

    import("gsap").then(({ default: gsap }) => {
      if (cancelled) return;

      const scope = scopeRef.current;
      const theatre = theatreRef.current;
      const stageFrame = stageFrameRef.current;
      const cardEl = cardRef.current;
      const coverLeft = coverLeftRef.current;
      const coverRight = coverRightRef.current;
      const plaque = plaqueRef.current;

      if (
        !scope ||
        !theatre ||
        !stageFrame ||
        !cardEl ||
        !coverLeft ||
        !coverRight ||
        !plaque
      ) {
        return;
      }

      context = gsap.context(() => {
        const revealItems = gsap.utils.toArray("[data-reveal]", scope);
        const sparkleItems = gsap.utils.toArray(".card-sparkle", scope);
        const isCompact = window.matchMedia("(max-width: 767px)").matches;
        const openAngle = isCompact ? 96 : 106;

        gsap.set([coverLeft, coverRight], { rotateY: 0 });
        gsap.set(cardEl, { autoAlpha: 0, y: 28, scale: 0.975 });
        gsap.set(plaque, { autoAlpha: 1, scale: 1 });
        gsap.set(revealItems, { autoAlpha: 0, y: 14 });
        gsap.set(sparkleItems, { autoAlpha: 0, scale: 0 });

        const finish = () => {
          cardEl.classList.add("is-open");
          theatre.classList.add("is-open");

          gsap.set([coverLeft, coverRight, plaque, ...sparkleItems], {
            visibility: "hidden",
            clearProps: "transform,willChange",
          });
          gsap.set([cardEl, stageFrame, ...revealItems], {
            clearProps: "transform,willChange",
          });
        };

        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            finish();
            setOpened(true);
          },
        });
        timelineRef.current = timeline;

        // 1. La carte apparaît avec sa couverture fermée.
        timeline
          .to(
            cardEl,
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: "power2.out" },
            0.25,
          )
          .to(
            plaque,
            { autoAlpha: 0, scale: 0.95, duration: 0.4, ease: "power2.in" },
            1.4,
          )
          // 2. Les deux volets s'ouvrent en 3D.
          .to(
            coverLeft,
            { rotateY: -openAngle, duration: 1.1, ease: "power3.inOut" },
            1.75,
          )
          .to(
            coverRight,
            { rotateY: openAngle, duration: 1.1, ease: "power3.inOut" },
            1.75,
          )
          .add(() => setSettled(true), 2.85)
          .to(
            revealItems,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.06,
              ease: "power2.out",
            },
            2.4,
          )
          .fromTo(
            sparkleItems,
            { autoAlpha: 0, scale: 0 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.6,
              stagger: { each: 0.03, from: "random" },
            },
            2.75,
          )
          .to(
            sparkleItems,
            {
              autoAlpha: 0,
              y: "random(-45, 45)",
              x: "random(-35, 35)",
              duration: 1.1,
              stagger: 0.015,
              ease: "power1.out",
            },
            3.35,
          );
      });
    });

    return () => {
      cancelled = true;
      if (context) context.revert();
      timelineRef.current = null;
    };
  }, [reducedMotion]);

  const skipIntro = () => {
    if (timelineRef.current) timelineRef.current.progress(1);
    setOpened(true);
  };

  const handleBlow = () => setBlown(true);

  return (
    <section
      ref={scopeRef}
      className="experience relative z-10 mx-auto w-full max-w-6xl px-3 pb-14 pt-2 sm:px-5 sm:pt-4"
      aria-label={`Carte de bonne année personnalisée pour ${name}`}
    >
      <h1 className="sr-only">Carte de bonne année personnalisée pour {name}</h1>
      <p className="sr-only" aria-live="polite">
        {blown
          ? `La bougie est soufflée. La carte de bonne année pour ${name} est ouverte. Vous pouvez la partager sur WhatsApp.`
          : opened
            ? `La carte pour ${name} est ouverte. Soufflez la bougie pour révéler le message.`
            : `La carte pour ${name} s'ouvre.`}
      </p>

      <div className="skip-row">
        <span className="eyebrow">
          <span className="eyebrow__rule" aria-hidden="true" />
          <span aria-hidden="true">✦</span>
          Une expérience Magie du Nouvel An
        </span>
        {!opened && (
          <button
            className="skip-button skip-button--inline"
            type="button"
            onClick={skipIntro}
          >
            Passer l'animation <span aria-hidden="true">→</span>
          </button>
        )}
      </div>

      <div
        ref={theatreRef}
        className={`theatre${reducedMotion ? " is-static-open" : ""}${
          opened || settled ? " is-open" : ""
        }`}
      >
        <div ref={stageFrameRef} className="stage-frame">
          <div className="stage-surface">
            <div className="stage-backdrop" aria-hidden="true">
              <div className="stage-moon" />
              <div className="stage-glow" />

              <span className="stage-star stage-star--a">✦</span>
              <span className="stage-star stage-star--b">✧</span>
              <span className="stage-star stage-star--c">✦</span>
              <span className="stage-star stage-star--d">✧</span>
              <span className="stage-star stage-star--e">✦</span>

              <Skyline className="stage-skyline" />
            </div>

            <div className="stage-countdown">
              <Countdown onZero={() => setMidnight(true)} />
            </div>

            <div className="card-layer">
              <RoyalCard
                card={card}
                styleId={cardStyle}
                reducedMotion={reducedMotion}
                opened={cardOpen}
                blown={blown}
                onBlow={handleBlow}
                cardRef={cardRef}
                coverLeftRef={coverLeftRef}
                coverRightRef={coverRightRef}
                plaqueRef={plaqueRef}
              />
            </div>
          </div>
        </div>
      </div>

      <Celebration
        active={blown || midnight}
        confetti={blown}
        reducedMotion={reducedMotion}
      />

      <AnimatePresence>
        {blown && (
          <motion.div
            key="share"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <SharePanel
              card={card}
              styleId={cardStyle}
              onSelectStyle={setCardStyle}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {blown && (
        <motion.button
          className="fab-make"
          type="button"
          onClick={onMakeAnother}
          initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={reducedMotion ? undefined : { y: -2, scale: 1.04 }}
          whileTap={reducedMotion ? undefined : { scale: 0.97 }}
          transition={{
            duration: 0.55,
            delay: reducedMotion ? 0 : 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="fab-make__spark" aria-hidden="true">
            ✦
          </span>
          Créer une autre carte
        </motion.button>
      )}
    </section>
  );
}
