<template>
  <main class="project-reel" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd" @touchcancel="touchStart = null">
    <h1 class="reel-sr-only">{{ project?.title ?? copy.heading }}</h1>

    <TransitionGroup ref="stage" tag="div" name="slide" class="reel-stage" aria-hidden="true">
      <div v-for="index in mediaIndexes" :key="index" class="reel-media" :data-reel-media="index"
        :class="{ 'is-current': hashReady && (index === displayed || (displayed === null && slides[index].poster)),
          'reel-media--contain': slides[index].fit === 'contain',
          'reel-media--mobile-matte': slides[index].mobileMatte }"
        :style="{ '--reel-mobile-matte': slides[index].mobileMatte }">
        <video v-if="slides[index].type === 'video'" :key="videoSource(slides[index])" :poster="slides[index].poster"
          muted loop playsinline :preload="hashReady ? 'auto' : 'none'" @loadeddata="showFrame(index)" @canplay="showFrame(index)"
          @error="onMediaError(index)">
          <source v-if="mobileMedia && slides[index].mobile" :src="slides[index].mobile" type="video/mp4">
          <source :src="slides[index].desktop" type="video/mp4" @error="onMediaError(index)">
        </video>
        <picture v-else>
          <source v-if="slides[index].mobile" :media="portraitQuery" :srcset="slides[index].mobile">
          <img :src="slides[index].src" alt="" decoding="async"
            @load="showFrame(index)" @error="onMediaError(index)">
        </picture>
      </div>
    </TransitionGroup>

    <div v-if="!project" class="reel-stage-control" aria-hidden="true"
      :data-cursor-label="locked ? copy.locked : active === 0 ? copy.cursorScroll : copy.open"
      :data-cursor-mark="locked ? 'lock' : active === 0 ? '↓' : '↗'"
      :data-cursor-alternate-label="!locked && active === 0 ? copy.cursorDiscover : undefined" data-cursor-alternate-mark="↗">
      <NuxtLink v-if="!locked" class="reel-stage-link" :to="projectDetailPath" no-prefetch
        tabindex="-1" @click.capture="guardStageClick" />
    </div>
    <button v-else type="button" class="reel-stage-info" tabindex="-1"
      :aria-label="infoAction" aria-controls="reel-project-info" :aria-expanded="infoOpen"
      :data-cursor-label="active === 0 && !infoOpen ? copy.cursorOpenInfo : infoAction" :data-cursor-mark="infoMark"
      :data-cursor-alternate-label="active === 0 && !infoOpen && slides.length > 1 ? copy.cursorScroll : undefined"
      data-cursor-alternate-mark="↓" @click="toggleStageInfo"></button>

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
        <div v-if="caption.locked" :key="caption.id + '-locked'" class="slide-caption-text reel-project-label"
          :data-cursor-label="copy.locked" data-cursor-mark="lock">
          <strong>{{ captionTitle }}</strong>
          <span class="reel-description" :class="{ 'reel-description--wrap': caption.wrapDescription }">
            {{ caption.description[locale] }}<span class="reel-sr-only"> · {{ copy.locked }}</span>
          </span>
        </div>
        <NuxtLink v-else :key="caption.id" class="reel-project-link" :to="projectDetailPath"
          :aria-label="copy.open + ' — ' + captionTitle"
          :aria-describedby="'project-description-' + caption.id" :title="caption.description[locale]">
          <div class="slide-caption-text">
            <strong>{{ captionTitle }}</strong>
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
const projectsPath = computed(() => localizedPath(props.locale, '/projects'));
const slides = computed(() => props.project?.media ?? projects);
const mobileMedia = ref(false);
const videoSource = slide => (mobileMedia.value && slide.mobile) || slide.desktop;
const number = index => String(index).padStart(2, '0');
const mediaLabel = slide => slide.type === 'video' ? copy.value.film : copy.value.image;
const link = index => props.project && index === 0 ? '' : '#' + slides.value[index].id;
const stage = ref(null);
const infoToggle = ref(null);
const infoOpen = ref(false);
const infoAction = computed(() => infoOpen.value ? copy.value.hideInfo : copy.value.info);
const infoMark = computed(() => infoOpen.value ? '−' : '+');
const hashReady = ref(false);
const active = ref(useNuxtApp().isHydrating ? 0 : Math.max(0, indexFromHash(router.currentRoute.value.hash)));
const displayed = ref(null);
const failed = ref(null);
const caption = computed(() => projects[displayed.value ?? active.value]);
const captionTitle = computed(() => props.locale === 'fr' ? caption.value.titleFr ?? caption.value.title : caption.value.title);
const locked = computed(() => caption.value.locked || projects[active.value]?.locked);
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
let mobileViewport;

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
  const stageControl = event.target.closest?.('.reel-stage-link, .reel-stage-info');
  const canTrack = stageControl || (!infoOpen.value && !event.target.closest?.('a, button'));
  touchStart = canTrack && event.touches.length === 1
    ? { x: touch.clientX, y: touch.clientY }
    : null;
}

function onTouchEnd(event) {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const x = touchStart.x - touch.clientX;
  const y = touchStart.y - touch.clientY;
  touchStart = null;
  if (Math.max(Math.abs(x), Math.abs(y)) < 40) return;
  stageSwipeAt = performance.now();
  if (!infoOpen.value && Math.abs(y) > Math.abs(x)) step(Math.sign(y));
}

function guardStageClick(event) {
  if (performance.now() - stageSwipeAt < 450) event.preventDefault();
}

function toggleStageInfo(event) {
  guardStageClick(event);
  if (!event.defaultPrevented) infoOpen.value = !infoOpen.value;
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

function indexFromHash(hash) {
  return hash ? slides.value.findIndex(slide => '#' + slide.id === hash) : 0;
}

function syncHash(hash) {
  const index = indexFromHash(hash);
  if (index < 0 || index === active.value) return;
  active.value = index;
}

watch(router.currentRoute, (location) => {
  if (localizedPath('fr', location.path) === localizedPath('fr', route.path)) syncHash(location.hash);
});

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
  if (!hashReady.value || index !== active.value) return;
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

function syncMobileMedia() {
  mobileMedia.value = mobileViewport.matches;
}

onMounted(() => {
  mobileViewport = window.matchMedia(portraitQuery);
  mobileViewport.addEventListener('change', syncMobileMedia);
  syncMobileMedia();
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  motionPreference.addEventListener('change', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKeyDown);
  // The server cannot see URL fragments. Resolve the requested slide before revealing media.
  syncHash(router.currentRoute.value.hash);
  hashReady.value = true;
  checkFrame(active.value);
});

onBeforeUnmount(() => {
  clearTimeout(wheelTimer);
  pauseDisplayed();
  motionPreference?.removeEventListener('change', syncPlayback);
  mobileViewport?.removeEventListener('change', syncMobileMedia);
  document.removeEventListener('visibilitychange', syncPlayback);
  window.removeEventListener('wheel', onWheel);
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<style scoped src="~/assets/project-reel.css"></style>
