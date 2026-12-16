<script setup>
// Figma-component "Button": varianten Style (Primary/Secondary) en Size (Medium/Large).
// De Hover-variant uit Figma is gewoon :hover in CSS.
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary'].includes(value),
  },
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['medium', 'large'].includes(value),
  },
  // Met een href wordt het een link (<a>), anders een <button>.
  href: {
    type: String,
    default: null,
  },
  // Enkel voor een <button>: "submit" verzendt het formulier waarin de knop staat.
  type: {
    type: String,
    default: 'button',
    validator: (value) => ['button', 'submit'].includes(value),
  },
})
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : type"
    class="button"
    :class="[`button--${variant}`, `button--${size}`]"
  >
    <slot />
  </component>
</template>

<style scoped>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: var(--radius-full);
  font-family: inherit;
  font-size: var(--font-label-button-size);
  font-weight: var(--font-label-button-weight);
  line-height: var(--font-label-button-line-height);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.button--medium {
  padding: var(--space-3) var(--space-5);
}

.button--large {
  padding: var(--space-4) var(--space-7);
}

.button--primary {
  background-color: var(--color-bg-brand);
  color: var(--color-text-on-brand);
}

.button--primary:hover {
  background-color: var(--color-bg-brand-hover);
}

.button--secondary {
  background-color: transparent;
  border: 1.5px solid var(--color-border-strong);
  color: var(--color-text-primary);
}

.button--secondary:hover {
  background-color: var(--color-bg-hover);
}
</style>
