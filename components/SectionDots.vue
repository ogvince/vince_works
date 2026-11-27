<template>
  <nav class="section-dots" :aria-label="label" :style="{ '--dot-count': items.length }">
    <button v-for="(item, index) in items" :key="item.id" type="button"
      :aria-label="item.label" :aria-current="active === index ? 'step' : undefined"
      @pointerenter="previewPointer(index, $event)"
      @pointerleave="previewPointer(null, $event)"
      @focus="previewFocus(index, $event)"
      @blur="$emit('preview', null)"
      @click="$emit('select', index)">
      <span class="pager-dot" aria-hidden="true"></span>
      <span class="pager-label" aria-hidden="true">{{ item.label }}</span>
    </button>
  </nav>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  items: { type: Array, required: true },
  active: { type: Number, required: true },
});
const emit = defineEmits(['select', 'preview']);

function previewPointer(index, event) {
  if (event.pointerType !== 'touch') emit('preview', index);
}

function previewFocus(index, event) {
  if (event.currentTarget.matches(':focus-visible')) emit('preview', index);
}
</script>

<style scoped>
.section-dots {
  --dot-paper: #f2f2f2;
  position: absolute;
  z-index: 3;
  top: 50%;
  right: max(6px, env(safe-area-inset-right, 0px));
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
}
.section-dots button {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(32px, 4vw, 44px);
  height: min(clamp(28px, 6vh, 40px), max(16px, calc((100dvh - 160px) / var(--dot-count))));
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}
.pager-dot {
  position: relative;
  width: 8px;
  height: 8px;
  border: 1px solid var(--dot-paper);
  border-radius: 50%;
  filter: drop-shadow(0 0 1px #000);
}
.pager-dot::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot-paper);
  opacity: 0;
  transform: scale(0.5);
}
[aria-current="step"] .pager-dot::after {
  opacity: 1;
  transform: scale(1);
}
@media (prefers-reduced-motion: no-preference) {
  .pager-dot::after {
    transition: opacity 220ms ease, transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
  }
}
.section-dots button:focus-visible {
  outline: 2px solid var(--dot-paper);
  outline-offset: -4px;
}
.pager-label {
  display: none;
  position: absolute;
  right: 100%;
  padding: 0.4rem 0.65rem;
  border-radius: var(--panel-radius);
  background: var(--dot-paper);
  color: #111;
  font: 500 var(--type-meta, 0.8125rem) / 1.2 'Lausanne 500', sans-serif;
  white-space: nowrap;
  pointer-events: none;
}
button:focus-visible .pager-label { display: block; }
@media (hover: hover) {
  button:hover .pager-label { display: block; }
}
</style>
