# layout Specification

## Purpose
Legt de opbouw van de pagina vast: de header met logo, navigatie en acties, het responsive
gedrag van 360 px tot brede schermen, en de design tokens uit Figma waarop alle onderdelen
hun kleuren, spacing en typografie baseren.

## Requirements

### Requirement: Design tokens volgen de Figma-variabelen
Kleuren, spacing, radius en typografie SHALL als CSS custom properties beschikbaar zijn,
met namen die de Figma-variabelen volgen (bv. `bg/brand` → `--color-bg-brand`, `space/5` →
`--space-5`, `radius/full` → `--radius-full`). Onderdelen SHALL geen kleuren buiten deze
tokens gebruiken.

#### Scenario: Kleur van een onderdeel in light mode
- **WHEN** de pagina in het lichte thema staat
- **THEN** heeft de knop "Word lid" de achtergrondkleur #1F7368 (`bg/brand`, Light)

#### Scenario: Kleur van een onderdeel in dark mode
- **WHEN** de pagina in het donkere thema staat
- **THEN** heeft de knop "Word lid" de achtergrondkleur #1F7368 (`bg/brand`, Dark), zodat witte tekst AA-contrast haalt
- **AND** heeft de pagina de achtergrondkleur #12172A (`bg/page`, Dark)

### Requirement: Header toont logo, navigatie en acties
De header SHALL het logo (oranje cirkel met boekicoon en de tekst "Boekenhoek"), de
navigatielinks "Reviews", "Maandboek" en "Leesavond", de themawissel en de knop "Word lid"
tonen. Het logo SHALL een link naar de bovenkant van de pagina zijn.

#### Scenario: Header op desktop
- **WHEN** de viewport minstens 768 px breed is
- **THEN** staan logo, navigatie en acties (themawissel + "Word lid") naast elkaar op één rij
- **AND** staat het logo links, de navigatie in het midden en de acties rechts

#### Scenario: Header op mobiel
- **WHEN** de viewport smaller is dan 768 px
- **THEN** staan logo en "Word lid" op de eerste rij
- **AND** staan de navigatie en de themawissel op een tweede rij eronder

#### Scenario: Smalste ondersteunde scherm
- **WHEN** de viewport 360 px breed is
- **THEN** passen alle elementen van de header zonder horizontaal scrollen
- **AND** overlappen ze elkaar niet

### Requirement: Navigatielinks verwijzen naar secties
Elke navigatielink SHALL een ankerlink zijn: "Reviews" naar `#reviews`, "Maandboek" naar
`#maandboek` en "Leesavond" naar `#leesavond`. Bij hover SHALL de linktekst de kleur
`text/brand` krijgen.

#### Scenario: Klik op een navigatielink
- **WHEN** de bezoeker op "Reviews" klikt
- **THEN** wordt de URL-hash `#reviews` en scrolt de pagina naar die sectie zodra ze bestaat

#### Scenario: Doelsectie bestaat nog niet
- **WHEN** de bezoeker op een link klikt waarvan de sectie nog niet op de pagina staat
- **THEN** verandert enkel de URL-hash en treedt er geen fout op

#### Scenario: Hover over een navigatielink
- **WHEN** de muisaanwijzer boven een navigatielink staat
- **THEN** krijgt de tekst de kleur `text/brand`

### Requirement: Knoppen volgen de Figma-varianten
Knoppen SHALL de varianten uit Figma volgen: stijl Primary (gevuld, `bg/brand`) of Secondary
(rand 1,5 px `border/strong`) en grootte Medium of Large, met de hover-kleuren `bg/brand-hover`
(Primary) en `bg/hover` (Secondary).

#### Scenario: Hover over de knop "Word lid"
- **WHEN** de muisaanwijzer boven "Word lid" staat
- **THEN** krijgt de knop de achtergrondkleur `bg/brand-hover`

#### Scenario: Focus met het toetsenbord
- **WHEN** een knop of navigatielink focus krijgt via het toetsenbord
- **THEN** toont die een zichtbare focusrand in de kleur `border/focus`

### Requirement: Lettertype DM Sans
Alle tekst SHALL in DM Sans staan, met de groottes, gewichten en regelhoogtes van de
Figma-tekststijlen (bv. `Title/Logo` 23 px bold, `Label/Nav` 16 px medium).

#### Scenario: Lettertype laadt niet
- **WHEN** DM Sans niet geladen kan worden
- **THEN** valt de pagina terug op een systeem-sans-serif en blijft alle tekst leesbaar
