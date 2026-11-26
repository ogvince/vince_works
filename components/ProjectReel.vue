<template>
  <main class="project-reel" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd" @touchcancel="touchStart = null">
    <h1 class="reel-sr-only">{{ copy.heading }}</h1>

    <TransitionGroup ref="stage" tag="div" name="slide" class="reel-stage" aria-hidden="true">
      <video v-for="index in mediaIndexes" :key="index" :data-project-video="index"
        :class="{ 'is-current': index === displayed && failed !== active }"
        muted playsinline preload="auto"
        @loadeddata="showFrame(index)" @canplay="showFrame(index)"
        @error="onVideoError(index)">
        <source v-if="projects[index].mobile !== projects[index].desktop" :src="projects[index].mobile"
          media="(max-width: 700px)" type="video/mp4">
        <source :src="projects[index].desktop" type="video/mp4" @error="onVideoError(index)">
      </video>
    </TransitionGroup>

    <div class="site-cartouche caption-fixed" aria-live="polite" aria-atomic="true">
      <Transition name="caption" mode="out-in">
        <div :key="caption.id" class="caption-text">
          <strong>{{ caption.title }}</strong>
          <span>{{ caption.description[locale] }}</span>
        </div>
      </Transition>
    </div>
    <p v-if="failed === active" class="reel-sr-only" role="status">{{ copy.unavailable }}</p>

    <SectionDots :label="copy.navigation" :items="projectDots" :active="active" @select="selectSlide" />
  </main>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { projectCopy, projects } from '~/content/projects.mjs';

const props = defineProps({ locale: { type: String, required: true } });
const route = useRoute();
const router = useRouter();
const copy = computed(() => projectCopy[props.locale]);
const projectDots = computed(() => projects.map((project, index) => ({
  id: project.id,
  label: `${String(index + 1).padStart(2, '0')} ${project.title}`,
})));
const link = index => '#' + projects[index].id;
const stage = ref(null);
const active = ref(0);
const displayed = ref(null);
const failed = ref(null);
const caption = computed(() => projects[failed.value === active.value ? active.value : displayed.value ?? active.value]);
const mediaIndexes = computed(() => displayed.value === null || displayed.value === active.value
  ? [active.value]
  : [displayed.value, active.value]);
let nextGestureAt = 0;
let wheelTimer;
let wheelLatched = false;
let wheelDistance = 0;
let touchStart = null;
let motionPreference;

function selectSlide(index) {
  if (index === active.value) return;
  active.value = index;
  void router.replace({ path: route.path, query: route.query, hash: link(index) });
}

function step(travel) {
  const now = performance.now();
  if (now < nextGestureAt) return;
  nextGestureAt = now + 450;
  selectSlide((active.value + travel + projects.length) % projects.length);
}

function onWheel(event) {
  if (event.ctrlKey) return;
  event.preventDefault();
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY) return;

  clearTimeout(wheelTimer);
  wheelTimer = setTimeout(() => {
    wheelLatched = false;
    wheelDistance = 0;
  }, 180);
  if (wheelLatched) return;

  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
  const distance = event.deltaY * unit;
  wheelDistance = Math.sign(distance) === Math.sign(wheelDistance) ? wheelDistance + distance : distance;
  if (Math.abs(wheelDistance) < 22) return;
  wheelLatched = true;
  step(Math.sign(wheelDistance));
}

function onTouchStart(event) {
  const touch = event.touches[0];
  touchStart = event.touches.length === 1 && !event.target.closest?.('.section-dots')
    ? { x: touch.clientX, y: touch.clientY }
    : null;
}

function onTouchEnd(event) {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const x = touchStart.x - touch.clientX;
  const y = touchStart.y - touch.clientY;
  touchStart = null;
  if (Math.abs(y) >= 40 && Math.abs(y) > Math.abs(x)) step(Math.sign(y));
}

function onKeyDown(event) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
    event.target.closest?.('a, button, summary, input, textarea, select, [contenteditable]')) return;
  const forward = ['ArrowDown', 'ArrowRight', 'PageDown', ' '];
  const backward = ['ArrowUp', 'ArrowLeft', 'PageUp'];
  if (!forward.includes(event.key) && !backward.includes(event.key)) return;
  event.preventDefault();
  if (!event.repeat) step(backward.includes(event.key) || (event.key === ' ' && event.shiftKey) ? -1 : 1);
}

function syncHash() {
  const index = projects.findIndex(project => '#' + project.id === route.hash);
  if (index < 0 || index === active.value) return;
  active.value = index;
}

watch(() => route.hash, syncHash);

function videoAt(index) {
  return stage.value?.$el.querySelector(`[data-project-video="${index}"]`);
}

function syncPlayback() {
  const video = videoAt(displayed.value);
  if (!video || displayed.value !== active.value) return;
  if (!motionPreference || motionPreference.matches || document.hidden) video.pause();
  else if (video.paused && !video.ended) void video.play().catch(() => {});
}

function showFrame(index) {
  if (index !== active.value) return;
  displayed.value = index;
  failed.value = null;
  syncPlayback();
}

function onVideoError(index) {
  if (index !== active.value) return;
  failed.value = index;
  videoAt(displayed.value)?.pause();
}

watch(active, async (index) => {
  failed.value = null;
  videoAt(displayed.value)?.pause();
  await nextTick();
  if (index !== active.value) return;
  const video = videoAt(index);
  if (video?.readyState >= 2 && video.currentTime !== 0) video.currentTime = 0;
  checkFrame(index);
}, { flush: 'sync' });

function checkFrame(index) {
  const video = videoAt(index);
  if (video?.readyState >= 2) showFrame(index);
  else if (video?.error) onVideoError(index);
}

onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  motionPreference.addEventListener('change', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKeyDown);
  syncHash();
  checkFrame(active.value);
});

onBeforeUnmount(() => {
  clearTimeout(wheelTimer);
  videoAt(active.value)?.pause();
  motionPreference?.removeEventListener('change', syncPlayback);
  document.removeEventListener('visibilitychange', syncPlayback);
  window.removeEventListener('wheel', onWheel);
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<style scoped src="~/assets/project-reel.css"></style>
