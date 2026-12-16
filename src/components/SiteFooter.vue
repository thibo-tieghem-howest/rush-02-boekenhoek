<template>
  <!-- Figma "Footer": Viewport Desktop / Mobile. -->
  <footer class="site-footer">
    <div class="site-footer__brand">
      <p class="site-footer__name text-heading-h4">Boekenhoek</p>
      <address class="site-footer__address text-body-small">Bibliotheek Noord, Leesstraat 12</address>
    </div>
    <p class="site-footer__copyright text-body-small">© 2026 Boekenhoek. Een fictieve leesclub.</p>
  </footer>
</template>

<style scoped>
.site-footer {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  padding-block: var(--space-10);
  padding-inline: var(--layout-gutter);
  background-color: var(--color-bg-inverse);
}

.site-footer__brand {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.site-footer__name {
  color: var(--color-text-on-inverse);
}

.site-footer__address {
  font-style: normal;
}

.site-footer__address,
.site-footer__copyright {
  color: var(--color-text-on-inverse-muted);
}

@media (min-width: 768px) {
  .site-footer {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding-block: var(--space-12);
  }
}
</style>
