<template>
  <div ref="frame" class="backdrop-grid" :class="{ 'backdrop-grid--guides': guides }" aria-hidden="true">
    <div class="grid-columns" :style="{ gridTemplateColumns: tracks?.columns.join(' ') }">
      <span v-for="column in tracks?.columns.length ?? (guides ? 2 : 3)" :key="column" class="grid-band"></span>
    </div>
    <div class="grid-rows" :style="{ gridTemplateRows: tracks?.rows.join(' ') }">
      <span v-for="row in tracks?.rows.length ?? (guides ? 4 : 3)" :key="row" class="grid-row"></span>
    </div>
  </div>
</template>

<script setup>
import { ref, shallowRef, watchEffect } from 'vue';

const props = defineProps({
  panel: { type: Object, default: null },
  guides: Boolean,
});
const frame = ref(null);
const tracks = shallowRef(null);

function trackSizes(length, anchors) {
  const stops = [0, ...anchors.filter(point => point > 1 && point < length - 1).sort((a, b) => a - b)];
  const distinct = stops.filter((point, index) => index === 0 || point - stops[index - 1] > 1);
  return [...distinct.slice(1), length].map((point, index) => `${point - distinct[index]}px`);
}

watchEffect(onCleanup => {
  const grid = frame.value;
  const panel = props.panel;
  const guides = props.guides;
  tracks.value = null;
  if (!grid || !panel) return;

  const screen = panel.closest('.home-screen');
  const header = grid.closest('#vince_works')?.querySelector('.legacy-header');
  const cartouche = grid.parentElement.querySelector('.site-cartouche');

  function sync() {
    const bounds = grid.getBoundingClientRect();
    const block = panel.getBoundingClientRect();
    if (!bounds.width || !bounds.height || !block.width || !block.height) return;

    const headerBounds = header?.getBoundingClientRect();
    const cartoucheBounds = cartouche?.getBoundingClientRect();
    const columns = [block.left - bounds.left, block.right - bounds.left - 1];
    const rows = [block.top - bounds.top, block.bottom - bounds.top - 1];

    if (headerBounds?.width) rows.push(headerBounds.bottom - bounds.top);
    if (cartoucheBounds?.width) rows.push(cartoucheBounds.top - bounds.top);
    if (guides) {
      columns.push(window.innerWidth / 2 - bounds.left);
      rows.push(window.innerHeight / 2 - bounds.top);
    } else if (headerBounds?.width) {
      columns.push(headerBounds.left - bounds.left, headerBounds.right - bounds.left);
    }

    tracks.value = {
      columns: trackSizes(bounds.width, columns),
      rows: trackSizes(bounds.height, rows),
    };
  }

  const observer = new ResizeObserver(sync);
  for (const element of [grid, panel, screen, header, cartouche]) {
    if (element) observer.observe(element);
  }
  let frameRequest = 0;
  function scheduleSync() {
    if (frameRequest) return;
    frameRequest = requestAnimationFrame(() => {
      frameRequest = 0;
      sync();
    });
  }
  screen?.addEventListener('scroll', scheduleSync, { passive: true });
  sync();
  onCleanup(() => {
    observer.disconnect();
    cancelAnimationFrame(frameRequest);
    screen?.removeEventListener('scroll', scheduleSync);
  });
}, { flush: 'post' });
</script>

<style scoped>
.backdrop-grid {
  --grid-cell: calc(var(--panel-max-width) / 5);
  position: absolute;
  inset: var(--panel-top) var(--panel-right) var(--panel-bottom) var(--panel-left);
  overflow: hidden;
  border-radius: var(--panel-radius);
  pointer-events: none;
  box-shadow:
    inset -1px 0 var(--guide-line),
    inset 0 1px var(--guide-line),
    inset 0 -1px var(--guide-line);
}
.backdrop-grid--collaborations {
  --grid-cell: calc(var(--panel-max-width) / 4);
  --grid-row: 64px;
}
.backdrop-grid--hidden { opacity: 0; }
@media (prefers-reduced-motion: no-preference) {
  .backdrop-grid--about,
  .backdrop-grid--expertise,
  .backdrop-grid--approach,
  .backdrop-grid--collaborations { transition: opacity 360ms ease-in-out; }
}
.grid-columns, .grid-rows {
  position: absolute;
  inset: 0;
  display: grid;
}
.grid-columns {
  grid-template-columns: minmax(0, 1fr) min(var(--panel-preferred-width), 100%) minmax(0, 1fr);
}
.grid-rows {
  grid-template-rows: var(--panel-height) minmax(0, 1fr) var(--panel-height);
}
.grid-band {
  background: linear-gradient(to right, var(--guide-line) 1px, transparent 1px)
    left / var(--grid-cell) 100% round no-repeat;
}
.grid-row:not(:first-child) {
  background: linear-gradient(to bottom, var(--guide-line) 1px, transparent 1px)
    top / 100% var(--grid-row, var(--grid-cell)) no-repeat round;
}
.grid-row:last-child,
.backdrop-grid--guides .grid-band,
.backdrop-grid--guides .grid-row {
  background-repeat: no-repeat;
}
.backdrop-grid--guides .grid-columns {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.backdrop-grid--guides .grid-rows {
  grid-template-rows: var(--panel-height) repeat(2, minmax(0, 1fr)) var(--panel-height);
}
</style>
