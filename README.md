# Magie du Nouvel An

Petit site de cartes de vœux personnalisées pour souhaiter une bonne année, construit avec React et Vite. Un prénom, un lien, et une jolie surprise à partager.

## Lancer sur son ordinateur

```bash
npm install
npm run dev
```

Ouvrez ensuite l'adresse affichée par Vite (en général `http://localhost:5173`).

## Construire pour la publication

```bash
npm run build
npm run preview
```

Le dossier `dist/` contient le site prêt à être publié sur Vercel, GitHub Pages, Cloudflare Pages ou tout autre hébergement statique. Le fichier `vercel.json` redirige `/carte` vers `index.html`.

## Déployer sur Vercel

Le projet est prêt pour Vercel :

1. Poussez le code sur GitHub, puis importez le dépôt dans Vercel (cadre détecté : Vite, commande `npm run build`, dossier `dist`).
2. Déployez. Les statistiques de visite (`@vercel/analytics`) et les mesures de vitesse (`@vercel/speed-insights`) sont déjà branchées dans `src/main.jsx` ; elles s'activent automatiquement sur Vercel, sans variable à ajouter.
3. Facultatif : définissez `VITE_SITE_URL` dans les réglages Vercel (par exemple `https://votre-site.vercel.app/`) pour les aperçus de partage.

Pour voir les statistiques : tableau de bord Vercel → projet → onglet **Analytics** (visites) et **Speed Insights** (performances).

## Comment ça marche

- Saisissez un prénom (obligatoire), votre prénom (facultatif) et une note personnalisée (facultative).
- Sans note, la carte affiche un message de bonne année générique. Avec une note, c'est elle qui est mise en avant.
- Le site crée une URL contenant les informations, par exemple `?pour=Alice&de=Alex&note=Bonne%20ann%C3%A9e%20%C3%A0%20toi`.
- La personne qui ouvre ce lien entre dans une expérience en trois temps :
  1. **Le compte à rebours** avant la nouvelle année s'affiche au-dessus de la carte scellée.
  2. **La carte s'ouvre** en 3D (un clic sur « Passer l'animation » permet d'aller plus vite).
  3. **La bougie** : la personne fait un vœu puis clique sur « Souffler la bougie ». Le message, les vœux et la signature se révèlent, avec feux d'artifice et confettis.
- À minuit (fin du compte à rebours), un bouquet de feux d'artifice se déclenche tout seul.
- La carte peut ensuite être partagée sur WhatsApp, copiée en lien, ou téléchargée en image (1080 × 1350) dans quatre styles.
- La musique est un enregistrement libre de droits de « Auld Lang Syne » par le U.S. Navy Band (domaine public), hébergé dans le projet. Un bouton dans la barre du haut coupe le son.

## Structure

```
index.html              page hôte de Vite
src/
  App.jsx               état de l'application et navigation par URL
  main.jsx              point d'entrée React
  styles.css            styles du site
  assets/fonts/         polices locales (Instrument Serif et Inter)
  assets/music/         Auld Lang Syne (domaine public)
  components/           vues et éléments d'interface
    Celebration.jsx     feux d'artifice et confettis (canvas)
    Countdown.jsx       compte à rebours avant la nouvelle année
    Candle.jsx          bougie à souffler
    RoyalCard.jsx       carte à ouverture 3D
    Skyline.jsx         silhouette de ville pour la scène
  hooks/useMusic.js     lecture de la musique
  lib/card.js           nettoyage des champs et création des liens
  lib/cardContent.js    textes de la carte (message générique, vœux)
  lib/cardImage.js      génération de l'image de la carte
  lib/countdown.js      calcul du compte à rebours
public/
  manifest.webmanifest  manifeste PWA
  sw.js                 service worker pour le mode hors ligne
```

## À savoir

- Le site n'enregistre rien sur un serveur : prénom, expéditeur et note tiennent dans le lien.
- Les polices Instrument Serif (titres) et Inter (textes) sont hébergées localement dans `src/assets/fonts/`. L'interface reprend le style « verre dépoli » (glassmorphisme) sur une palette encre, ardoise et bleu glacé.
- Les feux d'artifice et les confettis sont dessinés sur un canvas, sans bibliothèque externe. Si le visiteur préfère réduire les animations (`prefers-reduced-motion`), les particules sont désactivées et la carte reste lisible.
- Le bouton de partage natif dépend du navigateur et de l'appareil. Si indisponible, « Copier le lien » et WhatsApp restent proposés.

## Crédit musique

- « Auld Lang Syne » : U.S. Navy Band (œuvre du gouvernement américain, domaine public).
