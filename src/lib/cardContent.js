// Contenu affiché sur la carte de vœux, partagé par la carte à l'écran et l'image téléchargée.
export const CARD_CONTENT = {
  brand: "Magie du Nouvel An",
  title: "Bonne Année",
  kicker: "pour",
  defaultMessage:
    "Bonne Année ! Que cette nouvelle année t'apporte joie, santé, réussite et de beaux moments à partager.",
  wishes: [
    "Que chaque jour de l'année t'apporte joie, santé et tendresse.",
    "Que tes projets trouvent leur chemin et brillent de mille feux.",
    "Que mille petits bonheurs fleurissent sur ton chemin.",
    "Que la paix habite ton foyer et que la lumière guide tes pas.",
    "Que cette année t'offre amour, réussite et de grandes joies.",
  ],
  signature: "Avec toute mon affection",
  fineprint: "Magie du Nouvel An · Une attention qui brille",
};

// Textes de la carte : note personnalisée si elle existe, sinon message générique.
export function cardTexts(card) {
  const note = (card?.note || "").trim();
  const sender = (card?.sender || "").trim();
  return {
    message: note || CARD_CONTENT.defaultMessage,
    wishes: note ? CARD_CONTENT.wishes.slice(0, 3) : CARD_CONTENT.wishes,
    signature: sender
      ? `${CARD_CONTENT.signature}, ${sender}`
      : CARD_CONTENT.signature,
    personalized: Boolean(note),
  };
}
