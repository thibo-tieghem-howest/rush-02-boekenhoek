<script setup>
import { useTheme } from '../composables/useTheme.js'
import BaseButton from './BaseButton.vue'
import NavLink from './NavLink.vue'
import SiteLogo from './SiteLogo.vue'
import ThemeToggle from './ThemeToggle.vue'

const navigationLinks = [
  { label: 'Reviews', href: '#reviews' },
  { label: 'Maandboek', href: '#maandboek' },
  { label: 'Leesavond', href: '#leesavond' },
]

const { isDark } = useTheme()
</script>

<template>
  <header class="site-header">
    <SiteLogo class="site-header__logo" />

    <nav class="site-header__nav" aria-label="Hoofdnavigatie">
      <ul class="site-header__links">
        <li v-for="link in navigationLinks" :key="link.href">
          <NavLink :href="link.href" :label="link.label" />
        </li>
      </ul>
    </nav>

    <div class="site-header__actions">
      <ThemeToggle v-model="isDark" class="site-header__theme-toggle" />
      <BaseButton class="site-header__cta">Word lid</BaseButton>
    </div>
  </header>
</template>

<style scoped>
/*
 * Mobiel (Figma "Header / Mobile"): twee rijen.
 *   rij 1: logo ............ Word lid   (area "top", over de volle breedte)
 *   rij 2: navigatie ..... themawissel
 * Logo en knop delen de area "top" (start en end). Zo bepaalt enkel de wissel de breedte van
 * de tweede kolom en krijgt de navigatie alle overige ruimte.
 * De DOM-volgorde blijft logo → nav → acties, enkel de plaatsing verandert via grid-areas.
 */
.site-header {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'top top'
    'nav toggle';
  align-items: center;
  /* Zoals de Figma "Nav Row": geen vaste gap, de 1fr-kolom duwt de wissel naar rechts. */
  row-gap: var(--space-2);
  padding-top: var(--space-4);
  padding-bottom: var(--space-3);
  padding-inline: var(--layout-gutter);
}

/* Grid-items rekken standaard uit; zo blijft het klikvlak van het logo even groot als het logo. */
.site-header__logo {
  grid-area: top;
  justify-self: start;
}

.site-header__nav {
  grid-area: nav;
}

/* display: contents laat de wrapper "wegvallen", zodat wissel en knop zelf grid-items worden. */
.site-header__actions {
  display: contents;
}

.site-header__theme-toggle {
  grid-area: toggle;
  justify-self: end;
}

.site-header__cta {
  grid-area: top;
  justify-self: end;
}

.site-header__links {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

/*
 * Desktop (Figma "Header / Desktop"): één rij.
 *   logo ...... navigatie ...... themawissel  Word lid
 * Kolommen 1fr | auto | 1fr houden de navigatie exact in het midden.
 */
@media (min-width: 768px) {
  .site-header {
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas: 'logo nav actions';
    column-gap: var(--space-4);
    padding-block: var(--space-5);
  }

  .site-header__logo {
    grid-area: logo;
  }

  .site-header__actions {
    grid-area: actions;
    display: flex;
    align-items: center;
    justify-self: end;
    gap: var(--space-4);
  }

  .site-header__links {
    column-gap: var(--space-8);
  }
}
</style>
