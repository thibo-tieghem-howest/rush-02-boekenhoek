# Design

## Context

De app is een lege Vue 3 + Vite-starter (`App.vue` toont enkel een `<h1>`). Er zijn nog geen
stijlen of componenten. Het Figma-bestand bevat vier variabelencollecties: `Primitives`
(ruwe kleuren), `Color` (semantische kleuren met modes Light en Dark, als alias naar een
primitive), `Spacing` en `Radius`, plus tekststijlen en één effectstijl (`Shadow/Knob`).
De Figma-componenten Button, Nav Link, Logo, Theme Toggle en Announcement Bar hebben elk
varianten (Default/Hover, Light/Dark, Desktop/Mobile).

## Goals / Non-Goals

**Goals:**
- Eén bron voor tokens in CSS die 1-op-1 te herleiden is naar Figma.
- Componenten die even herbruikbaar zijn als in Figma: dezelfde varianten worden props.
- Thema-logica die ook door latere onderdelen gebruikt kan worden.

**Non-Goals:**
- Geen CSS-framework of preprocessor (geen Tailwind, geen Sass).
- Geen automatische export van Figma-tokens (bv. Style Dictionary); de tokens worden met de
  hand overgenomen, met de Figma-naam als leidraad.

## Decisions

### Tokens in twee lagen, net als in Figma
`src/styles/tokens.css` bevat eerst de primitives (`--navy-900`, `--teal-700`, ...) en daarna
de semantische tokens (`--color-bg-brand: var(--teal-700)`). Dark mode overschrijft enkel de
semantische laag. Zo blijft de alias-structuur uit Figma zichtbaar en hoeft een component nooit
te weten welk thema actief is.
- Alternatief: alleen semantische tokens met hex-waarden per thema. Eenvoudiger, maar dan
  verdwijnt het verband met de Figma-primitives.

Naamgeving: de `/` uit Figma wordt `-`, met een prefix per collectie: `bg/brand` →
`--color-bg-brand`, `space/5` → `--space-5`, `radius/full` → `--radius-full`. Dit zijn exact
de namen die Figma Dev Mode zelf genereert. Tekststijlen worden `--font-<stijl>-size`,
`-weight`, `-line-height` (bv. `Title/Logo` → `--font-title-logo-size`); letter-spacing in
procenten wordt `em` (`-2.5%` → `-0.025em`).

### Dark mode via een opgelost `data-theme` op `<html>`
`<html>` krijgt altijd `data-theme="light"` of `"dark"`: de bewaarde keuze als die geldig is,
anders de waarde van `prefers-color-scheme`. De CSS kent daardoor maar één dark-blok
(`:root[data-theme='dark']`).
- Alternatief 1: `@media (prefers-color-scheme: dark)` plus een `data-theme`-override. Werkt
  ook zonder JavaScript, maar vraagt alle dark-waarden twee keer in de CSS. De app draait
  toch al volledig op JavaScript (Vue), dus die winst is er niet.
- Alternatief 2: een klasse `.dark` op een wrapper in `App.vue`. Werkt niet voor `body`- en
  scrollbar-kleuren en geeft een flits van het verkeerde thema voor Vue mount.

### Thema-logica in een composable `useTheme()`
Een module-level `ref` (gedeeld door alle aanroepers) houdt de keuze bij: `'light'`, `'dark'`
of `null` (= volg systeem). Een `computed` `isDark` combineert keuze en `matchMedia`. Een
`watch` schrijft `data-theme` en `localStorage`. `localStorage`-toegang zit in `try/catch`
(spec: geen fout bij geblokkeerde opslag).

### Componenten volgen de Figma-componenten
| Figma-component     | Vue-component             | Props uit varianten                                |
| ------------------- | ------------------------- | -------------------------------------------------- |
| Button              | `BaseButton.vue`          | `variant` (primary/secondary), `size` (medium/large), `href` (optioneel → `<a>`) |
| Nav Link            | `NavLink.vue`             | `href`, `label`                                    |
| Logo                | `SiteLogo.vue`            | geen                                               |
| Theme Toggle        | `ThemeToggle.vue`         | `v-model` (boolean `isDark`) via `defineModel`     |
| Announcement Bar    | `AnnouncementBar.vue`     | `message`; emit `close`                            |
| Header              | `SiteHeader.vue`          | geen: de navigatielinks staan intern, enkel de header gebruikt ze |

De hover-varianten worden CSS `:hover`, niet aparte props. `ThemeToggle` krijgt `v-model`
omdat het een tweerichtingsbinding op één waarde is; `SiteHeader` koppelt dat aan `useTheme`.
De banner bepaalt niet zelf of hij zichtbaar is: `App.vue` beheert `isBannerVisible` en
reageert op `close`, zodat het component herbruikbaar blijft.

### Iconen uit `lucide-vue-next`
Figma gebruikt Lucide-iconen (Close → `X`, Book → `BookOpen`, Sun, Moon). Die komen uit
`lucide-vue-next` in plaats van gedownloade SVG's, zodat kleur via `currentColor` en de tokens
loopt.

### Responsive header met één breekpunt
Onder 768 px wordt de header een kolom met twee rijen (Figma Mobile); de paddings wisselen
van `--space-30` naar `--space-6`. De themawissel verhuist naar de tweede rij. Dat gebeurt met
CSS grid-areas, zodat de DOM-volgorde (logo → nav → acties) gelijk blijft voor toetsenbord en
schermlezer.

### Navigatie-ankers
Het Figma-prototype laat "Maandboek" en "Leesavond" beide naar de sectie "Wat je moet weten"
scrollen. In code krijgen ze elk een eigen anker (`#maandboek`, `#leesavond`), zodat ze later
op de juiste feature card kunnen landen.

## Risks / Trade-offs

- [Dark `bg/brand` haalde geen AA met witte tekst (4,46:1)] → In overleg aangepast in Figma
  én code: `bg/brand` Dark → `teal/700`, `bg/brand-hover` Dark → `teal/800`.
- [Oranje zon op witte knop haalt 2,16:1] → Bewust behouden zoals in Figma: de status wordt
  ook gedragen door de positie van de knop en door `aria-checked`. Het icoon is aanvullend.
- [Tokens met de hand overgenomen] → Kan uit sync raken met Figma. Mitigatie: de namen zijn
  identiek aan Figma Dev Mode, dus een afwijking valt op bij inspectie.
- [Flits van het verkeerde thema bij laden] → Een klein inline script in `index.html` zet
  `data-theme` vóór de eerste render; `useTheme()` neemt het daarna over.
