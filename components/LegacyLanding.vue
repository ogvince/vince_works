<template>
  <main class="ascii-home" aria-label="vince.works">
    <LegalContent :locale="locale" />
  </main>
</template>

<script setup>
defineProps({ locale: { type: String, default: 'en' } });
</script>

<style scoped>
.ascii-home {
  --content-overlay: rgb(0 0 0 / 78%);
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background: #000 url('~/assets/ascii-still.svg') center / cover no-repeat;
}
</style>
