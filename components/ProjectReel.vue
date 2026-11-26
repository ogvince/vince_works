<template>
  <main class="project-reel" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd" @touchcancel="touchStart = null">
    <h1 class="reel-sr-only">{{ copy.heading }}</h1>

    <div ref="stage" class="reel-stage" aria-hidden="true">
      <video v-for="index in mediaIndexes" :key="index" :data-project-video="index"
        :class="{ 'is-current': index === displayed && failed !== active }"
        muted loop playsinline preload="auto"
        @loadeddata="showFrame(index, $event)" @canplay="showFrame(index, $event)"
        @error="onVideoError(index)">
        <source v-if="projects[index].mobile !== projects[index].desktop" :src="projects[index].mobile"
          media="(max-width: 700px)" type="video/mp4">
        <source :src="projects[index].desktop" type="video/mp4" @error="onVideoError(index)">
      </video>
      <canvas ref="canvas" class="reel-canvas" />
    </div>

    <div class="caption-fixed" aria-live="polite" aria-atomic="true">
      <Transition name="caption" mode="out-in">
        <div :key="caption.id" class="caption-text">
          <strong>{{ caption.title }}</strong>
          <span>{{ caption.description[locale] }}</span>
        </div>
      </Transition>
    </div>
    <p v-if="failed === active" class="reel-sr-only" role="status">{{ copy.unavailable }}</p>

    <nav class="reel-controls" :aria-label="copy.navigation">
      <button type="button" @click="step(-1)">{{ copy.previous }}</button>
      <button type="button" @click="step(1)">{{ copy.next }}</button>
      <button type="button" @click="togglePlayback">{{ playback ? copy.pause : copy.play }}</button>
      <details ref="indexMenu" class="reel-index">
        <summary>{{ copy.index }}</summary>
        <ol>
          <li v-for="(project, index) in projects" :key="project.id">
            <a :href="link(index)" :aria-current="active === index ? 'location' : undefined" @click.prevent="selectFromIndex(index)">
              <span>{{ number(index) }}</span> {{ project.title }}
            </a>
          </li>
        </ol>
      </details>
    </nav>
  </main>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { projectCopy, projects } from '~/content/projects.mjs';

const props = defineProps({ locale: { type: String, required: true } });
const route = useRoute();
const router = useRouter();
const copy = computed(() => projectCopy[props.locale]);
const number = index => String(index + 1).padStart(2, '0');
const link = index => '#' + projects[index].id;
const stage = ref(null);
const canvas = ref(null);
const indexMenu = ref(null);
const active = ref(0);
const displayed = ref(null);
const outgoing = ref(null);
const failed = ref(null);
const caption = computed(() => projects[failed.value === active.value ? active.value : displayed.value ?? active.value]);
const playback = ref(false);
const mediaIndexes = computed(() => [...new Set([outgoing.value, displayed.value, active.value])].filter(index => index !== null));
let motion, engine, engineModule;
let disposed = false;
let transitionId = 0;
let transitioning = false;
let lastHandled = null;
let direction = 1;
let wheelTimer;
let wheelLatched = false;
let wheelDistance = 0;
let touchStart = null;

function selectSlide(index, travel = Math.sign(index - active.value)) {
  if (index === active.value) return;
  direction = travel;
  active.value = index;
  void router.replace({ path: route.path, query: route.query, hash: link(index) });
}

function step(travel) {
  if (transitioning) return;
  selectSlide((active.value + travel + projects.length) % projects.length, travel);
}

function onWheel(event) {
  if (event.ctrlKey || event.target.closest?.('.reel-index ol')) return;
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
  touchStart = event.touches.length === 1 && !event.target.closest?.('.reel-controls')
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
  direction = Math.sign(index - active.value);
  active.value = index;
}

watch(() => route.hash, syncHash);

function videoAt(index) {
  return stage.value?.querySelector(`[data-project-video="${index}"]`);
}

function syncPlayback() {
  const video = videoAt(displayed.value);
  if (!video) return;
  if (!playback.value || document.hidden || transitioning) {
    video.pause();
    return;
  }
  video.play().catch(error => {
    if (error.name !== 'AbortError' && video === videoAt(displayed.value)) playback.value = false;
  });
}

function togglePlayback() {
  playback.value = !playback.value;
  syncPlayback();
}

function finishTransition(id) {
  if (id !== transitionId || disposed) return;
  transitioning = false;
  outgoing.value = null;
  syncPlayback();
}

async function showFrame(index, event) {
  const video = event.currentTarget;
  if (!motion || index !== active.value || video.readyState < 2 || lastHandled === video) return;
  lastHandled = video;
  const previous = displayed.value;
  const from = videoAt(previous);
  const id = ++transitionId;
  engine?.stop();
  from?.pause();
  outgoing.value = previous;
  displayed.value = index;
  failed.value = null;
  transitioning = !!from && from !== video && from.readyState >= 2 && !motion.matches && !document.hidden;
  if (!transitioning) return finishTransition(id);

  try {
    engineModule ??= import('~/utils/projectDistortion.js');
    const { createProjectDistortion } = await engineModule;
    if (disposed || id !== transitionId || motion.matches || document.hidden) return finishTransition(id);
    engine ??= createProjectDistortion(canvas.value);
    engine.play(from, video, direction, () => finishTransition(id));
  } catch {
    finishTransition(id);
  }
}

function onVideoError(index) {
  if (index !== active.value) return;
  failed.value = index;
  videoAt(displayed.value)?.pause();
}

function selectFromIndex(index) {
  if (indexMenu.value) indexMenu.value.open = false;
  selectSlide(index);
}

watch(active, async (index) => {
  const id = ++transitionId;
  engine?.stop();
  outgoing.value = null;
  transitioning = false;
  failed.value = null;
  lastHandled = null;
  videoAt(displayed.value)?.pause();
  await nextTick();
  const video = videoAt(index);
  if (id === transitionId && video?.readyState >= 2) showFrame(index, { currentTarget: video });
  else if (id === transitionId && video?.error) onVideoError(index);
});

function syncMotion() {
  playback.value = !motion.matches;
  if (motion.matches) engine?.stop();
  syncPlayback();
}

function syncVisibility() {
  if (document.hidden) engine?.stop();
  syncPlayback();
}

onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  syncMotion();
  motion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncVisibility);
  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKeyDown);
  syncHash();
  const video = videoAt(active.value);
  if (video?.readyState >= 2) showFrame(active.value, { currentTarget: video });
  else if (video?.error) onVideoError(active.value);
});

onBeforeUnmount(() => {
  disposed = true;
  clearTimeout(wheelTimer);
  engine?.destroy();
  motion?.removeEventListener('change', syncMotion);
  document.removeEventListener('visibilitychange', syncVisibility);
  window.removeEventListener('wheel', onWheel);
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<style scoped src="~/assets/project-reel.css"></style>
