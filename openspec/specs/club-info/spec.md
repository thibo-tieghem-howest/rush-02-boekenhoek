# club-info Specification

## Purpose
De sectie "Wat je moet weten" geeft in drie korte kaarten de praktische info over de leesclub:
het maandboek, de leesavond en de boekenruil.

## Requirements

### Requirement: Sectie toont drie infokaarten
De sectie SHALL de eyebrow "Wat je moet weten", de titel "Alles voor je de eerste pagina
omslaat" (`h2`) en drie kaarten tonen, elk met een icoon in een ronde badge, een titel (`h3`)
en een beschrijving: Maandboek (boek-icoon), Leesavond (kalender-icoon) en Boekenruil
(ruil-icoon).

#### Scenario: Sectie wordt getoond
- **WHEN** de bezoeker naar de sectie scrolt
- **THEN** ziet de bezoeker de drie kaarten in de volgorde Maandboek, Leesavond, Boekenruil

#### Scenario: Iconen voor schermlezers
- **WHEN** een schermlezer een kaart voorleest
- **THEN** worden de iconen overgeslagen en enkel titel en beschrijving voorgelezen

### Requirement: Kaarten zijn ankerdoelen
De kaart Maandboek SHALL het anker `#maandboek` hebben, Leesavond `#leesavond` en Boekenruil
`#boekenruil`, zodat de navigatie en de hero-knop ernaartoe kunnen leiden.

#### Scenario: Navigatielink "Leesavond"
- **WHEN** de bezoeker in de header op "Leesavond" klikt
- **THEN** scrolt de pagina naar de kaart Leesavond

### Requirement: Kaarten zijn responsive
Vanaf 768 px SHALL de drie kaarten naast elkaar staan met gelijke breedte; daaronder SHALL
ze onder elkaar staan over de volle breedte.

#### Scenario: Desktop
- **WHEN** de viewport minstens 768 px breed is
- **THEN** staan de kaarten op één rij met 24 px (`space/6`) tussenruimte

#### Scenario: Mobiel
- **WHEN** de viewport smaller is dan 768 px
- **THEN** staan de kaarten onder elkaar met 16 px (`space/4`) tussenruimte
- **AND** is er geen horizontale scroll bij 360 px
