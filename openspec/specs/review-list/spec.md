# review-list Specification

## Purpose
De reviewlijst toont de reviews van de leden als kaarten, met sorteren op datum, filteren op
genre, een teller van zichtbare reviews en een knop om meer reviews te laden.

## Requirements

### Requirement: Reviewkaart toont alle gegevens van een review
Elke kaart SHALL een avatar met de eerste letter van de auteur (hoofdletter), de naam van de
auteur, de datum als "dag maand" (bv. "28 nov"), de score als 1 tot 5 gevulde sterren van 5,
de boektitel, het genre als label en de reviewtekst tonen. De score SHALL ook als tekst voor
schermlezers beschikbaar zijn ("4 van 5 sterren").

#### Scenario: Kaart van een voorbeeldreview
- **WHEN** de review van Lotte over "De Naam van de Wind" getoond wordt
- **THEN** toont de kaart avatar "L", "Lotte", "2 nov", 5 gevulde sterren, "De Naam van de Wind", "Fantasy" en de reviewtekst

#### Scenario: Score voor schermlezers
- **WHEN** een schermlezer de sterren van een review met score 3 bereikt
- **THEN** leest hij "3 van 5 sterren" voor

#### Scenario: Naam begint met een kleine letter of spatie
- **WHEN** de auteur " emma" is ingevuld (wordt getrimd tot "emma")
- **THEN** toont de avatar "E"

### Requirement: Nieuwe review komt bovenaan
Een nieuw geplaatste review SHALL bovenaan de lijst verschijnen. Daarom SHALL na het plaatsen
de sortering op "Nieuwste" en de filter op "Alle" gezet worden.

#### Scenario: Plaatsen met standaardinstellingen
- **WHEN** sortering "Nieuwste" en filter "Alle" actief zijn en een review geplaatst wordt
- **THEN** staat de nieuwe review als eerste kaart in de lijst

#### Scenario: Plaatsen terwijl een andere filter actief is
- **WHEN** de filter "Thriller" actief is en een review over een fantasyboek geplaatst wordt
- **THEN** springt de filter naar "Alle" en staat de nieuwe review als eerste kaart

### Requirement: Sorteren op datum
Een keuzelijst "Sorteren" SHALL de opties "Nieuwste" (standaard) en "Oudste" bieden. Nieuwste
sorteert van recente naar oude datum, Oudste omgekeerd. Bij gelijke datum SHALL de laatst
toegevoegde review als nieuwste gelden.

#### Scenario: Standaardsortering
- **WHEN** de pagina laadt
- **THEN** staat de review van 28 november (Lena) eerst

#### Scenario: Oudste eerst
- **WHEN** de bezoeker "Oudste" kiest
- **THEN** staat de review van 2 november (Lotte) eerst

### Requirement: Filteren op genre
Filterchips SHALL "Alle" en elk genre uit de reviews tonen (Fantasy, Sci-fi, Thriller,
Romance, Non-fictie). Precies één chip is actief (`bg/brand`); "Alle" is standaard actief. Een
chip SHALL zijn status doorgeven met `aria-pressed`.

#### Scenario: Genre kiezen
- **WHEN** de bezoeker op "Sci-fi" klikt
- **THEN** toont de lijst enkel Sci-fi-reviews en is enkel de chip "Sci-fi" actief

#### Scenario: Terug naar alle
- **WHEN** een genre actief is en de bezoeker op "Alle" klikt
- **THEN** toont de lijst opnieuw reviews van alle genres

#### Scenario: Actieve chip opnieuw aanklikken
- **WHEN** de bezoeker op de chip klikt die al actief is
- **THEN** verandert er niets

### Requirement: Teller van zichtbare reviews
Boven de kaarten SHALL "Showing x of y reviews" staan, met x het aantal kaarten dat nu
zichtbaar is en y het totaal aantal reviews. De sectietitel SHALL "y reviews van leden uit onze
leesclub." tonen.

#### Scenario: Startsituatie
- **WHEN** de pagina laadt met 12 reviews
- **THEN** staat er "Showing 6 of 12 reviews"

#### Scenario: Na filteren
- **WHEN** de filter "Thriller" actief is (2 reviews)
- **THEN** staat er "Showing 2 of 12 reviews"

#### Scenario: Na een nieuwe review
- **WHEN** een review geplaatst wordt
- **THEN** wordt y 13 en toont de sectietitel "13 reviews van leden uit onze leesclub."

### Requirement: Meer reviews laden
De lijst SHALL eerst 6 kaarten tonen. De knop "Meer reviews laden" SHALL telkens 6 extra kaarten
tonen en SHALL verdwijnen wanneer alle reviews van de huidige filter zichtbaar zijn. Bij een
andere filter of sortering SHALL de lijst opnieuw met 6 kaarten beginnen.

#### Scenario: Meer laden
- **WHEN** 6 van 12 reviews zichtbaar zijn en de bezoeker op "Meer reviews laden" klikt
- **THEN** zijn 12 kaarten zichtbaar en verdwijnt de knop

#### Scenario: Minder dan 6 resultaten
- **WHEN** een filter minder dan 7 reviews oplevert
- **THEN** is de knop "Meer reviews laden" niet zichtbaar

#### Scenario: Geen resultaten
- **WHEN** een filter 0 reviews oplevert
- **THEN** toont de lijst "Nog geen reviews in dit genre." en "Showing 0 of y reviews"

### Requirement: Lijst is responsive
Formulier en lijst SHALL vanaf 1024 px naast elkaar staan (formulier 400 px links); daaronder
staat het formulier boven de lijst. De kaarten SHALL in twee kolommen staan zodra de lijst
minstens 600 px breed is, anders in één kolom. De filterchips SHALL naar een volgende regel
lopen als ze niet op één regel passen.

#### Scenario: Desktop
- **WHEN** de viewport 1440 px breed is
- **THEN** staat het formulier links en de lijst rechts met twee kolommen kaarten

#### Scenario: Mobiel
- **WHEN** de viewport 390 px breed is
- **THEN** staat het formulier boven de lijst, staan de kaarten in één kolom en lopen de chips over twee regels

#### Scenario: Smalste scherm
- **WHEN** de viewport 360 px breed is
- **THEN** is er geen horizontale scroll
