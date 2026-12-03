<template>
  <div ref="prose">
    <p v-for="({ before, term, after }, index) in lines" :key="index" data-reveal>
      <template v-if="term">{{ before }}<button type="button" class="backdrop-word"
        :class="{ 'is-previewed': current === index }"
        :aria-pressed="tapMode ? pinned === index : undefined"
        :data-cursor-label="cursorLabel" data-cursor-mark="◉" data-cursor-magnet
        @pointerenter="enter(index, $event)" @pointerleave="leave"
        @focus="focus(index, $event)" @blur="focused = null"
        @click="toggle(index, $event)" @keydown.esc.stop="clear">{{ term }}</button>{{ after }}</template>
      <template v-else>{{ before }}</template>
    </p>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';

const props = defineProps({
  paragraphs: { type: Array, required: true },
  highlights: { type: Array, required: true },
  active: { type: Boolean, required: true },
  tapMode: Boolean,
  cursorLabel: String,
});
const emit = defineEmits(['preview']);
const prose = ref(null);
const hovered = ref(null);
const focused = ref(null);
const pinned = ref(null);
const current = computed(() => hovered.value ?? focused.value ?? pinned.value);
const lines = computed(() => props.paragraphs.map((text, index) => {
  const term = props.highlights[index]?.term;
  const start = term ? text.indexOf(term) : -1;
  return start === -1
    ? { before: text }
    : { before: text.slice(0, start), term, after: text.slice(start + term.length) };
}));

function clear() {
  hovered.value = null;
  focused.value = null;
  pinned.value = null;
}

function enter(index, event) {
  if (props.tapMode || event.pointerType === 'touch') return;
  clear();
  hovered.value = index;
}

function leave(event) {
  if (event.pointerType !== 'touch') hovered.value = null;
}

function focus(index, event) {
  if (!props.tapMode && event.currentTarget.matches(':focus-visible')) focused.value = index;
}

function toggle(index, event) {
  if (!props.tapMode && event.pointerType !== 'touch' && !window.matchMedia('(hover: none)').matches) return;
  const previous = pinned.value;
  clear();
  pinned.value = previous === index ? null : index;
}

watch([() => props.active, () => props.tapMode], ([active, tapMode]) => {
  clear();
  if (!active || !tapMode) return;
  const index = props.highlights.findIndex(highlight => highlight.mobileDefault);
  if (index >= 0) pinned.value = index;
});
watch(pinned, (index, _previous, onCleanup) => {
  if (index === null) return;
  function clearOutside(event) {
    const word = event.target.closest?.('.backdrop-word');
    if (!word || !prose.value?.contains(word)) clear();
  }
  document.addEventListener('pointerdown', clearOutside);
  onCleanup(() => document.removeEventListener('pointerdown', clearOutside));
});
watch(() => props.active ? props.highlights[current.value] ?? null : null,
  highlight => emit('preview', highlight));
</script>

<style scoped>
.backdrop-word {
  display: inline;
  padding: 0;
  border: 0;
  background: transparent;
  color: #f2f2f2;
  font: inherit;
  text-decoration: underline;
  text-decoration-color: #999;
  text-underline-offset: 0.25em;
  cursor: pointer;
}
.backdrop-word.is-previewed { text-decoration-color: currentColor; }
</style>
