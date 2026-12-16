# Tasks

## 1. Stijlen

- [ ] 1.1 Voeg alle Figma-tekststijlen als tokens toe aan `tokens.css` en maak `src/styles/typography.css` met één klasse per stijl (incl. mobiele varianten); controleer dat `.text-display-h1` 64 px is op desktop en 40 px onder 768 px

## 2. Data en validatie

- [ ] 2.1 Maak `src/composables/useReviews.js` (kopie van de JSON, `addReview`, `genres`, `books`, `averageRating`); controleer dat `reviews.json` ongewijzigd blijft na een toevoeging
- [ ] 2.2 Maak `src/utils/validateReview.js` met alle regels uit de spec `review-form`; controleer de grensgevallen (9/10/200/201 tekens, spaties, ongeldig boek, score 0/6/3,5)

## 3. Kleine herbruikbare componenten

- [ ] 3.1 Bouw `EyebrowLabel.vue`, `SectionHeading.vue` en `StatItem.vue`
- [ ] 3.2 Bouw `UserAvatar.vue`, `GenreTag.vue`, `StarRating.vue` en `FilterChip.vue`; controleer `aria-pressed` en de schermlezertekst van de sterren
- [ ] 3.3 Bouw `FormField.vue` (text/select/textarea, staten default/hover/focus/error/valid), `RatingSelect.vue` en `SortSelect.vue`; controleer label-koppeling, `aria-invalid` en `aria-describedby`

## 4. Secties

- [ ] 4.1 Bouw `BookshelfIllustration.vue` en `HeroSection.vue`; controleer kerncijfers 12 / 5 / 3,9 en de ankers van de knoppen
- [ ] 4.2 Bouw `FeatureCard.vue` en `ClubInfoSection.vue`; controleer de ankers `#maandboek`, `#leesavond`, `#boekenruil`
- [ ] 4.3 Bouw `ReviewForm.vue` met alle staten; doorloop de scenario's uit de spec `review-form` in de browser
- [ ] 4.4 Bouw `ReviewCard.vue`, `ReviewList.vue` en `ReviewsSection.vue`; doorloop de scenario's uit de spec `review-list`
- [ ] 4.5 Bouw `SiteFooter.vue` en zet alle secties samen in `App.vue`

## 5. Ontwerp en afronding

- [ ] 5.1 Werk Figma bij: foutmelding "Schrijf minstens 10 tekens." en een Rating Select zonder voorselectie in de staten Leeg en Fout
- [ ] 5.2 Vergelijk de pagina op 360, 390, 768, 1024 en 1440 px in light en dark met de Figma-frames; geen horizontale scroll
- [ ] 5.3 `npm run lint` en `npm run build` slagen

## Workflow follow-up

- Pull request naar `main` met `closes #2` (na de PR voor #1).
- Na merge: `openspec archive paginasecties`.
