<script setup>
import { ref } from 'vue'
import AnnouncementBar from './components/AnnouncementBar.vue'
import ClubInfoSection from './components/ClubInfoSection.vue'
import HeroSection from './components/HeroSection.vue'
import ReviewsSection from './components/ReviewsSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'

const isBannerVisible = ref(true)
</script>

<template>
  <AnnouncementBar
    v-if="isBannerVisible"
    message="Leesavond: elke eerste donderdag om 19:30 in de bibliotheek. Schrijf je gratis in!"
    @close="isBannerVisible = false"
  />
  <SiteHeader />
  <main>
    <HeroSection />
    <ClubInfoSection />
    <ReviewsSection />
  </main>
  <SiteFooter />
</template>
