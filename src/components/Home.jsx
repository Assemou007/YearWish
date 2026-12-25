import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import RoyalPreview from "./RoyalPreview.jsx";
import {
  NAME_MAX,
  NOTE_MAX,
  SENDER_MAX,
  cleanName,
  cleanNote,
  cleanSender,
} from "../lib/card.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Home({ onCreate, autoFocus = false }) {
  const [recipient, setRecipient] = useState("");
  const [sender, setSender] = useState("");
  const [note, setNote] = useState("");
  const inputRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const previewCard = {
    name: cleanName(recipient) || "Camille",
    sender: cleanSender(sender),
    note: cleanNote(note),
  };

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = cleanName(recipient);
    if (!name) {
      inputRef.current?.focus();
      return;
    }
    onCreate({ name, sender: cleanSender(sender), note: cleanNote(note) });
  };

  return (
    <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center gap-12 px-5 pb-14 pt-5 sm:px-8 sm:pt-8 lg:grid lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-10 lg:pb-20 lg:pt-10">
      <motion.div
        variants={container}
        initial={reducedMotion ? false : "hidden"}
        animate="show"
        className="relative z-10 w-full max-w-2xl text-center lg:text-left"
      >
        <motion.div
          variants={item}
          className="flex justify-center lg:justify-start"
        >
          <span className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            <span aria-hidden="true">✦</span>
            Nouvel An · Une attention qui brille
            <span aria-hidden="true">✦</span>
            <span
              className="eyebrow__rule eyebrow__rule--right"
              aria-hidden="true"
            />
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 font-display text-[clamp(3.6rem,8vw,6.4rem)] font-normal leading-[0.96] tracking-[-0.02em] text-frost-50"
        >
          Faites briller
          <br />
          <span className="title-gradient italic">la nouvelle année</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-xl text-[0.95rem] leading-7 text-frost-100/75 sm:text-base lg:mx-0"
        >
          Un prénom, un lien, et une carte de vœux animée à offrir sur
          WhatsApp : compte à rebours avant minuit, carte à ouvrir, bougie à
          souffler, puis feux d'artifice et confettis. Une attention qui brille,
          rien que pour eux.
        </motion.p>

        <motion.form
          variants={item}
          onSubmit={handleSubmit}
          className="mx-auto mt-9 max-w-xl lg:mx-0"
          aria-labelledby="recipient-label"
        >
          <label
            id="recipient-label"
            htmlFor="recipient"
            className="font-royal text-[0.56rem] uppercase tracking-[0.28em] text-gold-200/75"
          >
            À qui souhaitez-vous envoyer vos vœux ?
          </label>
          <div className="input-shell mt-4">
            <input
              ref={inputRef}
              id="recipient"
              name="recipient"
              className="input-royal"
              maxLength={NAME_MAX}
              autoComplete="off"
              placeholder="Écrivez son prénom…"
              value={recipient}
              onChange={(event) => setRecipient(event.target.value)}
              required
            />
            <button className="btn-gold" type="submit">
              Créer ma carte
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="voeux-fields">
            <div className="voeux-field">
              <label className="voeux-label" htmlFor="sender">
                De la part de
                <span className="voeux-optional">facultatif</span>
              </label>
              <input
                id="sender"
                name="sender"
                className="voeux-input"
                maxLength={SENDER_MAX}
                autoComplete="off"
                placeholder="Votre prénom — ex. Alex"
                value={sender}
                onChange={(event) => setSender(event.target.value)}
              />
            </div>

            <div className="voeux-field">
              <div className="voeux-label-row">
                <label className="voeux-label" htmlFor="note">
                  Note personnalisée
                  <span className="voeux-optional">facultatif</span>
                </label>
                <span className="voeux-count" aria-hidden="true">
                  {note.length}/{NOTE_MAX}
                </span>
              </div>
              <textarea
                id="note"
                name="note"
                rows={3}
                className="voeux-input voeux-textarea"
                maxLength={NOTE_MAX}
                placeholder="Un petit mot personnel pour la personne…"
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
              <p className="voeux-hint">
                Sans note, la carte affiche un message de bonne année
                générique.
              </p>
            </div>
          </div>

          <p className="mt-3 text-[0.68rem] leading-5 text-frost-100/65">
            Votre carte sera accessible grâce à un lien personnel. Aucune
            inscription, aucune donnée enregistrée.
          </p>
        </motion.form>

        <motion.ul
          variants={item}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-royal text-[0.48rem] uppercase tracking-[0.22em] text-gold-100/55 lg:justify-start"
        >
          <li>✦ Lien personnel</li>
          <li>✦ Carte animée</li>
          <li>✦ Feux d'artifice &amp; confettis</li>
        </motion.ul>

        <motion.p
          variants={item}
          className="mt-10 font-royal text-[0.45rem] uppercase tracking-[0.32em] text-frost-100/55"
        >
          Fait avec <span className="text-berry-400">♥</span> pour être partagé
        </motion.p>
      </motion.div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
      >
        <RoyalPreview card={previewCard} reducedMotion={reducedMotion} />
      </motion.div>
    </section>
  );
}
