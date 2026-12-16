<script setup>
import { computed } from 'vue'
import { useReviews } from '../composables/useReviews.js'
import BaseButton from './BaseButton.vue'
import BookshelfIllustration from './BookshelfIllustration.vue'
import EyebrowLabel from './EyebrowLabel.vue'
import StatItem from './StatItem.vue'

const { reviews, genres, averageRating } = useReviews()

// Kerncijfers worden berekend, zodat ze meteen bijwerken bij een nieuwe review.
const averageFormatter = new Intl.NumberFormat('nl-BE', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

const stats = computed(() => [
  { label: 'reviews', value: String(reviews.value.length) },
  { label: 'genres', value: String(genres.value.length) },
  { label: 'gemiddelde score', value: averageFormatter.format(averageRating.value) },
])
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__content">
      <EyebrowLabel>Leesclub voor elke lezer</EyebrowLabel>
      <h1 id="hero-title" class="hero__title text-display-h1">Lees mee. Laat je mening achter.</h1>
      <p class="hero__intro text-body-large">
        Ontdek wat andere leden lezen, geef je eigen score en vertel waarom een boek de moeite
        waard is. Geen account nodig.
      </p>

      <div class="hero__actions">
        <BaseButton href="#review-formulier" size="large">Schrijf een review</BaseButton>
        <BaseButton href="#maandboek" variant="secondary" size="large">
          Bekijk het maandboek
        </BaseButton>
      </div>

      <dl class="hero__stats">
        <StatItem v-for="stat in stats" :key="stat.label" :value="stat.value" :label="stat.label" />
      </dl>
    </div>

    <BookshelfIllustration class="hero__illustration" />
  </section>
</template>

<style scoped>
/* Mobiel (Figma "Hero / Mobile"): alles onder elkaar, knoppen over de volle breedte. */
.hero {
  display: flex;
  flex-direction: column;
  gap: var(--space-10);
  padding-top: var(--space-8);
  padding-bottom: var(--space-12);
  padding-inline: var(--layout-gutter);
}

.hero__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.hero__title {
  color: var(--color-text-primary);
}

.hero__intro {
  color: var(--color-text-secondary);
}

.hero__actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.hero__stats {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-10);
  margin: 0;
}

.hero__illustration {
  align-self: center;
}

/* Vanaf tablet: knoppen naast elkaar, zoals op desktop. */
@media (min-width: 768px) {
  .hero__content {
    gap: var(--space-6);
  }

  .hero__actions {
    flex-direction: row;
    flex-wrap: wrap;
    gap: var(--space-4);
  }

  .hero__stats {
    gap: var(--space-12);
  }
}

/* Desktop (Figma "Hero / Desktop"): inhoud (max. 600 px) links, illustratie rechts. */
@media (min-width: 1024px) {
  .hero {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-10);
    padding-top: var(--space-16);
    padding-bottom: var(--space-20);
  }

  .hero__content {
    flex: 0 1 600px;
  }

  .hero__illustration {
    flex: 0 1 520px;
    min-width: 0;
  }
}
</style>
