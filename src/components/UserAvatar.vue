<script setup>
import { computed } from 'vue'

// Figma "Avatar": initiaal in een ronde badge.
const props = defineProps({
  name: {
    type: String,
    required: true,
  },
})

const initial = computed(() => props.name.trim().charAt(0).toUpperCase())
</script>

<template>
  <!-- De naam staat al naast de avatar, dus de initiaal is voor schermlezers overbodig. -->
  <span class="avatar text-label-name" aria-hidden="true">{{ initial }}</span>
</template>

<style scoped>
.avatar {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-full);
  background-color: var(--color-bg-brand-subtle);
  color: var(--color-text-brand);
}
</style>
