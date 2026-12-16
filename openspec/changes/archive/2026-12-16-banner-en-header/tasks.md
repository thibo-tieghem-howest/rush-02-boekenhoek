# Tasks

## 1. Design tokens en basisstijlen

- [x] 1.1 Maak `src/styles/tokens.css` met primitives, semantische kleuren (Light + Dark), spacing, radius, typografie en schaduw uit Figma; controleer in DevTools dat `--color-bg-brand` #1F7368 is
- [x] 1.2 Maak `src/styles/base.css` (reset, DM Sans, `bg/page`-achtergrond, focusstijl) en laad beide in `src/main.js`; controleer dat de pagina de crème achtergrond krijgt

## 2. Thema

- [x] 2.1 Schrijf de composable `src/composables/useTheme.js` (systeemvoorkeur, keuze, `localStorage` met `try/catch`) en controleer de scenario's uit de spec `theme` in de browser
- [x] 2.2 Voeg in `index.html` het inline script toe dat het thema (bewaarde keuze of systeemvoorkeur) vóór de eerste render op `<html>` zet; controleer dat herladen in donker geen lichte flits geeft

## 3. Herbruikbare componenten

- [x] 3.1 Bouw `BaseButton.vue` (primary/secondary, medium/large, hover, focus) en controleer de varianten tegen Figma
- [x] 3.2 Bouw `NavLink.vue` en `SiteLogo.vue` en controleer hover-kleur `text/brand`
- [x] 3.3 Bouw `ThemeToggle.vue` met `defineModel`, `role="switch"` en `aria-checked`; controleer klik, Enter/Spatie en de knoppositie in beide thema's

## 4. Banner en header

- [x] 4.1 Bouw `AnnouncementBar.vue` met sluitknop (`close`-event, `aria-label`) en controleer de scenario's uit de spec `banner`
- [x] 4.2 Bouw `SiteHeader.vue` met desktop- en mobiele layout via grid-areas; controleer op 360, 390, 768 en 1440 px dat er geen horizontale scroll is
- [x] 4.3 Zet banner en header samen in `App.vue` en vergelijk met de Figma-frames Desktop/Mobile in Light en Dark

## 5. Afronding

- [x] 5.1 `npm run lint` en `npm run build` slagen

## Workflow follow-up

- Pull request naar `main` met verwijzing naar issue #1 (`closes #1`).
- Na merge: `openspec archive banner-en-header`.
