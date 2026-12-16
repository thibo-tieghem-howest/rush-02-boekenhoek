<script setup>
import { computed, ref, useId } from 'vue'
import { Check, ChevronDown } from 'lucide-vue-next'
import FieldError from './FieldError.vue'

// Figma "Input": Type Text / Select / Textarea, State Default / Hover / Focus / Error / Valid.
// Hover en Focus zijn CSS; Error en Valid komen binnen als props.

// Extra attributen (bv. autocomplete) horen op het veld zelf, niet op de wrapper-div.
defineOptions({ inheritAttrs: false })

const props = defineProps({
  type: {
    type: String,
    default: 'text',
    validator: (value) => ['text', 'select', 'textarea'].includes(value),
  },
  label: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    default: '',
  },
  // Enkel voor type "select".
  options: {
    type: Array,
    default: () => [],
  },
  error: {
    type: String,
    default: '',
  },
  isValid: {
    type: Boolean,
    default: false,
  },
  // Id van een extra beschrijving buiten dit component (bv. de teller van het reviewveld).
  describedBy: {
    type: String,
    default: '',
  },
})

const model = defineModel({ type: String, default: '' })
const emit = defineEmits(['blur'])

// useId() geeft een unieke, stabiele id per component-instantie (Vue 3.5).
const fieldId = useId()
const errorId = `${fieldId}-error`

const fieldElement = ref(null)

const showValid = computed(() => props.isValid && !props.error)

const fieldAttributes = computed(() => ({
  id: fieldId,
  class: [
    'form-field__control text-body-default',
    `form-field__control--${props.type}`,
    { 'form-field__control--empty': !model.value },
  ],
  'aria-invalid': props.error ? 'true' : undefined,
  'aria-describedby': [props.error ? errorId : '', props.describedBy].join(' ').trim() || undefined,
  onBlur: () => emit('blur'),
}))

defineExpose({
  focus: () => fieldElement.value.focus(),
})
</script>

<template>
  <div
    class="form-field"
    :class="{ 'form-field--error': error, 'form-field--valid': showValid }"
  >
    <label :for="fieldId" class="form-field__label text-label-field">{{ label }}</label>

    <div class="form-field__box">
      <select
        v-if="type === 'select'"
        ref="fieldElement"
        v-model="model"
        v-bind="{ ...fieldAttributes, ...$attrs }"
      >
        <option value="" disabled>{{ placeholder }}</option>
        <option v-for="option in options" :key="option" :value="option">{{ option }}</option>
      </select>

      <textarea
        v-else-if="type === 'textarea'"
        ref="fieldElement"
        v-model="model"
        :placeholder="placeholder"
        v-bind="{ ...fieldAttributes, ...$attrs }"
      />

      <input
        v-else
        ref="fieldElement"
        v-model="model"
        type="text"
        :placeholder="placeholder"
        v-bind="{ ...fieldAttributes, ...$attrs }"
      />

      <span class="form-field__icons" aria-hidden="true">
        <Check v-if="showValid" :size="18" class="form-field__valid-icon" />
        <ChevronDown v-if="type === 'select'" :size="18" />
      </span>
    </div>

    <FieldError v-if="error" :id="errorId" :message="error" />
  </div>
</template>

<style scoped>
.form-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.form-field__label {
  color: var(--color-text-primary);
}

.form-field__box {
  position: relative;
}

/* Het eigenlijke veld (input, select of textarea). */
.form-field__control {
  display: block;
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-family: inherit;
  appearance: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.form-field__control::placeholder,
.form-field__control--select.form-field__control--empty {
  color: var(--color-text-placeholder);
}

/* Een geopende keuzelijst toont de opties altijd in de gewone tekstkleur. */
.form-field__control--select option {
  color: var(--color-text-primary);
}

/* Ruimte rechts voor chevron en/of vinkje. */
.form-field__control--select {
  padding-right: calc(var(--space-4) + 18px + var(--space-2));
  cursor: pointer;
}

.form-field--valid .form-field__control {
  padding-right: calc(var(--space-4) + 18px + var(--space-2));
}

.form-field--valid .form-field__control--select {
  padding-right: calc(var(--space-4) + 2 * 18px + 2 * var(--space-2));
}

.form-field__control--textarea {
  height: 120px;
  resize: vertical;
}

/*
 * Staten uit Figma. Dikkere randen (1,5 en 2 px) worden een box-shadow bovenop de rand van
 * 1 px, zodat het veld niet verspringt.
 */
.form-field__control:hover {
  border-color: var(--color-border-control);
}

.form-field__control:focus {
  outline: none;
  border-color: var(--color-border-focus);
  box-shadow: inset 0 0 0 1px var(--color-border-focus);
}

.form-field--error .form-field__control {
  border-color: var(--color-border-error);
  box-shadow: inset 0 0 0 0.5px var(--color-border-error);
}

.form-field--valid .form-field__control {
  border-color: var(--color-border-valid);
  box-shadow: inset 0 0 0 0.5px var(--color-border-valid);
}

/* Focus wint altijd, zodat altijd duidelijk is in welk veld er getypt wordt. */
.form-field--error .form-field__control:focus,
.form-field--valid .form-field__control:focus {
  border-color: var(--color-border-focus);
  box-shadow: inset 0 0 0 1px var(--color-border-focus);
}

.form-field__icons {
  position: absolute;
  top: 50%;
  right: var(--space-4);
  display: flex;
  gap: var(--space-2);
  color: var(--color-icon-primary);
  transform: translateY(-50%);
  pointer-events: none;
}

/* In een tekstvak staat het vinkje bovenaan, zoals in Figma. */
.form-field__control--textarea + .form-field__icons {
  top: var(--space-3);
  transform: none;
}

.form-field__valid-icon {
  color: var(--color-text-success);
}
</style>
