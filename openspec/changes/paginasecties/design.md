# Design

## Context

Banner, header, tokens en thema bestaan al (change `banner-en-header`). Het Figma-bestand heeft
voor deze secties de componenten Stat, Illustration/Bookshelf, Feature Card, Input (Text /
Select / Textarea / Dropdown met staten Default, Hover, Focus, Error, Valid), Radio, Rating
Select, Review Form (Leeg / Focus / Fout / Geldig / Verzonden), Chip, Review Card, Rating, Star,
Tag, Avatar en Footer, en 21 tekststijlen waarvan vijf met een `Mobile/`-variant.

## Goals / Non-Goals

**Goals:**
- Elke Figma-component die meer dan eens voorkomt, wordt een Vue-component met de
  Figma-varianten als props.
- Tekststijlen herbruikbaar maken zonder ze in elk component opnieuw te schrijven.
- Eén bron van waarheid voor de reviews, die hero, sectietitel en lijst samen gebruiken.

**Non-Goals:**
- Geen state-library (Pinia): één composable volstaat voor deze one-page app.
- Geen formulierbibliotheek (VeeValidate e.d.): de regels zijn eenvoudig en moeten uitlegbaar
  blijven.

## Decisions

### Tekststijlen als CSS-klassen in `typography.css`
Elke Figma-tekststijl wordt een klasse met dezelfde naam: `Heading/H2` → `.text-heading-h2`.
De `Mobile/`-varianten zitten in dezelfde klasse via een media query (onder 768 px), zodat een
component enkel `.text-heading-h2` hoeft te kennen. De waarden staan als tokens in
`tokens.css` (`--font-heading-h2-size`, ...).
- Alternatief: per component de vier font-eigenschappen herhalen met `var()`. Werkt, maar
  dupliceert de combinatie en vergeet makkelijk de mobiele variant.

### `useReviews()` als gedeelde bron
Een composable met module-level state (zoals `useTheme`):
- `reviews`: een `ref` met een **kopie** van `reviews.json` (`structuredClone`), zodat het
  JSON-bestand nooit gemuteerd wordt.
- `addReview(input)`: voegt een review toe met een nieuw `id`, de datum van vandaag en het
  genre van het gekozen boek.
- `computed`: `genres`, `books` (unieke titels, alfabetisch), `bookGenres` (titel → genre),
  `averageRating`.
De hero, de sectietitel en de lijst lezen allemaal uit dezelfde refs, dus alles werkt bij
zonder events door te geven.

### Sorteren, filteren en pagineren in `ReviewList` met `computed`
`filteredReviews` → `sortedReviews` → `visibleReviews` (eerste `visibleCount`). Een `watch` op
filter en sortering zet `visibleCount` terug op 6. Gelijke datums sorteren op `id`, zodat de
laatst toegevoegde review als nieuwste geldt. Filter en sortering zitten in `ReviewsSection`
als `ref` en gaan met `v-model` naar de lijst, zodat de sectie ze na een nieuwe review kan
resetten (spec: nieuwe review bovenaan).

### Validatie als pure functie
`src/utils/validateReview.js` exporteert `validateReview(values, books)` → object met per veld
een foutmelding of `''`. Pure functie: geen Vue, makkelijk te lezen en te testen. Het formulier
houdt `touched` per veld bij: een fout wordt enkel getoond als het veld aangeraakt (blur) of
het formulier verzonden is. Omdat de fouten een `computed` zijn, verdwijnen ze vanzelf zodra
de invoer geldig is.

### Figma "Input" wordt `FormField.vue`
Eén component met prop `type` (`text`, `select`, `textarea`), `defineModel` voor de waarde,
props `label`, `error`, `isValid`, `options`, `placeholder` en een optionele `describedBy`
(voor de teller). Het genereert unieke id's met `useId()` (Vue 3.5) voor label, veld en
foutmelding. Via `defineExpose({ focus })` kan het formulier het eerste foute veld focussen.
De Figma-variant "Dropdown" (sorteerknop) is visueel anders (compact, geen label) en wordt
`SortSelect.vue`.

### Scores als native radioknoppen
`RatingSelect.vue` is een `<fieldset>` met `<legend>` en vijf `<input type="radio">`. Zo werken
pijltjestoetsen en schermlezers zonder extra code. De ronde Figma-stijl komt van
`appearance: none` op de input zelf.

### Illustratie als Vue-component met tokens
`src/assets/boeken.svg` bevat vaste hex-kleuren en zou in dark mode niet wisselen. De vormen
uit dat bestand worden een inline SVG in `BookshelfIllustration.vue`, met `fill` op de
`--color-illustration-*`- en `--color-bg-illustration`-tokens, zoals in Figma. Het SVG-bestand
blijft ongewijzigd.

### Iconen uit `lucide-vue-next`
BookOpen, Calendar, Repeat (infokaarten), ChevronDown (keuzelijsten), CircleAlert (fout),
Check (geldig), CircleCheck (bevestiging) en Star (rating, gevuld via `fill="currentColor"`).

## Risks / Trade-offs

- [Contrast onder AA in light mode, bewust zo gekozen] De eyebrow-tekst (`text/accent` op
  `bg/page`/`bg/section`, 1,8–2,0:1), de veldranden (`border/default`/`border/control` op wit,
  1,3–1,9:1), de placeholdertekst (2,7:1) en de lege/gevulde sterren (2,2:1) halen AA niet. De
  student koos ervoor de Figma-kleuren te behouden. Beperking van de schade: elk veld heeft een
  zichtbaar label, de placeholder is nooit de enige info, de score staat ook als tekst voor
  schermlezers en de eyebrow is decoratief naast een `h2`/`h1`. → Te herbekijken in Figma.
- [Afwijking van Figma: geen voorselectie bij de score] Figma toont score 4 als standaard; dat
  botst met "Beoordeling verplicht". In Figma gebruiken de staten Leeg, Focus en Fout nu de
  bestaande variant `Score=Geen`, en de staat Fout toont "Kies een score van 1 tot 5.".
- [Afwijking van Figma: minimumlengte 10 i.p.v. 20 tekens] CLAUDE.md legt 10 vast; de
  foutmelding in Figma wordt aangepast.
- [Nieuwe reviews verdwijnen bij herladen] Bewust buiten scope (zie proposal).
- [Datum van vandaag in lokale tijd] De datum wordt als `YYYY-MM-DD` in lokale tijd gemaakt en
  in UTC geformatteerd, zodat "16 dec" niet verspringt naar "15 dec" door tijdzones.
