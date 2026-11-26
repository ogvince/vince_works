<template>
  <div>
    <p v-for="({ before, term, after }, index) in lines" :key="index">
      <template v-if="term">{{ before }}<button type="button" class="backdrop-word"
        :class="{ 'is-previewed': current === index }"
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
});
const emit = defineEmits(['preview']);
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
  if (event.pointerType === 'touch') return;
  clear();
  hovered.value = index;
}

function leave(event) {
  if (event.pointerType !== 'touch') hovered.value = null;
}

function focus(index, event) {
  if (event.currentTarget.matches(':focus-visible')) focused.value = index;
}

function toggle(index, event) {
  if (event.pointerType !== 'touch' && !window.matchMedia('(hover: none)').matches) return;
  const previous = pinned.value;
  clear();
  pinned.value = previous === index ? null : index;
}

watch(() => props.active, active => { if (!active) clear(); });
watch(() => props.active && current.value !== null ? props.highlights[current.value]?.image : null,
  source => emit('preview', source ?? null));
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
