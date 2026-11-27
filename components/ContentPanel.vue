<template>
  <section class="content-panel" :aria-labelledby="labelledby" tabindex="0">
    <div class="content-inner"><slot /></div>
  </section>
</template>

<script setup>
defineProps({ labelledby: { type: String, required: true } });
</script>

<style scoped>
.content-panel {
  /* Golden-ratio scale; half steps keep the secondary text comfortably readable. */
  --text-base: clamp(15px, 1.2vw, 17px);
  --text-title: calc(var(--text-base) * 1.618);
  --text-small: calc(var(--text-base) / 1.272);
  position: absolute;
  inset: var(--screen-top) var(--safe-right) var(--screen-bottom) var(--safe-left);
  z-index: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overscroll-behavior: none;
  padding: clamp(16px, 3vh, 32px) clamp(20px, 5vw, 48px);
  scroll-padding-block: 16px;
  color: #fff;
  font-family: 'Lausanne 300', sans-serif;
  font-weight: 300;
  font-size: var(--text-base);
  line-height: 1.618;
}
.content-inner {
  flex: none;
  width: 100%;
  max-width: 600px;
  margin: auto;
}
.content-panel:focus-visible {
  outline: 1px solid #fff;
  outline-offset: -4px;
}
.content-inner :deep(*) {
  user-select: text;
  -webkit-user-select: text;
}
.content-inner :deep(h1) {
  margin: 0 0 26px;
  font-family: 'Lausanne 500', sans-serif;
  font-size: var(--text-title);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.035em;
  white-space: nowrap;
}
.content-inner :deep(h1:focus) { outline: none; }
.content-inner :deep(h2) {
  margin: 0 0 12px;
  font-family: 'Lausanne 500', sans-serif;
  font-size: var(--text-small);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}
.content-inner :deep(section) { margin: 0 0 32px; }
.content-inner :deep(p) {
  margin: 0 0 16px;
  font-family: 'Lausanne 300', sans-serif;
  font-weight: 300;
  text-align: justify;
  text-align-last: left;
  hyphens: auto;
  -webkit-hyphens: auto;
}
.content-inner :deep(a:not(.link-button)) {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 3px;
  overflow-wrap: anywhere;
}
.content-inner :deep(a:not(.link-button):hover) { text-decoration-thickness: 2px; }
.content-inner :deep(a:not(.link-button):focus-visible) {
  outline: 2px solid #fff;
  outline-offset: 4px;
}
.content-inner :deep(.back-home) {
  display: flex;
  width: fit-content;
  margin-inline: auto;
}
</style>
