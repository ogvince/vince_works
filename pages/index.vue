<template>
  <main ref="home" class="ascii-home" aria-label="vince.works — creative playground">
    <AsciiBackground :paused="motionPaused" />
    <AboutContent v-if="view === 'about'" />
    <LegalContent v-else-if="view === 'legal'" />
    <div v-else-if="view === 'projects'" class="activity-overlay projects-overlay">
      <div class="project-message">
        <p class="wip-label">WORK IN PROGRESS</p>
        <h1 class="activity-heading project-heading" tabindex="-1">REBUILDING MY PORTFOLIO</h1>
      </div>
    </div>
    <div v-else class="activity-overlay">
      <h1 class="activity-heading" tabindex="-1">
        <span class="sr-only">{{ activities.join(', ') }}</span>
        <span aria-hidden="true">{{ activities[activeActivity] }}</span>
      </h1>
    </div>
    <button class="motion-toggle" type="button" :aria-label="motionPaused ? 'Resume animations' : 'Pause animations'" :title="motionPaused ? 'Resume animations' : 'Pause animations'" :aria-pressed="motionPaused" @click="motionPaused = !motionPaused">
      <svg v-if="motionPaused" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2 13 8 4 14Z" /></svg>
      <svg v-else viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2H6V14H4ZM10 2H12V14H10Z" /></svg>
    </button>
  </main>
</template>

<script setup>
import { computed, nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue';

// Query navigation swaps only the content, keeping the same canvas alive.
definePageMeta({ key: 'wip-home', pageTransition: false });
const route = useRoute();
const view = computed(() => ['projects', 'about', 'legal'].includes(route.query.view) ? route.query.view : 'home');
const home = ref(null);
const motionPaused = ref(false);

watch(view, async () => {
  await nextTick();
  home.value?.querySelector('h1')?.focus({ preventScroll: true });
});

const activities = [
  'GRAPHIC DESIGN',
  'CUSTOM PRINTING',
  'STICKER MAKING',
  'CLOTHING DESIGN',
  'CREATIVE CODING',
  'ART DIRECTION',
  'MOTION DESIGN',
  'SCREEN PRINTING',
  'VISUAL EXPERIMENTS',
  'BRAND IDENTITIES',
  'TYPE DESIGN',
  'PRINTED MATTER',
  'DIGITAL PLAYGROUNDS',
  'CREATIVE DIRECTION',
  'WHATEVER WORKS',
];
const activeActivity = ref(0);
const intervalMs = 700;
let dispose = () => {};

onMounted(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let interval;

  const stop = () => window.clearInterval(interval);
  const syncPlayback = () => {
    stop();
    if (motionPaused.value || motion.matches || document.hidden || view.value !== 'home') return;
    interval = window.setInterval(() => {
      activeActivity.value = (activeActivity.value + 1) % activities.length;
    }, intervalMs);
  };

  motion.addEventListener('change', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
  const stopWatching = watch([view, motionPaused], syncPlayback);
  syncPlayback();
  dispose = () => {
    stop();
    stopWatching();
    motion.removeEventListener('change', syncPlayback);
    document.removeEventListener('visibilitychange', syncPlayback);
  };
});

onBeforeUnmount(() => dispose());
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

.activity-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  padding: 20px;
  pointer-events: none;
}

.projects-overlay {
  background: var(--content-overlay);
}

.activity-heading {
  margin: 0;
  color: #fff;
  font-family: 'Lausanne 500', sans-serif;
  font-weight: 500;
  font-size: clamp(18px, 6vw, 40px);
  line-height: 1;
  letter-spacing: -0.045em;
  text-align: center;
  white-space: nowrap;
  text-shadow: 0 2px 12px rgb(0 0 0 / 60%);
}

.activity-heading:focus { outline: none; }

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

.project-message {
  text-align: center;
  color: #fff;
}

.wip-label {
  margin: 0 0 18px;
  font-family: 'Lausanne 500', sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.12em;
}

.project-heading {
  font-size: clamp(14px, 5vw, 40px);
  white-space: nowrap;
  line-height: 1.05;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
</style>
