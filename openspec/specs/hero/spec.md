# hero Specification

## Purpose
De hero stelt Boekenhoek voor aan nieuwe bezoekers, leidt hen naar het reviewformulier of het
maandboek en toont met kerncijfers hoe actief de leesclub is.

## Requirements

### Requirement: Hero toont de introductie
De hero SHALL de eyebrow "Leesclub voor elke lezer", de titel "Lees mee. Laat je mening
achter." als enige `h1` van de pagina, de introtekst en de boekenplank-illustratie tonen.

#### Scenario: Pagina wordt geladen
- **WHEN** een bezoeker de pagina opent
- **THEN** staat de hero direct onder de header
- **AND** is "Lees mee. Laat je mening achter." de enige `h1` op de pagina

#### Scenario: Illustratie in dark mode
- **WHEN** het donkere thema actief is
- **THEN** gebruikt de illustratie de Dark-waarden van de `illustration/*`-kleuren

#### Scenario: Illustratie voor schermlezers
- **WHEN** een schermlezer de hero doorloopt
- **THEN** wordt de illustratie overgeslagen omdat ze decoratief is

### Requirement: Hero-knoppen leiden naar de juiste sectie
De knop "Schrijf een review" SHALL naar het reviewformulier (`#review-formulier`) leiden en de
knop "Bekijk het maandboek" naar de sectie "Wat je moet weten" (`#maandboek`).

#### Scenario: Klik op "Schrijf een review"
- **WHEN** de bezoeker op "Schrijf een review" klikt
- **THEN** scrolt de pagina naar het reviewformulier

#### Scenario: Klik op "Bekijk het maandboek"
- **WHEN** de bezoeker op "Bekijk het maandboek" klikt
- **THEN** scrolt de pagina naar de sectie "Wat je moet weten"

### Requirement: Kerncijfers worden berekend uit de reviews
De hero SHALL drie kerncijfers tonen: het aantal reviews, het aantal verschillende genres en de
gemiddelde score met één decimaal en een decimale komma (bv. "3,9"). De cijfers SHALL
meteen bijwerken wanneer een review toegevoegd wordt.

#### Scenario: Startdata
- **WHEN** de pagina laadt met de 12 voorbeeldreviews
- **THEN** toont de hero "12" reviews, "5" genres en "3,9" gemiddelde score

#### Scenario: Nieuwe review toegevoegd
- **WHEN** een bezoeker een geldige review met score 5 plaatst
- **THEN** toont de hero "13" reviews en een herberekende gemiddelde score

### Requirement: Hero is responsive
Vanaf 1024 px SHALL de inhoud links en de illustratie rechts staan; daaronder SHALL de
illustratie onder de inhoud staan en nemen de knoppen de volle breedte in.

#### Scenario: Desktop
- **WHEN** de viewport minstens 1024 px breed is
- **THEN** staan inhoud en illustratie naast elkaar

#### Scenario: Mobiel
- **WHEN** de viewport smaller is dan 768 px
- **THEN** staan de knoppen onder elkaar over de volle breedte
- **AND** gebruikt de titel de stijl `Mobile/Display/H1` (40 px)

#### Scenario: Smalste scherm
- **WHEN** de viewport 360 px breed is
- **THEN** is er geen horizontale scroll en schaalt de illustratie mee
