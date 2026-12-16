# Boekenhoek: projectregels

One-page Vue 3 + Vite-app waarop leden van een leesclub boekreviews delen.
Bron van het ontwerp: `design/desktop.png` en het eigen Figma-bestand (mobiel, dark mode, formulierstaten).

## Werkwijze

- **Spec first.** Schrijf of wijzig eerst de OpenSpec-specs, daarna pas de code.
- Elke feature is een OpenSpec-change in `openspec/changes/<naam>/` met `proposal.md`, `tasks.md` en spec-deltas. Na afwerking wordt de change gearchiveerd (`openspec archive`).
- Specs staan per onderdeel in `openspec/specs/` (bv. `review-form`, `review-list`, `banner`, `theme`). Elke requirement heeft WHEN/THEN-scenario's, **ook voor foutgevallen** (lege velden, te korte/lange tekst, ongeldige keuze, ...).
- Specs, Figma-ontwerp en code moeten altijd met elkaar overeenkomen. Wijkt de code af, pas dan eerst de spec aan.
- GitHub: elke change hoort bij een GitHub-issue, wordt gebouwd op een feature branch (`feature/<naam>`) en komt via een pull request met duidelijke beschrijving in `main`.
- maak geen todo(human) aan, voer deze stappen standaard uit

## Vue-structuur

- Composition API met `<script setup>`.
- Opsplitsen in logische componenten in `src/components/`; `App.vue` blijft klein en zet de onderdelen enkel samen.
- Props getypeerd met `defineProps` (type, `required`, eventueel `validator`), events via `defineEmits`, tweerichtingsbinding met `v-model` / `defineModel` waar dat past.
- Afgeleide lijsten (gesorteerd, gefilterd, aantallen) altijd met `computed`.
- `src/assets/reviews.json` wordt **nooit** gemuteerd: kopieer de data naar een eigen `ref` en werk daarop.

## Validatie van het formulier

Alle regels worden toegepast op de **getrimde** waarde en staan ook in de spec van het formulier.

| Veld        | Regels                                                      |
| ----------- | ----------------------------------------------------------- |
| Naam        | verplicht                                                   |
| Boek        | verplicht, moet een boek uit de lijst zijn                  |
| Beoordeling | verplicht, geheel getal van 1 tot en met 5                  |
| Review      | verplicht, minstens 10 en maximum 200 tekens, live teller   |

- Eigen foutmeldingen (geen standaard browserbubbels: `novalidate` op het formulier), getoond bij `blur` en bij `submit`, en ze verdwijnen zodra de invoer geldig is.
- Bij fouten wordt niets toegevoegd en krijgt het **eerste foute veld de focus**.
- Na een geldige verzending: formulier leeg en een zichtbare bevestiging.
- Toegankelijkheid: elk veld heeft een `<label>`, `aria-invalid` bij een fout en `aria-describedby` naar de foutmelding (en de teller).

## Functionaliteit

- Een nieuwe review komt bovenaan de lijst.
- Sorteren op nieuwste en oudste, filteren op genre.
- De teller "Showing x of y reviews" toont het aantal zichtbare reviews (x) ten opzichte van het totaal (y).
- De banner kan gesloten worden.
- Alle icoontjes komen uit **`lucide-vue-next`** (de Vue 3-versie van Lucide). Gebruik nooit `lucide-vue` (dat is voor Vue 2).

## Styling, responsive en dark mode

- Volg het ontwerp uit het eigen Figma-bestand wat gegeven word met links. Gebruik de kleuren uit het ontwerp, geen andere kleurschema's.
- Kleuren, spacing en typografie als CSS custom properties waarvan de namen aansluiten op de Figma-variabelen.
- Lettertype: DM Sans.
- Responsive van 360 px tot brede schermen, zonder horizontaal scrollen. Layout met grid of flexbox, met media queries of container queries, volgens het eigen mobiele ontwerp.
- Dark mode volgt standaard `prefers-color-scheme`. Een themawissel overschrijft dat en de keuze wordt bewaard in `localStorage`.
- Voldoende contrast (WCAG AA) in beide thema's.

## Codekwaliteit

- `npm run lint` en `npm run build` moeten slagen voor elke commit.
- Duidelijke, beschrijvende namen. Geen dode code, geen `console.log`, geen achtergebleven TODO's.
- Dependency-problemen oplossen met de juiste pakketten, **nooit** met `--force` of `--legacy-peer-deps`.

## Commits

- Kleine, zinvolle commits in Conventional Commits-stijl, bv. `feat: voeg genrefilter toe`, `fix: focus op eerste foute veld`, `docs: spec voor reviewformulier`.
- Verwijs waar mogelijk naar het issue (`closes #3`).

## Uitleg aan de student

De gebruiker is een student Web Development & Design. Licht na elke wijziging kort toe welke bestanden aangepast zijn, welke keuzes gemaakt zijn en welke concepten erachter zitten.
