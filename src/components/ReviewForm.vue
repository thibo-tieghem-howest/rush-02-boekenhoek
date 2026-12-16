<script setup>
import { computed, nextTick, reactive, ref, useId } from 'vue'
import { CircleCheck } from 'lucide-vue-next'
import { useReviews } from '../composables/useReviews.js'
import { REVIEW_MAX_LENGTH, validateReview } from '../utils/validateReview.js'
import BaseButton from './BaseButton.vue'
import FormField from './FormField.vue'
import RatingSelect from './RatingSelect.vue'

// Figma "Review Form": staten Leeg / Focus / Fout / Geldig / Verzonden.
const emit = defineEmits(['submitted'])

const { books, addReview } = useReviews()

// Volgorde van de velden in het formulier: bepaalt welk fout veld eerst de focus krijgt.
const FIELD_ORDER = ['author', 'book', 'rating', 'review']

function createEmptyValues() {
  return { author: '', book: '', rating: null, review: '' }
}

const values = reactive(createEmptyValues())

// Een veld is "aangeraakt" na blur of na een verzendpoging. Pas dan tonen we fouten,
// zodat een bezoeker niet meteen in het rood staat bij een leeg formulier.
const touched = reactive({ author: false, book: false, rating: false, review: false })

const isSent = ref(false)

// computed: herberekent bij elke wijziging, dus een fout verdwijnt zodra de invoer geldig is.
const errors = computed(() => validateReview(values, books))

const visibleError = (field) => (touched[field] ? errors.value[field] : '')
const isFieldValid = (field) => touched[field] && !errors.value[field]

const counterId = useId()
const reviewLength = computed(() => values.review.trim().length)

// Template refs naar de velden, om het eerste foute veld te focussen.
const authorField = ref(null)
const bookField = ref(null)
const ratingField = ref(null)
const reviewField = ref(null)
const fieldRefs = { author: authorField, book: bookField, rating: ratingField, review: reviewField }

const confirmation = ref(null)

function resetForm() {
  Object.assign(values, createEmptyValues())
  FIELD_ORDER.forEach((field) => (touched[field] = false))
}

async function handleSubmit() {
  FIELD_ORDER.forEach((field) => (touched[field] = true))

  const firstInvalidField = FIELD_ORDER.find((field) => errors.value[field])
  if (firstInvalidField) {
    fieldRefs[firstInvalidField].value.focus()
    return
  }

  addReview({
    author: values.author.trim(),
    book: values.book,
    rating: values.rating,
    review: values.review.trim(),
  })
  emit('submitted')
  resetForm()
  isSent.value = true

  // Wachten tot Vue de bevestiging gerenderd heeft, dan pas focussen.
  await nextTick()
  confirmation.value.focus()
}

async function writeAnotherReview() {
  isSent.value = false
  await nextTick()
  authorField.value.focus()
}
</script>

<template>
  <section id="review-formulier" class="review-form" aria-labelledby="review-form-title">
    <h3 id="review-form-title" class="review-form__title text-heading-h4">Schrijf een review</h3>

    <div v-if="isSent" class="review-form__sent">
      <div ref="confirmation" class="review-form__success" tabindex="-1">
        <span class="review-form__success-icon" aria-hidden="true">
          <CircleCheck :size="32" />
        </span>
        <p class="review-form__success-title text-heading-h4">Bedankt voor je review!</p>
        <p class="review-form__success-text text-body-default">
          Je review is verzonden en verschijnt bovenaan de lijst, zodat de volgende lezer hem
          meteen ziet.
        </p>
      </div>
      <BaseButton variant="secondary" size="large" @click="writeAnotherReview">
        Schrijf nog een review
      </BaseButton>
    </div>

    <!-- novalidate: geen browserbubbels, enkel onze eigen foutmeldingen. -->
    <form v-else class="review-form__fields" novalidate @submit.prevent="handleSubmit">
      <FormField
        ref="authorField"
        v-model="values.author"
        label="Je naam"
        placeholder="Bv. Lotte"
        autocomplete="name"
        :error="visibleError('author')"
        :is-valid="isFieldValid('author')"
        @blur="touched.author = true"
      />

      <FormField
        ref="bookField"
        v-model="values.book"
        type="select"
        label="Boek"
        placeholder="Kies een boek"
        :options="books"
        :error="visibleError('book')"
        :is-valid="isFieldValid('book')"
        @blur="touched.book = true"
      />

      <RatingSelect
        ref="ratingField"
        v-model="values.rating"
        legend="Beoordeling"
        :error="visibleError('rating')"
        @blur="touched.rating = true"
      />

      <div class="review-form__review">
        <FormField
          ref="reviewField"
          v-model="values.review"
          type="textarea"
          label="Je review"
          placeholder="Wat vond je van het boek?"
          :described-by="counterId"
          :error="visibleError('review')"
          :is-valid="isFieldValid('review')"
          @blur="touched.review = true"
        />
        <p
          :id="counterId"
          class="review-form__counter text-caption-default"
          :class="{ 'review-form__counter--over': reviewLength > REVIEW_MAX_LENGTH }"
        >
          {{ reviewLength }} / {{ REVIEW_MAX_LENGTH }}
        </p>
      </div>

      <BaseButton type="submit" size="large" class="review-form__submit">Plaats review</BaseButton>
    </form>
  </section>
</template>

<style scoped>
.review-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  padding: var(--space-7);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-lg);
  background-color: var(--color-bg-surface);
  scroll-margin-top: var(--space-6);
}

.review-form__title {
  color: var(--color-text-primary);
}

.review-form__fields,
.review-form__sent {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.review-form__review {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.review-form__counter {
  color: var(--color-text-secondary);
  text-align: right;
}

.review-form__counter--over {
  color: var(--color-text-error);
}

.review-form__submit {
  width: 100%;
}

/* Figma staat "Verzonden". */
.review-form__success {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  padding-top: var(--space-6);
  padding-bottom: var(--space-2);
  text-align: center;
}

.review-form__success:focus {
  outline: none;
}

.review-form__success-icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: var(--radius-full);
  background-color: var(--color-bg-success-subtle);
  color: var(--color-text-success);
}

.review-form__success-title {
  color: var(--color-text-primary);
}

.review-form__success-text {
  color: var(--color-text-secondary);
}
</style>
