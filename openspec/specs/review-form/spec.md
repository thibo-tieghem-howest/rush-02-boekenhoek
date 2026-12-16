# review-form Specification

## Purpose
Met het reviewformulier plaatst een lid een review over een boek uit de lijst. Het formulier
controleert elk veld met duidelijke eigen foutmeldingen, zodat enkel volledige reviews in de
lijst terechtkomen.

## Requirements

### Requirement: Formulier bevat vier velden
Het formulier (anker `#review-formulier`) SHALL de titel "Schrijf een review" en vier velden
tonen: "Je naam" (tekstveld, placeholder "Bv. Lotte"), "Boek" (keuzelijst, placeholder
"Kies een boek", opties = de unieke boektitels uit de voorbeeldreviews, alfabetisch),
"Beoordeling" (vijf keuzerondjes 1 tot 5, standaard geen keuze) en "Je review" (tekstvak,
placeholder "Wat vond je van het boek?").

#### Scenario: Formulier in de beginstaat
- **WHEN** de pagina laadt
- **THEN** zijn alle velden leeg, is geen score gekozen en staat de teller op "0 / 200"

#### Scenario: Elk veld heeft een label
- **WHEN** een schermlezer een veld bereikt
- **THEN** wordt het bijhorende label voorgelezen; de scores vormen een groep met naam "Beoordeling"

### Requirement: Validatieregels per veld
Alle regels SHALL op de getrimde waarde gelden. Naam is verplicht. Boek is verplicht en SHALL
een titel uit de lijst zijn. Beoordeling is verplicht en SHALL een geheel getal van 1 tot en
met 5 zijn. Review is verplicht met minstens 10 en maximum 200 tekens.

#### Scenario: Lege naam
- **WHEN** het naamveld leeg is of enkel spaties bevat
- **THEN** is de fout "Vul je naam in."

#### Scenario: Geen boek gekozen
- **WHEN** er geen boek gekozen is
- **THEN** is de fout "Kies een boek uit de lijst."

#### Scenario: Ongeldige boekkeuze
- **WHEN** de waarde van het boekveld geen titel uit de lijst is (bv. via DevTools aangepast)
- **THEN** is de fout "Kies een boek uit de lijst."

#### Scenario: Geen score gekozen
- **WHEN** er geen score gekozen is
- **THEN** is de fout "Kies een score van 1 tot 5."

#### Scenario: Ongeldige score
- **WHEN** de score geen geheel getal van 1 tot en met 5 is (bv. 0, 6 of 3,5 via DevTools)
- **THEN** is de fout "Kies een score van 1 tot 5."

#### Scenario: Lege review
- **WHEN** het reviewveld leeg is of enkel spaties bevat
- **THEN** is de fout "Schrijf je review."

#### Scenario: Te korte review
- **WHEN** de getrimde review 1 tot 9 tekens telt
- **THEN** is de fout "Schrijf minstens 10 tekens."

#### Scenario: Grenswaarden van de review
- **WHEN** de getrimde review precies 10 of precies 200 tekens telt
- **THEN** is het reviewveld geldig

#### Scenario: Te lange review
- **WHEN** de getrimde review meer dan 200 tekens telt
- **THEN** is de fout "Schrijf maximum 200 tekens."

#### Scenario: Spaties rond de review
- **WHEN** de review "   Mooi boek!   " is (16 tekens, 10 na trimmen)
- **THEN** is het reviewveld geldig en toont de teller "10 / 200"

#### Scenario: Spaties tellen niet mee voor de minimumlengte
- **WHEN** de review "  Mooi!      " is (13 tekens, 5 na trimmen)
- **THEN** is de fout "Schrijf minstens 10 tekens."

### Requirement: Live teller voor de review
Onder het reviewveld SHALL een teller "x / 200" staan, waarbij x het aantal tekens van de
getrimde review is. De teller SHALL bij elke toetsaanslag bijwerken en de kleur `text/error`
krijgen boven 200 tekens.

#### Scenario: Typen in het reviewveld
- **WHEN** de bezoeker "Spannend" typt
- **THEN** toont de teller "8 / 200"

#### Scenario: Boven de limiet
- **WHEN** de getrimde review 215 tekens telt
- **THEN** toont de teller "215 / 200" in de kleur `text/error`

### Requirement: Wanneer foutmeldingen verschijnen en verdwijnen
De browser SHALL geen eigen validatiebubbels tonen. Een foutmelding SHALL verschijnen wanneer
een veld de focus verliest (blur) of bij verzenden, en SHALL verdwijnen zodra de invoer geldig
is. Een veld met fout SHALL een rode rand (`border/error`) en een alert-icoon tonen; een veld
dat geldig is nadat het aangeraakt werd, SHALL een groene rand (`border/valid`) en een vinkje
tonen.

#### Scenario: Blur op een leeg verplicht veld
- **WHEN** de bezoeker in het naamveld klikt en het leeg verlaat
- **THEN** verschijnt "Vul je naam in." onder het veld met een rode rand

#### Scenario: Fout verdwijnt bij geldige invoer
- **WHEN** het naamveld een fout toont en de bezoeker "Lotte" typt
- **THEN** verdwijnt de foutmelding meteen, zonder eerst te moeten blurren

#### Scenario: Nog niet aangeraakt
- **WHEN** de bezoeker een veld nog niet verlaten heeft en nog niet verzonden heeft
- **THEN** toont dat veld geen foutmelding, ook al is het leeg

### Requirement: Verzenden met fouten
Bij verzenden met minstens één fout SHALL er niets toegevoegd worden, SHALL elk fout veld zijn
melding tonen en SHALL het eerste foute veld (in de volgorde naam, boek, beoordeling, review)
de focus krijgen.

#### Scenario: Leeg formulier verzenden
- **WHEN** de bezoeker op "Plaats review" klikt zonder iets in te vullen
- **THEN** tonen alle vier velden hun foutmelding
- **AND** krijgt het naamveld de focus
- **AND** blijft het aantal reviews ongewijzigd

#### Scenario: Enkel de review is fout
- **WHEN** naam, boek en score geldig zijn en de review 5 tekens telt
- **THEN** krijgt het reviewveld de focus met "Schrijf minstens 10 tekens."

#### Scenario: Enkel de score ontbreekt
- **WHEN** alle velden behalve de score geldig zijn
- **THEN** krijgt het eerste keuzerondje van de score de focus

### Requirement: Verzenden zonder fouten
Bij een geldige verzending SHALL de review met de getrimde waarden, het genre van het gekozen
boek en de datum van vandaag toegevoegd worden. Het formulier SHALL daarna leeg zijn en een
bevestiging tonen: "Bedankt voor je review!" met de uitleg dat de review bovenaan de lijst
verschijnt en een knop "Schrijf nog een review" die het lege formulier opnieuw toont.

#### Scenario: Geldige review plaatsen
- **WHEN** de bezoeker "Lotte", "De Naam van de Wind", score 4 en een review van 57 tekens invult en verzendt
- **THEN** verschijnt de bevestiging "Bedankt voor je review!"
- **AND** krijgt de bevestiging de focus zodat schermlezers ze voorlezen

#### Scenario: Nog een review schrijven
- **WHEN** de bevestiging zichtbaar is en de bezoeker op "Schrijf nog een review" klikt
- **THEN** toont het formulier opnieuw, leeg, zonder foutmeldingen
- **AND** krijgt het naamveld de focus

#### Scenario: Genre wordt afgeleid
- **WHEN** de bezoeker een review plaatst voor "Dune"
- **THEN** krijgt de nieuwe review het genre "Sci-fi"

### Requirement: Toegankelijkheid van de velden
Elk veld SHALL een gekoppeld `<label>` (of `<legend>` voor de scores) hebben. Een veld met fout
SHALL `aria-invalid="true"` krijgen en via `aria-describedby` naar zijn foutmelding verwijzen;
het reviewveld SHALL daarnaast naar de teller verwijzen.

#### Scenario: Fout wordt voorgelezen
- **WHEN** het naamveld een fout heeft en focus krijgt
- **THEN** meldt een schermlezer "ongeldig" en leest "Vul je naam in." voor

#### Scenario: Teller wordt voorgelezen
- **WHEN** het reviewveld focus krijgt
- **THEN** leest een schermlezer ook de teller voor
