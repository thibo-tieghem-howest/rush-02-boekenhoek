<script setup>
import { computed, ref, watch } from 'vue'
import { ALL_GENRES, useReviews } from '../composables/useReviews.js'
import BaseButton from './BaseButton.vue'
import FilterChip from './FilterChip.vue'
import ReviewCard from './ReviewCard.vue'
import SortSelect from './SortSelect.vue'

const PAGE_SIZE = 6

const sortOptions = [
  { value: 'newest', label: 'Sorteren: Nieuwste' },
  { value: 'oldest', label: 'Sorteren: Oudste' },
]

// Twee v-models: de ouder (ReviewsSection) kan filter en sortering resetten na een nieuwe review.
const selectedGenre = defineModel('genre', { type: String, required: true })
const sortOrder = defineModel('sort', {
  type: String,
  required: true,
  validator: (value) => ['newest', 'oldest'].includes(value),
})

const { reviews, genres } = useReviews()

const chipLabels = computed(() => [ALL_GENRES, ...genres.value])
const visibleCount = ref(PAGE_SIZE)

// Afgeleide lijsten altijd met computed: filteren → sorteren → pagineren.
const filteredReviews = computed(() =>
  selectedGenre.value === ALL_GENRES
    ? reviews.value
    : reviews.value.filter((review) => review.genre === selectedGenre.value),
)

const sortedReviews = computed(() => {
  // Kopie maken: .sort() wijzigt de array zelf, en dat mag niet met de gedeelde data.
  const newestFirst = [...filteredReviews.value].sort(
    // Zelfde datum? Dan is het hoogste id (laatst toegevoegd) het nieuwst.
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id,
  )
  return sortOrder.value === 'newest' ? newestFirst : newestFirst.reverse()
})

const visibleReviews = computed(() => sortedReviews.value.slice(0, visibleCount.value))
const hasMoreReviews = computed(() => visibleCount.value < sortedReviews.value.length)

// Andere filter of sortering: opnieuw beginnen met de eerste pagina.
watch([selectedGenre, sortOrder], () => {
  visibleCount.value = PAGE_SIZE
})

function loadMoreReviews() {
  visibleCount.value += PAGE_SIZE
}
</script>

<template>
  <section class="review-list" aria-labelledby="review-list-title">
    <div class="review-list__header">
      <h3 id="review-list-title" class="review-list__title text-heading-h3">Alle reviews</h3>
      <SortSelect v-model="sortOrder" label="Sorteer reviews" :options="sortOptions" />
    </div>

    <div class="review-list__filters" role="group" aria-label="Filter op genre">
      <FilterChip
        v-for="label in chipLabels"
        :key="label"
        :label="label"
        :is-active="label === selectedGenre"
        @click="selectedGenre = label"
      />
    </div>

    <!-- aria-live: schermlezers horen het nieuwe aantal na filteren of meer laden. -->
    <p class="review-list__count text-body-small" aria-live="polite">
      Showing {{ visibleReviews.length }} of {{ reviews.length }} reviews
    </p>

    <ul v-if="visibleReviews.length" class="review-list__grid">
      <li v-for="review in visibleReviews" :key="review.id">
        <ReviewCard :review="review" />
      </li>
    </ul>
    <p v-else class="review-list__empty text-body-default">Nog geen reviews in dit genre.</p>

    <BaseButton
      v-if="hasMoreReviews"
      variant="secondary"
      class="review-list__more"
      @click="loadMoreReviews"
    >
      Meer reviews laden
    </BaseButton>
  </section>
</template>

<style scoped>
/* container-type: de kaarten reageren op de breedte van de lijst, niet van het scherm. */
.review-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  min-width: 0;
  container-type: inline-size;
}

.review-list__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.review-list__title {
  color: var(--color-text-primary);
}

.review-list__filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.review-list__count,
.review-list__empty {
  color: var(--color-text-secondary);
}

.review-list__grid {
  display: grid;
  align-items: start;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.review-list__more {
  align-self: stretch;
}

@container (min-width: 600px) {
  .review-list__filters {
    gap: var(--space-3);
  }

  .review-list__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-5);
  }

  .review-list__more {
    align-self: center;
  }
}
</style>
