# FINORA — Hybrid project presentation

A responsive project website with an optional full-screen presentation mode, inspired by the two Gachon Web Programming team references and built from the supplied 11-slide FINORA PowerPoint.

## Run locally

Open `index.html` in a modern browser. No build step or package installation is required.

## Files

- `index.html` — all project sections and semantic page structure
- `styles.css` — responsive visual system and presentation mode
- `app.js` — sample transaction interaction, navigation, and slide controls
- `assets/dashboard-reference.png` — dashboard concept image extracted from the supplied FINORA presentation

## Interactions

- Scroll navigation between project sections
- `Present` opens an 11-part slide-style presentation with previous/next, slide dots, keyboard arrows, Escape, and fullscreen
- The sample transaction form updates the displayed sample balance and recent activity in memory only

## Important project-scope note

The live app (`app/`) runs fully in the browser: HTML/CSS/JavaScript, Chart.js and Lucide, with two live external APIs — ExchangeRate-API (`https://open.er-api.com/v6/`) for KRW exchange rates and CoinGecko (`https://api.coingecko.com/api/v3/`) for crypto prices — and localStorage for saved records. The original PowerPoint proposed a Node.js/Express/SQLite backend; that was replaced by this browser-only design. There is no real bank connection. The transaction form is a temporary browser-only demonstration using fictional data. The dashboard visual is a concept image from the supplied proposal.
