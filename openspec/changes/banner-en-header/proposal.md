# Proposal

Issue: #1

## Why

De pagina is nog leeg. De aankondigingsbalk en de header vormen de bovenkant van elke weergave
en bevatten de basis waar alle andere secties op steunen: de design tokens uit Figma, de
herbruikbare knop en de themawissel. Door die eerst te bouwen kunnen de volgende secties
(hero, features, reviews) meteen dezelfde tokens en componenten hergebruiken.

## What Changes

- Design tokens uit de Figma-variabelen (collecties `Primitives`, `Color` met modes Light/Dark,
  `Spacing`, `Radius`) en de Figma-tekststijlen worden CSS custom properties.
- Een aankondigingsbalk met de leesavond-boodschap die de bezoeker kan sluiten.
- Een header met logo, navigatie (Reviews, Maandboek, Leesavond), themawissel en de knop
  "Word lid", met een desktop- en mobiele opstelling.
- Een themawissel tussen licht en donker die standaard `prefers-color-scheme` volgt en een
  expliciete keuze bewaart.
- Herbruikbare componenten voor knop (Primary/Secondary, Medium/Large), navigatielink, logo
  en themawissel, met de hover-staten uit Figma.

### Buiten scope

- Hero, "Wat je moet weten", de reviewsectie en de footer (eigen changes).
- De doelen van de navigatielinks bestaan nog niet; ze krijgen nu al hun anker
  (`#reviews`, `#maandboek`, `#leesavond`), maar de secties zelf volgen later.
- De knop "Word lid" heeft nog geen functionaliteit (geen ledenformulier in het ontwerp).
- Het onthouden dat de banner gesloten is over paginaladingen heen.

## Capabilities

### New Capabilities

- `banner`: de aankondigingsbalk bovenaan de pagina, met boodschap en sluitknop.
- `theme`: licht/donker thema, standaardkeuze, themawissel en het bewaren van de keuze.
- `layout`: paginaopbouw en header (logo, navigatie, acties), responsive gedrag en de design
  tokens waarop alle onderdelen steunen.

### Modified Capabilities

_Geen._

## Impact

- Nieuwe bestanden in `src/styles/` (tokens en basisstijlen) en `src/components/`.
- Nieuwe composable in `src/composables/` voor het thema.
- `src/App.vue` en `src/main.js` worden aangepast om de onderdelen samen te zetten en de
  stijlen te laden.
- Geen nieuwe dependencies: iconen komen uit het al geïnstalleerde `lucide-vue-next`.
