<template>
  <main class="project-reel" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd" @touchcancel="touchStart = null">
    <h1 class="reel-sr-only">{{ project?.title ?? copy.heading }}</h1>

    <TransitionGroup ref="stage" tag="div" name="slide" class="reel-stage" aria-hidden="true">
      <div v-for="index in mediaIndexes" :key="index" class="reel-media" :data-reel-media="index"
        :class="{ 'is-current': index === displayed || (displayed === null && slides[index].poster) }">
        <video v-if="slides[index].type === 'video'" :poster="slides[index].poster"
          muted playsinline preload="auto" @loadeddata="showFrame(index)" @canplay="showFrame(index)"
          @error="onMediaError(index)">
          <source v-if="slides[index].mobile !== slides[index].desktop" :src="slides[index].mobile"
            media="(max-width: 700px)" type="video/mp4">
          <source :src="slides[index].desktop" type="video/mp4" @error="onMediaError(index)">
        </video>
        <img v-else :src="slides[index].src" alt="" decoding="async"
          @load="showFrame(index)" @error="onMediaError(index)">
      </div>
    </TransitionGroup>

    <NuxtLink v-if="!project" class="reel-stage-link" :to="projectDetailPath" no-prefetch
      tabindex="-1" aria-hidden="true" @click.capture="guardStageClick" />

    <NuxtLink v-if="project" class="reel-back" :to="{ path: projectsPath, hash: '#' + project.id }"
      :aria-label="copy.back" :title="copy.back">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.5" aria-hidden="true">
        <path d="M20 12H4m7-7-7 7 7 7" />
      </svg>
    </NuxtLink>

    <SlideCartouche :label="project ? copy.mediaNavigation : copy.navigation" :previous-label="previousLabel"
      :next-label="nextLabel" :previous-disabled="!!project && active === 0"
      :next-disabled="!!project && active === slides.length - 1" @step="moveSlide">
      <button v-if="project" ref="infoToggle" type="button" class="slide-caption-text reel-info-toggle"
        aria-controls="reel-project-info" :aria-expanded="infoOpen" @click="infoOpen = !infoOpen">
        <strong>{{ project.title }}</strong>
        <span class="reel-position">{{ number(active + 1) }} / {{ number(slides.length) }} · {{ mediaLabel(slides[active]) }} · <span class="reel-info-label">{{ copy.info }}</span></span>
      </button>
      <Transition v-else name="caption" mode="out-in">
        <NuxtLink :key="caption.id" class="reel-project-link" :to="projectDetailPath"
          :aria-label="copy.open + ' — ' + caption.title"
          :aria-describedby="'project-description-' + caption.id" :title="caption.description[locale]">
          <div class="slide-caption-text">
            <strong>{{ caption.title }}</strong>
            <span :id="'project-description-' + caption.id" class="reel-description">{{ caption.description[locale] }}</span>
          </div>
        </NuxtLink>
      </Transition>
    </SlideCartouche>
    <Transition v-if="project" name="caption">
      <section v-show="infoOpen" id="reel-project-info" class="reel-info-panel" tabindex="0"
        :inert="!infoOpen" :aria-label="copy.info">
        <p>{{ project.info?.[locale] ?? projectInfoPlaceholder }}</p>
      </section>
    </Transition>
    <p v-if="failed === active" class="reel-status" role="status">{{ copy.unavailable }}</p>
  </main>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { projectCopy, projectInfoPlaceholder, projects } from '~/content/projects.mjs';

const props = defineProps({
  locale: { type: String, required: true },
  project: { type: Object, default: null },
});
const route = useRoute();
const router = useRouter();
const copy = computed(() => projectCopy[props.locale]);
const previousLabel = computed(() => props.project ? copy.value.previous : copy.value.previousProject);
const nextLabel = computed(() => props.project ? copy.value.next : copy.value.nextProject);
const projectsPath = computed(() => props.locale === 'fr' ? '/fr/projects' : '/projects');
const slides = computed(() => props.project?.media ?? projects);
const number = index => String(index).padStart(2, '0');
const mediaLabel = slide => slide.type === 'video' ? copy.value.film : copy.value.image;
const link = index => props.project && index === 0 ? '' : '#' + slides.value[index].id;
const stage = ref(null);
const infoToggle = ref(null);
const infoOpen = ref(false);
const active = ref(0);
const displayed = ref(null);
const failed = ref(null);
const caption = computed(() => projects[displayed.value ?? active.value]);
const projectDetailPath = computed(() => projectsPath.value + '/' + caption.value.id);
const mediaIndexes = computed(() => displayed.value === null || displayed.value === active.value
  ? [active.value]
  : [displayed.value, active.value]);
let nextGestureAt = 0;
let wheelTimer;
let wheelLatched = false;
let wheelDistance = 0;
let touchStart = null;
let stageSwipeAt = -Infinity;
let motionPreference;

function selectSlide(index) {
  if (index === active.value || index < 0 || index >= slides.value.length) return;
  active.value = index;
  void router.replace({ path: route.path, query: route.query, hash: link(index) });
}

function moveSlide(travel) {
  const index = active.value + travel;
  selectSlide(props.project ? index : (index + slides.value.length) % slides.value.length);
}

function step(travel) {
  const now = performance.now();
  if (now < nextGestureAt) return;
  nextGestureAt = now + 450;
  moveSlide(travel);
}

function onWheel(event) {
  if (event.ctrlKey) return;
  if (infoOpen.value && event.target.closest?.('.reel-info-panel')) return;
  event.preventDefault();
  if (infoOpen.value) return;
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
  stageSwipeAt = -Infinity;
  touchStart = !infoOpen.value && event.touches.length === 1 && !event.target.closest?.('a:not(.reel-stage-link), button')
    ? { x: touch.clientX, y: touch.clientY }
    : null;
}

function onTouchEnd(event) {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const x = touchStart.x - touch.clientX;
  const y = touchStart.y - touch.clientY;
  touchStart = null;
  if (Math.abs(y) >= 40 && Math.abs(y) > Math.abs(x)) {
    stageSwipeAt = performance.now();
    step(Math.sign(y));
  }
}

function guardStageClick(event) {
  if (performance.now() - stageSwipeAt < 450) event.preventDefault();
}

function onKeyDown(event) {
  if (infoOpen.value) {
    if (event.key === 'Escape' && !event.defaultPrevented) {
      event.preventDefault();
      infoOpen.value = false;
      infoToggle.value?.focus();
    }
    return;
  }
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
    event.target.closest?.('a, button, summary, input, textarea, select, [contenteditable]')) return;
  const forward = ['ArrowDown', 'ArrowRight', 'PageDown', ' '];
  const backward = ['ArrowUp', 'ArrowLeft', 'PageUp'];
  if (!forward.includes(event.key) && !backward.includes(event.key)) return;
  event.preventDefault();
  if (!event.repeat) step(backward.includes(event.key) || (event.key === ' ' && event.shiftKey) ? -1 : 1);
}

function syncHash() {
  const index = route.hash ? slides.value.findIndex(slide => '#' + slide.id === route.hash) : 0;
  if (index < 0 || index === active.value) return;
  active.value = index;
}

watch(() => route.hash, syncHash);

function mediaAt(index) {
  return stage.value?.$el.querySelector(`[data-reel-media="${index}"]:not(.slide-leave-active) :is(video, img)`);
}

function pauseDisplayed() {
  mediaAt(displayed.value)?.pause?.();
}

function syncPlayback() {
  const video = mediaAt(displayed.value);
  if (video?.tagName !== 'VIDEO' || displayed.value !== active.value) return;
  if (!motionPreference || motionPreference.matches || document.hidden) video.pause();
  else if (video.paused && !video.ended) void video.play().catch(() => {});
}

function showFrame(index) {
  if (index !== active.value) return;
  displayed.value = index;
  failed.value = null;
  syncPlayback();
}

function onMediaError(index) {
  if (index !== active.value) return;
  failed.value = index;
  pauseDisplayed();
}

watch(active, async (index) => {
  failed.value = null;
  pauseDisplayed();
  await nextTick();
  if (index !== active.value) return;
  const video = mediaAt(index);
  if (video?.readyState >= 2 && video.currentTime !== 0) video.currentTime = 0;
  checkFrame(index);
}, { flush: 'sync' });

function checkFrame(index) {
  const media = mediaAt(index);
  if (media?.tagName === 'IMG' && media.complete) {
    if (media.naturalWidth) showFrame(index);
    else onMediaError(index);
  } else if (media?.readyState >= 2) showFrame(index);
  else if (media?.error) onMediaError(index);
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
  pauseDisplayed();
  motionPreference?.removeEventListener('change', syncPlayback);
  document.removeEventListener('visibilitychange', syncPlayback);
  window.removeEventListener('wheel', onWheel);
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<style scoped src="~/assets/project-reel.css"></style>
