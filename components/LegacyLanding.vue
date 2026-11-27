<template>
  <main class="legal-page" aria-label="vince.works">
    <BackdropGrid />
    <LegalContent :locale="locale" />
  </main>
</template>

<script setup>
defineProps({ locale: { type: String, default: 'en' } });
</script>

<style scoped>
.legal-page {
  position: relative;
  width: 100%;
  height: var(--viewport-height);
  overflow: hidden;
  background: #000;
}
:global(html:has(.legal-page)), :global(body:has(.legal-page)) {
  overflow: hidden;
  overscroll-behavior: none;
}
</style>
