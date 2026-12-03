<template>
  <nav class="site-cartouche slide-cartouche" :aria-label="label">
    <button type="button" :aria-label="previousLabel" :title="previousLabel" :aria-disabled="previousDisabled"
      @click="!previousDisabled && $emit('step', -1)">↑</button>
    <div class="slide-cartouche-center" aria-live="polite" aria-atomic="true">
      <slot />
    </div>
    <button type="button" :aria-label="nextLabel" :title="nextLabel" :aria-disabled="nextDisabled"
      @click="!nextDisabled && $emit('step', 1)">↓</button>
  </nav>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  previousLabel: { type: String, required: true },
  nextLabel: { type: String, required: true },
  previousDisabled: Boolean,
  nextDisabled: Boolean,
});
defineEmits(['step']);
</script>

<style scoped>
.slide-cartouche {
  z-index: 3;
  display: grid;
  grid-template-columns: var(--panel-control-width) minmax(0, 1fr) var(--panel-control-width);
  gap: 0;
  padding: 0;
  font-size: 1rem;
}
.slide-cartouche-center { border-inline: 1px solid var(--panel-divider); }
.slide-cartouche button {
  height: var(--panel-height);
  border: 0;
  border-radius: var(--panel-radius);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 1.2rem;
  cursor: pointer;
}
.slide-cartouche button[aria-disabled="true"] { opacity: 0.32; cursor: default; }
.slide-cartouche button:not([aria-disabled="true"]):hover { background: var(--panel-control-hover); }
.slide-cartouche button:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
.slide-cartouche :deep(.slide-caption-text) {
  display: grid;
  gap: 0.25rem;
  padding: 0.3rem;
  line-height: 1.15;
}
.slide-cartouche :deep(.slide-caption-text > strong) {
  font-family: 'Lausanne 500', sans-serif;
  font-weight: 500;
  text-transform: uppercase;
}
.slide-cartouche :deep(.slide-caption-text > span) {
  font-family: 'Lausanne 300', sans-serif;
  font-size: 0.75rem;
  font-weight: 300;
}
@media (max-width: 700px) {
  .slide-cartouche { font-size: 14px; }
}
</style>
