<script setup>
import { ref, useId } from 'vue'
import FieldError from './FieldError.vue'

// Figma "Rating Select" + "Radio": één score tegelijk. Native radioknoppen geven
// toetsenbordbediening (pijltjes) en schermlezersteun zonder extra code.
const props = defineProps({
  legend: {
    type: String,
    required: true,
  },
  error: {
    type: String,
    default: '',
  },
})

const model = defineModel({ type: Number, default: null })
const emit = defineEmits(['blur'])

const groupName = useId()
const errorId = `${groupName}-error`
const scores = [1, 2, 3, 4, 5]
const radioElements = ref([])

// "blur" van de hele groep: pas wanneer de focus de fieldset echt verlaat,
// niet bij het wisselen tussen twee rondjes.
function handleFocusOut(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) emit('blur')
}

defineExpose({
  // Focus op de gekozen score, of anders op de eerste.
  focus: () => {
    const index = model.value ? scores.indexOf(model.value) : 0
    radioElements.value[Math.max(index, 0)].focus()
  },
})
</script>

<template>
  <fieldset class="rating-select" @focusout="handleFocusOut">
    <legend class="rating-select__legend text-label-field">{{ legend }}</legend>

    <div class="rating-select__options">
      <label v-for="score in scores" :key="score" class="rating-select__option text-body-default">
        <!-- :value met een getal + v-model geeft een Number terug, geen string. -->
        <input
          ref="radioElements"
          v-model="model"
          type="radio"
          class="rating-select__radio"
          :name="groupName"
          :value="score"
          :aria-invalid="props.error ? 'true' : undefined"
          :aria-describedby="props.error ? errorId : undefined"
        />
        {{ score }}
      </label>
    </div>

    <FieldError v-if="error" :id="errorId" :message="error" class="rating-select__error" />
  </fieldset>
</template>

<style scoped>
.rating-select {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
  padding: 0;
  border: 0;
}

.rating-select__legend {
  padding: 0;
  margin-bottom: var(--space-2);
  color: var(--color-text-primary);
}

.rating-select__options {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
}

.rating-select__option {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-text-primary);
  cursor: pointer;
}

/* Eigen rondje (Figma "Radio/Control"): appearance: none haalt de browserstijl weg. */
.rating-select__radio {
  width: 22px;
  height: 22px;
  margin: 0;
  border: 1.5px solid var(--color-border-control);
  border-radius: var(--radius-full);
  background-color: var(--color-bg-surface);
  appearance: none;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.rating-select__radio:hover {
  border-color: var(--color-border-focus);
}

.rating-select__radio:checked {
  border-color: var(--color-bg-brand);
  background-color: var(--color-bg-brand);
}

.rating-select__radio[aria-invalid='true']:not(:checked) {
  border-color: var(--color-border-error);
}

/* Op de smalste schermen (360 px) passen de vijf scores zo nog op één rij. */
@media (max-width: 379px) {
  .rating-select__options {
    column-gap: var(--space-3);
  }
}
</style>
