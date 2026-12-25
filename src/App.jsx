import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Background from "./components/Background.jsx";
import Experience from "./components/Experience.jsx";
import Footer, { SupportDock } from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import Topbar from "./components/Topbar.jsx";
import { useMusic } from "./hooks/useMusic.js";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion.js";
import {
  makeCardLink,
  normalizeCard,
  readCardFromUrl,
} from "./lib/card.js";

const HOME_TITLE = "Magie du Nouvel An — Une attention qui brille";

export default function App() {
  const [card, setCard] = useState(() => readCardFromUrl());
  const [view, setView] = useState(() => (readCardFromUrl() ? "greeting" : "home"));
  const focusHomeRef = useRef(false);
  const firstViewRef = useRef(true);
  const reducedMotion = usePrefersReducedMotion();
  const music = useMusic();

  useEffect(() => {
    document.title =
      view === "greeting" && card
        ? `Bonne Année, ${card.name} ! — Magie du Nouvel An`
        : HOME_TITLE;
  }, [view, card]);

  useEffect(() => {
    if (firstViewRef.current) {
      firstViewRef.current = false;
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [view, card, reducedMotion]);

  useEffect(() => {
    if (view === "home") focusHomeRef.current = false;
  }, [view]);

  useEffect(() => {
    const handlePopState = () => {
      const next = readCardFromUrl();
      if (next) {
        setCard(next);
        setView("greeting");
      } else {
        setCard(null);
        setView("home");
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleCreate = (data) => {
    const clean = normalizeCard(data);
    if (!clean.name) return;

    window.history.pushState({}, "", makeCardLink(clean));
    setCard(clean);
    setView("greeting");
  };

  const handleMakeAnother = () => {
    window.history.pushState({}, "", window.location.pathname);
    focusHomeRef.current = true;
    setCard(null);
    setView("home");
  };

  return (
    <div className="site-shell">
      <Background />
      <Topbar music={music} />

      <main className="relative z-10 flex flex-1 flex-col">
        <AnimatePresence mode="wait" initial={false}>
          {view === "home" || !card ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-1 flex-col"
            >
              <Home onCreate={handleCreate} autoFocus={focusHomeRef.current} />
            </motion.div>
          ) : (
            <motion.div
              key={`greeting-${card.name}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <Experience card={card} onMakeAnother={handleMakeAnother} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      <SupportDock />
    </div>
  );
}
