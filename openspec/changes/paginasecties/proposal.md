# Proposal

Issue: #2

## Why

Na de banner en de header (issue #1) toont de pagina nog geen inhoud. De leesclub wil dat
bezoekers meteen zien waarover de club gaat, reviews van andere leden kunnen lezen, filteren
en sorteren, en zelf een review kunnen plaatsen. Dat is de kern van Boekenhoek.

## What Changes

- Hero met eyebrow, titel, intro, twee knoppen ("Schrijf een review", "Bekijk het maandboek"),
  drie kerncijfers (berekend uit de reviews) en de boekenplank-illustratie.
- Sectie "Wat je moet weten" met drie infokaarten: Maandboek, Leesavond en Boekenruil.
- Reviewsectie met:
  - een reviewformulier met validatie per veld, eigen foutmeldingen, live teller en een
    bevestiging na verzenden (Figma-staten Leeg, Focus, Fout, Geldig, Verzonden);
  - een reviewlijst met sorteren (nieuwste/oudste), genrefilter, de teller
    "Showing x of y reviews" en een knop "Meer reviews laden".
- Footer met naam, adres en copyright.
- Tekststijlen uit Figma worden herbruikbare CSS-klassen; nieuwe herbruikbare componenten
  volgen de Figma-componenten (Input, Rating Select, Chip, Review Card, Rating, Tag, Avatar,
  Feature Card, Stat).

### Buiten scope

- Reviews bewaren tussen bezoeken (geen backend, geen `localStorage`): een nieuwe review
  bestaat enkel tijdens het huidige bezoek.
- Reviews bewerken of verwijderen.
- Zoeken in reviews.
- De kleurcontrasten die in Figma onder AA vallen, worden bewust niet aangepast (zie design.md).

## Capabilities

### New Capabilities

- `hero`: de openingssectie met introductie, knoppen, kerncijfers en illustratie.
- `club-info`: de sectie "Wat je moet weten" met de infokaarten.
- `review-form`: het formulier om een review te plaatsen, met validatie en bevestiging.
- `review-list`: de lijst met reviews, sorteren, filteren, teller en meer laden.
- `footer`: de voettekst van de pagina.

### Modified Capabilities

_Geen._

## Impact

- Nieuwe componenten in `src/components/` en een composable `src/composables/useReviews.js`.
- Nieuwe validatiehulp in `src/utils/`.
- Nieuw stijlbestand `src/styles/typography.css`; extra tokens in `src/styles/tokens.css`.
- `src/App.vue` zet alle secties samen.
- `src/assets/reviews.json` wordt gelezen, nooit gewijzigd.
- Figma: de foutmelding van het reviewveld (10 i.p.v. 20 tekens) en een Rating Select zonder
  voorselectie worden bijgewerkt zodat ontwerp en spec overeenkomen.
