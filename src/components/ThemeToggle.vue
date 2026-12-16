<script setup>
import { Moon, Sun } from 'lucide-vue-next'

// Figma-component "Theme Toggle": Theme (Light/Dark) wordt de v-model-waarde,
// State (Default/Hover) wordt :hover in CSS.
const isDark = defineModel({ type: Boolean, required: true })
</script>

<template>
  <button
    type="button"
    role="switch"
    class="theme-toggle"
    :class="{ 'theme-toggle--dark': isDark }"
    :aria-checked="isDark"
    aria-label="Donker thema"
    @click="isDark = !isDark"
  >
    <span class="theme-toggle__slot" aria-hidden="true"><Sun :size="16" /></span>
    <span class="theme-toggle__slot" aria-hidden="true"><Moon :size="16" /></span>
    <span class="theme-toggle__knob" aria-hidden="true">
      <component :is="isDark ? Moon : Sun" :size="16" />
    </span>
  </button>
</template>

<style scoped>
.theme-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-full);
  background-color: var(--color-bg-brand-subtle);
  cursor: pointer;
  transition: border-color 0.15s ease;
}

/* Figma Hover: rand van 1,5 px. De extra 0,5 px komt als schaduw, zodat er niets verspringt. */
.theme-toggle:hover {
  border-color: var(--color-border-focus);
  box-shadow: 0 0 0 0.5px var(--color-border-focus);
}

.theme-toggle__slot {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  color: var(--color-text-secondary);
}

/* De knop ligt over het actieve slot en schuift 32 px (slot + gap) naar rechts bij donker. */
.theme-toggle__knob {
  position: absolute;
  top: 3px;
  left: 3px;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  background-color: var(--color-bg-surface);
  box-shadow: var(--shadow-knob);
  color: var(--color-icon-rating);
  transition: transform 0.2s ease;
}

.theme-toggle--dark .theme-toggle__knob {
  transform: translateX(32px);
  color: var(--color-icon-brand);
}

@media (prefers-reduced-motion: reduce) {
  .theme-toggle__knob {
    transition: none;
  }
}
</style>
