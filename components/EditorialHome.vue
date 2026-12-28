<template>
  <div id="top" ref="landing" class="editorial" :class="{ 'editorial--mobile': isMobile }"
    @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd" @touchcancel="touchStart = null">
    <a class="skip-link" href="#main">{{ copy.ui.skip }}</a>

    <SlideCartouche :label="copy.ui.sections" :previous-label="copy.ui.previousSection" :next-label="copy.ui.nextSection"
      :previous-disabled="active === 0" :next-disabled="active === sections.length - 1" @step="select(active + $event)">
      <footer v-if="active === sections.length - 1" id="footer" class="slide-caption-text editorial-footer" :aria-label="copy.footer">
        <strong>{{ sectionLabel }}</strong>
        <span>© {{ year }} — vince.works · <NuxtLink :to="{ path: paths[locale], query: { view: 'legal' } }">{{ copy.ui.legal }}</NuxtLink></span>
      </footer>
      <div v-else class="slide-caption-text">
        <strong>{{ sectionLabel }}</strong>
        <span class="section-position" :title="sectionPosition">{{ sectionPosition }}</span>
      </div>
    </SlideCartouche>

    <Transition name="word-backdrop">
      <div v-if="previewBackground && (!previewVideo || showPreviewVideo)"
        :key="active === 3 ? active : previewBackground"
        class="section-backdrop word-backdrop"
        :class="{
          'hero-backdrop': active === 0,
          'about-backdrop': active === 1,
          'expertise-backdrop': active === 2,
          'is-ready': aboutPreviewReady,
          'backdrop-crossfade': active !== 3 || isMobile,
        }"
        aria-hidden="true">
        <video v-if="previewVideo" :src="previewBackground" :poster="heroVideo ? mobileHeroPoster : undefined"
          autoplay muted loop playsinline @playing="markAboutPreviewReady" @error="onBackdropVideoError"></video>
        <picture v-else-if="active === 0">
          <source :media="portraitQuery" :srcset="mobileHeroPoster">
          <img :src="heroImage" alt="" fetchpriority="high">
        </picture>
        <img v-else :src="previewBackground" alt="" decoding="async" @load="markAboutPreviewReady">
      </div>
    </Transition>
    <BackdropGrid v-if="active !== 0" :panel="activePanel" :guides="active === 2 || active === 3 || active === 5"
      :class="{
        'backdrop-grid--about': active === 1,
        'backdrop-grid--expertise': active === 2,
        'backdrop-grid--approach': isMobile && active === 3,
        'backdrop-grid--collaborations': active === 4,
        'backdrop-grid--hidden': aboutPreviewReady || ((active === 2 || active === 4 || (isMobile && active === 3)) && previewBackground),
      }" />

    <main id="main" tabindex="-1">
      <section id="hero" v-show="active === 0" class="hero home-screen" aria-labelledby="hero-title"
        :data-cursor-label="copy.ui.cursorScroll" data-cursor-mark="↓">
        <div class="shell hero-inner">
          <div class="hero-panel text-panel" data-cursor-ignore>
            <h1 id="hero-title" lang="en" tabindex="-1" data-reveal>{{ headline }}</h1>
            <div class="hero-copy">
              <p data-reveal>{{ copy.hero.role }}</p>
              <p class="hero-description" data-reveal>{{ copy.hero.text }}</p>
              <p v-if="isMobile" class="hero-location">{{ copy.hero.location }}</p>
              <div class="actions" data-reveal>
                <a class="link-button" href="#about" @click.prevent="select(1, true)">
                  {{ copy.about.label }} <span class="link-button-arrow" aria-hidden="true">↗</span>
                </a>
                <NuxtLink class="link-button" :to="localizedPath(locale, '/projects')">
                  {{ copy.hero.work }} <span class="link-button-arrow" aria-hidden="true">↗</span>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" v-show="active === 1" class="shell editorial-section home-screen" aria-labelledby="about-heading">
        <div class="section-content reading-column text-panel">
          <h2 id="about-heading" tabindex="-1" data-reveal>{{ copy.about.title }}</h2>
          <BackdropProse class="prose" :paragraphs="copy.about.paragraphs" :highlights="copy.about.highlights"
            :active="active === 1" :tap-mode="isMobile" :cursor-label="copy.ui.cursorPreview" @preview="aboutBackground = $event" />
        </div>
      </section>

      <section id="expertise" v-show="active === 2" ref="expertiseScreen"
        class="shell editorial-section home-screen expertise-screen" aria-labelledby="expertise-heading">
        <div class="section-content text-panel">
          <h2 id="expertise-heading" tabindex="-1" data-reveal>{{ copy.expertise.title }}</h2>
          <p class="prose" data-reveal>{{ copy.expertise.intro }}</p>
          <div class="expertise-list" data-reveal>
            <details v-for="(id, index) in expertiseIds" :id="id" :key="id" name="home-expertise" class="expertise-row"
              @pointerenter="previewExpertise(id, $event)" @pointerleave="hoveredExpertise = null" @toggle="syncOpenExpertise">
              <summary>
                <span class="row-index" aria-hidden="true">{{ number(index) }}</span>
                <h3>{{ copy.expertise.categories[id].title }}</h3>
                <span class="expand-mark" aria-hidden="true"></span>
              </summary>
              <div class="expertise-content">
                <p>{{ copy.expertise.categories[id].description }}</p>
                <ul>
                  <li v-for="service in copy.expertise.categories[id].services" :key="service">{{ service }}</li>
                </ul>
                <p v-if="copy.expertise.categories[id].note">{{ copy.expertise.categories[id].note }}</p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section id="approach" v-show="active === 3" class="shell editorial-section home-screen" aria-labelledby="approach-heading">
        <div class="section-content reading-column text-panel">
          <h2 id="approach-heading" tabindex="-1" data-reveal>{{ copy.approach.title }}</h2>
          <BackdropProse class="prose" :paragraphs="copy.approach.paragraphs" :highlights="copy.approach.highlights"
            :active="active === 3" :tap-mode="isMobile" :cursor-label="copy.ui.cursorPreview" @preview="approachBackground = $event" />
        </div>
      </section>

      <section id="collaborations" v-show="active === 4" class="shell editorial-section home-screen" aria-labelledby="collaborations-heading">
        <div class="section-content text-panel">
          <h2 id="collaborations-heading" tabindex="-1" data-reveal>{{ copy.collaborations.title }}</h2>
          <p class="prose" data-reveal>{{ copy.collaborations.intro }}</p>
          <ol class="collaborations">
            <li v-for="(model, index) in copy.collaborations.models" :key="index" data-reveal
              @pointerenter="previewCollaboration(index, $event)"
              @pointerleave="previewCollaboration(null, $event)">
              <span class="row-index" aria-hidden="true">{{ number(index) }}</span>
              <div>
                <h3><button type="button" class="collaboration-preview" :aria-pressed="pinnedCollaboration === index"
                  @focus="focusCollaboration(index, $event)" @blur="focusedCollaboration = null"
                  @click="pinnedCollaboration = pinnedCollaboration === index ? null : index">{{ model.title }}</button></h3>
                <p>{{ model.text }}</p>
              </div>
            </li>
          </ol>
          <CollaborationMarquee :labels="copy.collaborations.marquee" data-reveal />
        </div>
      </section>

      <section id="contact" v-show="active === 5" class="shell editorial-section home-screen" aria-labelledby="contact-heading">
        <div class="section-content text-panel">
          <h2 id="contact-heading" lang="en" tabindex="-1" data-reveal>{{ copy.contact.title }}</h2>
          <div class="prose">
            <p data-reveal>{{ copy.contact.intro }}</p>
            <p data-reveal>{{ copy.contact.availability }}</p>
          </div>
          <div class="actions" data-reveal>
            <EmailCopy :locale="locale" />
          </div>
        </div>
      </section>
    </main>

  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { gsap } from 'gsap/dist/gsap.js';
import { email, expertiseBackgrounds, expertiseIds, headline, home, mobileHomeBackgrounds, siteUrl } from '~/content/home.mjs';

const props = defineProps({ locale: { type: String, required: true } });
const languages = ['fr', 'en'];
const paths = { fr: '/', en: '/en' };
const copy = computed(() => home[props.locale]);
const canonical = computed(() => siteUrl + paths[props.locale]);
const year = useState('copyright-year', () => new Date().getUTCFullYear());
const number = index => String(index + 1).padStart(2, '0');

useHead(() => ({
  htmlAttrs: { lang: props.locale },
  title: copy.value.meta.title,
  link: [
    { rel: 'canonical', href: canonical.value },
    ...languages.map(lang => ({ key: 'alternate-' + lang, rel: 'alternate', hreflang: lang, href: siteUrl + paths[lang] })),
    { key: 'alternate-default', rel: 'alternate', hreflang: 'x-default', href: siteUrl + paths.fr },
  ],
  meta: [
    { name: 'description', content: copy.value.meta.description },
    { property: 'og:title', content: copy.value.meta.title },
    { property: 'og:description', content: copy.value.meta.description },
    { property: 'og:url', content: canonical.value },
    { property: 'og:locale', content: props.locale === 'fr' ? 'fr_FR' : 'en_GB' },
    { property: 'og:locale:alternate', content: props.locale === 'fr' ? 'en_GB' : 'fr_FR' },
    { name: 'twitter:title', content: copy.value.meta.title },
    { name: 'twitter:description', content: copy.value.meta.description },
    { name: 'twitter:url', content: canonical.value },
  ],
  script: [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': siteUrl + '/#vince',
      name: 'Vincent G.',
      url: siteUrl + '/',
      jobTitle: copy.value.hero.role.replace(/\.$/, ''),
      email,
      address: { '@type': 'PostalAddress', addressCountry: 'FR' },
    }),
  }],
}));

const landing = ref(null);
const expertiseScreen = ref(null);
const route = useRoute();
const router = useRouter();
const sections = ['hero', 'about', 'expertise', 'approach', 'collaborations', 'contact'];
const active = ref(0);
const isMobile = ref(false);
const sectionLabel = computed(() => active.value === 0 ? copy.value.ui.home : copy.value[sections[active.value]].label);
const sectionPosition = computed(() => {
  const position = `${number(active.value)} / ${number(sections.length - 1)}`;
  return active.value === 0 && !isMobile.value ? `${position} · ${copy.value.hero.location}` : position;
});
const activePanel = computed(() => currentScreen()?.querySelector('.text-panel') ?? null);
const aboutBackground = ref(null);
const approachBackground = ref(null);
const hoveredExpertise = ref(null);
const openExpertise = ref(null);
const hoveredCollaboration = ref(null);
const focusedCollaboration = ref(null);
const pinnedCollaboration = ref(null);
const collaborationBackgrounds = ['projets-sur-mesure', 'accompagnement-creatif', 'synergies-creatives'];
const previewHighlight = computed(() => {
  if (sections[active.value] === 'about') return aboutBackground.value;
  if (sections[active.value] === 'approach') return approachBackground.value;
  return null;
});
const allowVideo = ref(false);
const heroVideoFailed = ref(false);
const heroImage = '/book/home/intro/alienware.webp';
const portrait = ref(false);
const mobileHeroPoster = '/book/home/intro/showreel-mobile.webp';
const mobileHeroVideo = '/book/home/intro/showreel-mobile.mp4';
const heroVideo = computed(() => active.value === 0 && portrait.value && allowVideo.value && !heroVideoFailed.value);
const previewSource = computed(() => {
  const section = sections[active.value];
  if (section === 'hero') {
    if (heroVideo.value) return mobileHeroVideo;
    return heroImage;
  }
  if (previewHighlight.value) return previewHighlight.value.video ?? previewHighlight.value.image;
  const expertise = isMobile.value ? openExpertise.value : hoveredExpertise.value;
  if (section === 'expertise' && expertise) {
    return expertiseBackgrounds[expertise];
  }
  const collaboration = hoveredCollaboration.value ?? pinnedCollaboration.value ?? focusedCollaboration.value;
  if (section === 'collaborations' && collaboration !== null) {
    return `/book/home/collaborations/${collaborationBackgrounds[collaboration]}.webp`;
  }
  return null;
});
const previewBackground = computed(() => {
  const source = previewSource.value;
  return portrait.value && mobileHomeBackgrounds.has(source)
    ? source.replace(/\.(webp|mp4)$/, '-mobile.$1')
    : source;
});
const previewVideo = computed(() => heroVideo.value || Boolean(previewHighlight.value?.video));
const showPreviewVideo = computed(() => previewVideo.value && allowVideo.value);
const readyAboutSource = ref(null);
const aboutPreviewReady = computed(() => active.value === 1 && readyAboutSource.value !== null &&
  readyAboutSource.value === previewBackground.value && (!previewVideo.value || showPreviewVideo.value));
watch([previewBackground, showPreviewVideo], () => { readyAboutSource.value = null; });

function markAboutPreviewReady(event) {
  const source = event.currentTarget.getAttribute('src');
  if (active.value === 1 && source === previewBackground.value) readyAboutSource.value = source;
}

function onBackdropVideoError(event) {
  if (event.currentTarget.getAttribute('src') === mobileHeroVideo) heroVideoFailed.value = true;
}
let wheelTimer;
let wheelMode;
let wheelDistance = 0;
let touchStart = null;
let gestureUnlockAt = 0;
let entranceMotion;
let mobileViewport;
let portraitViewport;

function previewCollaboration(index, event) {
  if (!isMobile.value && event.pointerType !== 'touch') hoveredCollaboration.value = index;
}

function focusCollaboration(index, event) {
  if (!isMobile.value && event.currentTarget.matches(':focus-visible')) focusedCollaboration.value = index;
}

function previewExpertise(id, event) {
  if (!isMobile.value && event.pointerType !== 'touch') hoveredExpertise.value = id;
}

function syncOpenExpertise() {
  openExpertise.value = expertiseScreen.value?.querySelector('details[open]')?.id ?? null;
}

function clearCollaborationOutside(event) {
  if (pinnedCollaboration.value !== null && !event.target.closest?.('.collaboration-preview')) {
    pinnedCollaboration.value = null;
  }
}

function currentScreen() {
  return landing.value?.querySelectorAll('.home-screen')[active.value];
}

function syncHash() {
  const hash = route.hash.slice(1);
  const isExpertise = expertiseIds.includes(hash);
  const index = !hash || hash === 'top' ? 0 : hash === 'footer' ? sections.length - 1
    : isExpertise ? 2 : sections.indexOf(hash);
  if (index < 0) return;
  active.value = index;
  if (isExpertise) {
    nextTick(() => document.getElementById(hash)?.scrollIntoView({ block: 'nearest' }));
  }
}

function syncViewport() {
  isMobile.value = mobileViewport.matches;
  portrait.value = portraitViewport.matches;
  hoveredExpertise.value = null;
  hoveredCollaboration.value = null;
  focusedCollaboration.value = null;
}

async function select(index, focus = false) {
  if (index < 0 || index >= sections.length || index === active.value) return;
  active.value = index;
  void router.replace({ path: route.path, query: route.query, hash: index ? '#' + sections[index] : '' });
  await nextTick();
  const screen = currentScreen();
  if (screen) screen.scrollTop = 0;
  if (focus) screen?.querySelector('h1, h2')?.focus({ preventScroll: true });
}

function step(direction, focus = false) {
  const now = performance.now();
  if (now < gestureUnlockAt) return;
  gestureUnlockAt = now + 650;
  select(active.value + direction, focus);
}

function scrollable(direction) {
  const screen = currentScreen();
  if (!screen) return;
  const canScroll = direction > 0
    ? screen.scrollTop + screen.clientHeight < screen.scrollHeight - 2
    : screen.scrollTop > 2;
  if (canScroll) return screen;
}

function onWheel(event) {
  if (event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  clearTimeout(wheelTimer);
  wheelTimer = setTimeout(() => {
    wheelMode = undefined;
    wheelDistance = 0;
  }, 180);
  const direction = Math.sign(event.deltaY);
  const textScroll = scrollable(direction);
  if (!wheelMode && textScroll) wheelMode = 'read';
  if (wheelMode === 'read' && textScroll?.contains(event.target)) return;
  event.preventDefault();
  if (wheelMode) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
  wheelDistance = Math.sign(wheelDistance) === direction ? wheelDistance + event.deltaY * unit : event.deltaY * unit;
  if (Math.abs(wheelDistance) < 22) return;
  wheelMode = 'step';
  step(direction);
}

function onTouchStart(event) {
  if (event.touches.length !== 1 || event.target.closest?.('.slide-cartouche')) {
    touchStart = null;
    return;
  }
  const { clientX, clientY } = event.touches[0];
  touchStart = {
    clientX, clientY,
    canScrollDown: Boolean(scrollable(1)),
    canScrollUp: Boolean(scrollable(-1)),
  };
}

function onTouchEnd(event) {
  if (!touchStart) return;
  const { clientX, clientY } = event.changedTouches[0];
  const y = touchStart.clientY - clientY;
  const x = touchStart.clientX - clientX;
  const reading = y > 0 ? touchStart.canScrollDown : touchStart.canScrollUp;
  touchStart = null;
  if (!reading && Math.abs(y) >= 40 && Math.abs(y) > Math.abs(x)) step(Math.sign(y));
}

function onKeyDown(event) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
      event.target.closest?.('a, button, summary, input, select, textarea, [contenteditable]')) return;
  const forward = ['ArrowDown', 'PageDown', 'ArrowRight', ' '];
  const backward = ['ArrowUp', 'PageUp', 'ArrowLeft'];
  if (!forward.includes(event.key) && !backward.includes(event.key)) return;
  const direction = backward.includes(event.key) || (event.key === ' ' && event.shiftKey) ? -1 : 1;
  const textScroll = !['ArrowLeft', 'ArrowRight'].includes(event.key) && scrollable(direction);
  event.preventDefault();
  if (textScroll) {
    textScroll.scrollTop += direction * (event.key.startsWith('Arrow') ? 48 : textScroll.clientHeight * 0.75);
  } else if (!event.repeat) {
    step(direction, true);
  }
}

onMounted(async () => {
  mobileViewport = window.matchMedia('(max-width: 44rem), (max-width: 950px) and (max-height: 610px), (hover: none) and (pointer: coarse)');
  portraitViewport = window.matchMedia(portraitQuery);
  portraitViewport.addEventListener('change', syncViewport);
  mobileViewport.addEventListener('change', syncViewport);
  syncViewport();
  syncHash();
  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKeyDown);
  document.addEventListener('pointerdown', clearCollaborationOutside);

  await nextTick();
  if (!landing.value) return;
  entranceMotion = gsap.matchMedia();
  entranceMotion.add('(prefers-reduced-motion: no-preference)', () => {
    allowVideo.value = true;
    return () => { allowVideo.value = false; };
  });
  entranceMotion.add('(prefers-reduced-motion: no-preference)', () =>
    watch([active, isMobile], (_state, _previous, onCleanup) => {
      if (isMobile.value) return;
      const [title, ...content] = currentScreen()?.querySelectorAll('[data-reveal]') ?? [];
      if (!title) return;

      const entrance = gsap.timeline({
        defaults: { ease: 'sine.out', clearProps: 'opacity,transform' },
      });
      entrance
        .fromTo(title, { opacity: 0.42, y: 18 }, { opacity: 1, y: 0, duration: 0.72 })
        .fromTo(content, { opacity: 0, y: 14 }, {
          opacity: 1, y: 0, duration: 0.68, stagger: 0.12, immediateRender: true,
        }, 0.24);
      onCleanup(() => entrance.revert());
    }, { immediate: true, flush: 'post' }),
  );
});

watch(() => route.hash, () => syncHash());
watch(active, (_index, previous) => {
  if (sections[previous] === 'collaborations') {
    hoveredCollaboration.value = null;
    focusedCollaboration.value = null;
    pinnedCollaboration.value = null;
  }
  if (sections[previous] !== 'expertise') return;
  hoveredExpertise.value = null;
  const row = expertiseScreen.value?.querySelector('details[open]');
  if (row && !isMobile.value) row.open = false;
});

onBeforeUnmount(() => {
  entranceMotion?.revert();
  portraitViewport?.removeEventListener('change', syncViewport);
  mobileViewport?.removeEventListener('change', syncViewport);
  clearTimeout(wheelTimer);
  window.removeEventListener('wheel', onWheel);
  window.removeEventListener('keydown', onKeyDown);
  document.removeEventListener('pointerdown', clearCollaborationOutside);
});
</script>

<style scoped src="~/assets/editorial-home.css"></style>
