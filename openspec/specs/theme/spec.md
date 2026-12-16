# theme Specification

## Purpose
Bezoekers lezen de pagina in een licht of donker thema. Standaard volgt de pagina de
voorkeur van het besturingssysteem; een expliciete keuze via de themawissel gaat daarboven
en blijft bewaard.

## Requirements

### Requirement: Thema volgt standaard de systeemvoorkeur
Zonder bewaarde keuze SHALL de pagina het thema tonen dat `prefers-color-scheme` aangeeft:
donker bij `dark`, anders licht.

#### Scenario: Systeem staat op donker
- **WHEN** een bezoeker zonder bewaarde keuze de pagina opent met `prefers-color-scheme: dark`
- **THEN** gebruikt de pagina de kleuren van de mode Dark

#### Scenario: Systeem staat op licht of geeft geen voorkeur
- **WHEN** een bezoeker zonder bewaarde keuze de pagina opent met `prefers-color-scheme: light` of zonder voorkeur
- **THEN** gebruikt de pagina de kleuren van de mode Light

#### Scenario: Systeemvoorkeur verandert terwijl de pagina open is
- **WHEN** er geen bewaarde keuze is en de systeemvoorkeur wijzigt
- **THEN** past de pagina zich zonder herladen aan het nieuwe thema aan

### Requirement: Themawissel wisselt tussen licht en donker
De header SHALL een themawissel bevatten. Activeren ervan SHALL het thema omzetten naar het
andere thema. De knop in de wissel SHALL bij licht een zon tonen links en bij donker een maan
rechts.

#### Scenario: Wisselen van licht naar donker
- **WHEN** het thema licht is en de bezoeker de themawissel activeert
- **THEN** schakelt de hele pagina naar de kleuren van de mode Dark
- **AND** schuift de knop naar rechts en toont hij een maan

#### Scenario: Wisselen van donker naar licht
- **WHEN** het thema donker is en de bezoeker de themawissel activeert
- **THEN** schakelt de hele pagina naar de kleuren van de mode Light
- **AND** schuift de knop naar links en toont hij een zon

#### Scenario: Hover over de themawissel
- **WHEN** de muisaanwijzer boven de themawissel staat
- **THEN** krijgt de wissel een rand van 1,5 px in de kleur `border/focus`

### Requirement: Themakeuze wordt bewaard
Een keuze via de themawissel SHALL in `localStorage` bewaard worden en SHALL bij een volgend
bezoek voorrang krijgen op `prefers-color-scheme`.

#### Scenario: Keuze blijft na herladen
- **WHEN** de bezoeker donker kiest en de pagina herlaadt terwijl het systeem op licht staat
- **THEN** opent de pagina in het donkere thema

#### Scenario: Ongeldige bewaarde waarde
- **WHEN** `localStorage` voor het thema een andere waarde bevat dan `light` of `dark`
- **THEN** negeert de pagina die waarde en volgt ze `prefers-color-scheme`

#### Scenario: localStorage is niet beschikbaar
- **WHEN** lezen of schrijven in `localStorage` faalt (bv. door privacy-instellingen)
- **THEN** werkt de themawissel nog steeds binnen het huidige bezoek
- **AND** toont de pagina geen foutmelding

### Requirement: Themawissel is toegankelijk
De themawissel SHALL een schakelaar zijn met toegankelijke naam "Donker thema" en de status
aan/uit doorgeven, met het toetsenbord bediend kunnen worden en een zichtbare focusindicator
tonen.

#### Scenario: Schermlezer leest de wissel voor
- **WHEN** een schermlezer de themawissel bereikt terwijl het thema donker is
- **THEN** wordt "Donker thema, schakelaar, aan" (of het equivalent) voorgelezen

#### Scenario: Bediening met het toetsenbord
- **WHEN** de themawissel focus heeft en de bezoeker op Enter of Spatie drukt
- **THEN** wisselt het thema zoals bij een klik

### Requirement: Voldoende contrast in beide thema's
Tekst en iconen in banner en header SHALL in beide thema's minstens WCAG AA-contrast halen
(4,5:1 voor gewone tekst, 3:1 voor grote tekst en iconen).

#### Scenario: Contrast controleren
- **WHEN** de kleurparen tekst/achtergrond van banner en header gemeten worden in Light en Dark
- **THEN** halen alle paren minstens de AA-drempel
