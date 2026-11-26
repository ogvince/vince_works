<template>
  <main class="ascii-home" aria-label="vince.works">
    <AsciiBackground :paused="motionPaused" />
    <LegalContent :locale="locale" />
    <button class="motion-toggle" type="button" :aria-label="motionLabel" :title="motionLabel" :aria-pressed="motionPaused" @click="motionPaused = !motionPaused">
      <svg v-if="motionPaused" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2 13 8 4 14Z" /></svg>
      <svg v-else viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2H6V14H4ZM10 2H12V14H10Z" /></svg>
    </button>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue';
import { home as homeCopy } from '~/content/home.mjs';

const props = defineProps({ locale: { type: String, default: 'en' } });
const motionPaused = ref(false);
const motionLabel = computed(() => homeCopy[props.locale].ui[motionPaused.value ? 'resume' : 'pause']);

</script>

<style scoped>
.ascii-home {
  --content-overlay: rgb(0 0 0 / 78%);
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background: #000;
}

.motion-toggle {
  position: fixed;
  right: 12px;
  bottom: calc(8px + env(safe-area-inset-bottom));
  z-index: 21;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  padding: 0;
  background: transparent;
  color: #fff;
  cursor: pointer;
}
.motion-toggle svg { width: 12px; height: 12px; fill: currentColor; }
.motion-toggle:focus-visible { outline: 1px solid #fff; outline-offset: -4px; }

</style>
