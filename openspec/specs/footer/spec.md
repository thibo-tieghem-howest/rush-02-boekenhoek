# footer Specification

## Purpose
De footer sluit de pagina af met de naam van de leesclub, het adres van de bibliotheek waar
de club samenkomt en een copyrightregel.

## Requirements

### Requirement: Footer toont naam, adres en copyright
De footer SHALL "Boekenhoek", het adres "Bibliotheek Noord, Leesstraat 12" in een
`<address>`-element en "© 2026 Boekenhoek. Een fictieve leesclub." tonen op een achtergrond in
`bg/inverse`.

#### Scenario: Footer op desktop
- **WHEN** de viewport minstens 768 px breed is
- **THEN** staan naam en adres links en de copyright rechts op dezelfde rij

#### Scenario: Footer op mobiel
- **WHEN** de viewport smaller is dan 768 px
- **THEN** staat de copyright onder naam en adres

#### Scenario: Footer in dark mode
- **WHEN** het donkere thema actief is
- **THEN** gebruikt de footer de Dark-waarden van `bg/inverse` en `text/on-inverse-muted`
