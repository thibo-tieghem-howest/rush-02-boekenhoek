# banner Specification

## Purpose
De aankondigingsbalk brengt een korte, actuele boodschap van de leesclub bovenaan de pagina
onder de aandacht, zonder de bezoeker te hinderen: wie ze gelezen heeft, kan ze sluiten.

## Requirements

### Requirement: Banner toont de aankondiging
De pagina SHALL bovenaan, boven de header, een aankondigingsbalk tonen met de tekst
"Leesavond: elke eerste donderdag om 19:30 in de bibliotheek. Schrijf je gratis in!" op een
achtergrond in de kleur `bg/inverse` en tekst in `text/on-inverse`.

#### Scenario: Pagina wordt geladen
- **WHEN** een bezoeker de pagina opent
- **THEN** staat de aankondigingsbalk als eerste element bovenaan de pagina
- **AND** toont ze de volledige aankondigingstekst

#### Scenario: Lange tekst op een smal scherm
- **WHEN** de viewport smaller is dan de tekst lang is (bv. 360 px breed)
- **THEN** loopt de tekst door over meerdere regels
- **AND** ontstaat er geen horizontale scrollbalk
- **AND** blijft de sluitknop volledig zichtbaar naast de tekst

### Requirement: Banner kan gesloten worden
De aankondigingsbalk SHALL een sluitknop met een kruisje bevatten. Een klik of
toetsenbordactivatie op die knop SHALL de balk van de pagina verwijderen.

#### Scenario: Bezoeker klikt op de sluitknop
- **WHEN** de bezoeker op de sluitknop klikt
- **THEN** verdwijnt de aankondigingsbalk
- **AND** schuift de header naar de bovenkant van de pagina

#### Scenario: Sluiten met het toetsenbord
- **WHEN** de sluitknop focus heeft en de bezoeker op Enter of Spatie drukt
- **THEN** verdwijnt de aankondigingsbalk op dezelfde manier als bij een klik

#### Scenario: Pagina opnieuw laden na sluiten
- **WHEN** de bezoeker de balk gesloten heeft en de pagina herlaadt
- **THEN** is de aankondigingsbalk opnieuw zichtbaar

### Requirement: Sluitknop is toegankelijk
De sluitknop SHALL een toegankelijke naam "Aankondiging sluiten" hebben, met het
toetsenbord bereikbaar zijn en een zichtbare focusindicator tonen.

#### Scenario: Schermlezer leest de knop voor
- **WHEN** een schermlezer de sluitknop bereikt
- **THEN** wordt "Aankondiging sluiten" voorgelezen, en niet enkel "knop"

#### Scenario: Navigeren met Tab
- **WHEN** de bezoeker met Tab door de pagina navigeert
- **THEN** krijgt de sluitknop focus
- **AND** is die focus zichtbaar met een rand in de kleur `text/on-inverse`, die op de donkere balk voldoende contrast heeft
