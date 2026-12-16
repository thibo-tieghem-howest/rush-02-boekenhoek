<script setup>
import { ChevronDown } from 'lucide-vue-next'

// Figma "Input", Type=Dropdown: compacte keuzelijst zonder zichtbaar label.
defineProps({
  // Toegankelijke naam, want er is geen zichtbaar label.
  label: {
    type: String,
    required: true,
  },
  options: {
    type: Array,
    required: true,
    validator: (options) => options.every((option) => 'value' in option && 'label' in option),
  },
})

const model = defineModel({ type: String, required: true })
</script>

<template>
  <div class="sort-select">
    <select v-model="model" class="sort-select__control text-label-field" :aria-label="label">
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <ChevronDown :size="18" class="sort-select__icon" aria-hidden="true" />
  </div>
</template>

<style scoped>
.sort-select {
  position: relative;
  flex-shrink: 0;
}

.sort-select__control {
  padding: var(--space-2) calc(var(--space-4) + 18px + var(--space-2)) var(--space-2)
    var(--space-4);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-family: inherit;
  appearance: none;
  cursor: pointer;
}

.sort-select__control:hover {
  border-color: var(--color-border-control);
}

.sort-select__icon {
  position: absolute;
  top: 50%;
  right: var(--space-4);
  color: var(--color-icon-primary);
  transform: translateY(-50%);
  pointer-events: none;
}
</style>
