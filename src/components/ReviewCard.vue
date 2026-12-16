<script setup>
import { computed } from 'vue'
import GenreTag from './GenreTag.vue'
import StarRating from './StarRating.vue'
import UserAvatar from './UserAvatar.vue'

// Figma "Review Card": Avatar, Rating en Tag zijn aparte componenten (exposed nested instances).
const props = defineProps({
  review: {
    type: Object,
    required: true,
    validator: (review) =>
      ['author', 'book', 'genre', 'rating', 'review', 'date'].every((key) => key in review),
  },
})

// "2026-11-28" → "28 nov". timeZone UTC: de datum zonder uur wordt als UTC gelezen,
// zo verspringt de dag niet door de tijdzone van de bezoeker.
const dateFormatter = new Intl.DateTimeFormat('nl-BE', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})

const formattedDate = computed(() =>
  dateFormatter.format(new Date(props.review.date)).replace('.', ''),
)
</script>

<template>
  <article class="review-card">
    <div class="review-card__author-row">
      <UserAvatar :name="review.author" />
      <div class="review-card__author">
        <p class="review-card__name text-label-name">{{ review.author }}</p>
        <time class="review-card__date text-caption-default" :datetime="review.date">
          {{ formattedDate }}
        </time>
      </div>
      <StarRating :rating="review.rating" />
    </div>

    <div class="review-card__book-row">
      <h4 class="review-card__book text-title-card">{{ review.book }}</h4>
      <GenreTag :genre="review.genre" />
    </div>

    <p class="review-card__text text-body-small">{{ review.review }}</p>
  </article>
</template>

<style scoped>
.review-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-5) var(--space-6) var(--space-6);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-lg);
  background-color: var(--color-bg-surface);
}

.review-card__author-row {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.review-card__author {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.review-card__name {
  overflow: hidden;
  color: var(--color-text-primary);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.review-card__date {
  color: var(--color-text-secondary);
}

.review-card__book-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2) var(--space-3);
}

.review-card__book {
  margin: 0;
  color: var(--color-text-primary);
}

.review-card__text {
  color: var(--color-text-secondary);
  overflow-wrap: anywhere;
}
</style>
