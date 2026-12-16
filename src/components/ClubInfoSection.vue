<script setup>
import { BookOpen, Calendar, Repeat } from 'lucide-vue-next'
import FeatureCard from './FeatureCard.vue'
import SectionHeading from './SectionHeading.vue'

// Het id van elke kaart is het anker voor de navigatie (#maandboek, #leesavond, #boekenruil).
const features = [
  {
    id: 'maandboek',
    icon: BookOpen,
    title: 'Maandboek',
    description:
      'Elke maand kiezen we samen een boek. Lees mee en deel je mening in de reviews hieronder.',
  },
  {
    id: 'leesavond',
    icon: Calendar,
    title: 'Leesavond',
    description:
      'Elke eerste donderdag om 19:30 in de bibliotheek. Koffie en thee zijn voorzien.',
  },
  {
    id: 'boekenruil',
    icon: Repeat,
    title: 'Boekenruil',
    description: 'Breng een boek mee dat je uit hebt en ruil het voor een nieuw leesavontuur.',
  },
]
</script>

<template>
  <section class="club-info" aria-labelledby="club-info-title">
    <SectionHeading
      eyebrow="Wat je moet weten"
      title="Alles voor je de eerste pagina omslaat"
      title-id="club-info-title"
      align="center"
    />

    <div class="club-info__cards">
      <FeatureCard
        v-for="feature in features"
        :id="feature.id"
        :key="feature.id"
        :icon="feature.icon"
        :title="feature.title"
        :description="feature.description"
      />
    </div>
  </section>
</template>

<style scoped>
.club-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  padding-top: var(--space-12);
  padding-bottom: var(--space-16);
  padding-inline: var(--layout-gutter);
}

.club-info__cards {
  display: grid;
  gap: var(--space-4);
}

@media (min-width: 768px) {
  .club-info {
    gap: var(--space-10);
    padding-top: var(--space-16);
    padding-bottom: var(--space-20);
  }

  /* Drie gelijke kolommen; minmax(0, 1fr) laat lange woorden de kolom niet oprekken. */
  .club-info__cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-6);
  }
}
</style>
