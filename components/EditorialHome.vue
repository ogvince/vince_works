<template>
  <div id="top" ref="landing" class="editorial" :class="{ 'is-contact': active === 5 }" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd" @touchcancel="touchStart = null">
    <a class="skip-link" href="#main">{{ copy.ui.skip }}</a>

    <p v-if="active !== 5" class="site-cartouche section-caption">{{ sectionNumber }} <span>{{ sectionLabel }}</span></p>

    <div v-if="sectionBackground" class="section-backdrop" aria-hidden="true">
      <img :src="sectionBackground" alt="" decoding="async">
    </div>
    <Transition name="word-backdrop">
      <div v-if="wordBackground" class="section-backdrop word-backdrop" aria-hidden="true">
        <img :src="wordBackground" alt="" decoding="async">
      </div>
    </Transition>

    <main id="main" tabindex="-1">
      <section id="hero" v-show="active === 0" class="hero home-screen" aria-labelledby="hero-title">
        <div class="hero-ascii" aria-hidden="true"></div>
        <div class="shell hero-inner">
          <h1 id="hero-title" lang="en" tabindex="-1">{{ headline }}</h1>
          <div class="hero-bottom">
            <div class="hero-copy">
              <p class="hero-role">{{ copy.hero.role }}</p>
              <p>{{ copy.hero.text }}</p>
              <div class="actions">
                <a class="button button-primary" href="#about" @click.prevent="select(1, true)">{{ copy.about.label }}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" v-show="active === 1" class="shell editorial-section home-screen" aria-labelledby="about-heading">
        <div class="section-content">
          <h2 id="about-heading" tabindex="-1">{{ copy.about.title }}</h2>
          <BackdropProse class="prose" :paragraphs="copy.about.paragraphs" :highlights="copy.about.highlights"
            :active="active === 1" @preview="aboutBackground = $event" />
        </div>
      </section>

      <section id="expertise" v-show="active === 2" class="shell editorial-section home-screen" aria-labelledby="expertise-heading">
        <div class="section-content">
          <h2 id="expertise-heading" tabindex="-1">{{ copy.expertise.title }}</h2>
          <p class="prose">{{ copy.expertise.intro }}</p>
          <div class="expertise-list">
            <details v-for="(id, index) in expertiseIds" :id="id" :key="id" name="home-expertise" class="expertise-row"
              @toggle="onExpertiseToggle(id, $event)">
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
        <div class="section-content">
          <h2 id="approach-heading" tabindex="-1">{{ copy.approach.title }}</h2>
          <BackdropProse class="prose" :paragraphs="copy.approach.paragraphs" :highlights="copy.approach.highlights"
            :active="active === 3" @preview="approachBackground = $event" />
        </div>
      </section>

      <section id="collaborations" v-show="active === 4" class="shell editorial-section home-screen" aria-labelledby="collaborations-heading">
        <div class="section-content">
          <h2 id="collaborations-heading" tabindex="-1">{{ copy.collaborations.title }}</h2>
          <p class="prose">{{ copy.collaborations.intro }}</p>
          <ol class="collaborations">
            <li v-for="(model, index) in copy.collaborations.models" :key="index"
              tabindex="0"
              @pointerenter="selectedCollaboration = index"
              @pointerdown="selectedCollaboration = index"
              @focus="selectedCollaboration = index">
              <span class="row-index" aria-hidden="true">{{ number(index) }}</span>
              <div>
                <h3>{{ model.title }}</h3>
                <p>{{ model.text }}</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <div v-show="active === 5" class="shell home-screen contact-screen">
        <section id="contact" class="editorial-section contact-section" aria-labelledby="contact-heading">
          <div class="section-content">
            <h2 id="contact-heading" lang="en" tabindex="-1">{{ copy.contact.title }}</h2>
            <div class="prose">
              <p>{{ copy.contact.intro }}</p>
              <p>{{ copy.contact.availability }}</p>
            </div>
            <div class="actions">
              <a class="email-link" :href="mailto">{{ email }}</a>
              <button class="copy-email" type="button"
                :aria-label="copyStatus === 'copied' ? copy.ui.emailCopied : copy.ui.copyEmail"
                :title="copyStatus === 'copied' ? copy.ui.emailCopied : copy.ui.copyEmail" @click="copyEmail">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path v-if="copyStatus === 'copied'" d="m5 12 4 4L19 6" />
                  <template v-else>
                    <rect x="8" y="8" width="12" height="12" rx="1" />
                    <path d="M15 8V4H4v11h4" />
                  </template>
                </svg>
              </button>
            </div>
            <p class="copy-feedback" :class="{ 'is-visible': copyStatus === 'error' }" role="status">
              {{ copyStatus === 'error' ? copy.ui.copyError : copyStatus === 'copied' ? copy.ui.emailCopied : '' }}
            </p>
          </div>
        </section>
        <footer id="footer" class="editorial-footer" :aria-label="copy.footer">
          <p class="footer-signature" lang="en">{{ signature }}</p>
          <div class="footer-meta">
            <span>© {{ year }} — vince.works</span>
            <span>{{ copy.hero.location }}</span>
            <a :href="mailto">{{ email }}</a>
            <NuxtLink :to="{ path: paths[locale], query: { view: 'legal' } }">{{ copy.ui.legal }}</NuxtLink>
          </div>
          <details class="footer-social">
            <summary>{{ copy.ui.social }}</summary>
            <ul>
              <li v-for="profile in collaborationProfiles" :key="profile.url"><a :href="profile.url">{{ profile.name }}</a></li>
            </ul>
          </details>
        </footer>
      </div>
    </main>

    <SectionDots :label="copy.ui.sections" :items="sectionDots" :active="active"
      @preview="previewedSection = $event" @select="selectFromDots" />
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { collaborationProfiles, email, expertiseIds, headline, home, signature, siteUrl } from '~/content/home.mjs';

const props = defineProps({ locale: { type: String, required: true } });
const languages = ['fr', 'en'];
const paths = { en: '/', fr: '/fr' };
const copy = computed(() => home[props.locale]);
const canonical = computed(() => siteUrl + paths[props.locale]);
const mailto = 'mailto:' + email;
const year = useState('copyright-year', () => new Date().getUTCFullYear());
const number = index => String(index + 1).padStart(2, '0');

useHead(() => ({
  htmlAttrs: { lang: props.locale },
  title: copy.value.meta.title,
  link: [
    { rel: 'canonical', href: canonical.value },
    ...languages.map(lang => ({ key: 'alternate-' + lang, rel: 'alternate', hreflang: lang, href: siteUrl + paths[lang] })),
    { key: 'alternate-default', rel: 'alternate', hreflang: 'x-default', href: siteUrl + paths.en },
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
const route = useRoute();
const router = useRouter();
const sections = ['hero', 'about', 'expertise', 'approach', 'collaborations', 'contact'];
const sectionDots = computed(() => sections.map((id, index) => ({
  id, label: index === 0 ? copy.value.ui.home : copy.value[id].label,
})));
const active = ref(0);
const aboutBackground = ref(null);
const approachBackground = ref(null);
const wordBackground = computed(() => sections[active.value] === 'about'
  ? aboutBackground.value
  : sections[active.value] === 'approach' ? approachBackground.value : null);
const previewedSection = ref(null);
const copyStatus = ref('');
const selectedExpertise = ref(expertiseIds[0]);
const selectedCollaboration = ref(0);
const collaborationBackgrounds = ['graphic-design', 'content', 'motion'];
const sectionBackground = computed(() => {
  const id = {
    expertise: selectedExpertise.value,
    collaborations: collaborationBackgrounds[selectedCollaboration.value],
  }[sections[active.value]];
  return id ? `/images/expertise/${id}.jpg` : null;
});
const captionSection = computed(() => previewedSection.value ?? active.value);
const sectionNumber = computed(() => String(captionSection.value).padStart(2, '0'));
const sectionLabel = computed(() => previewedSection.value === null && active.value === 0
  ? copy.value.hero.location
  : sectionDots.value[captionSection.value].label);
let wheelTimer;
let wheelMode;
let wheelDistance = 0;
let touchStart = null;
let gestureUnlockAt = 0;
let copyTimer;

async function onExpertiseToggle(id, event) {
  const row = event.currentTarget;
  if (!row.open) return;
  selectedExpertise.value = id;
  if (sections[active.value] !== 'expertise' || !window.matchMedia('(max-width: 700px)').matches) return;

  await nextTick();
  if (!row.open || sections[active.value] !== 'expertise') return;
  const screen = currentScreen();
  const viewport = screen.getBoundingClientRect();
  const title = row.querySelector('summary').getBoundingClientRect();
  const intro = row.querySelector('.expertise-content > p').getBoundingClientRect();
  const previewBottom = intro.top + Math.min(intro.height, 72);
  if (title.top < viewport.top + 8) {
    screen.scrollTop += title.top - viewport.top - 8;
  } else if (previewBottom > viewport.bottom - 12) {
    screen.scrollTop += Math.min(previewBottom - viewport.bottom + 12, title.top - viewport.top - 8);
  }
}

function selectFromDots(index) {
  previewedSection.value = null;
  select(index);
}

async function copyEmail() {
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.value = 'copied';
  } catch {
    copyStatus.value = 'error';
  }
  copyTimer = setTimeout(() => { copyStatus.value = ''; }, copyStatus.value === 'error' ? 4000 : 1800);
}

function currentScreen() {
  return landing.value?.querySelectorAll('.home-screen')[active.value];
}

function syncHash() {
  const hash = route.hash.slice(1);
  const screen = sections.indexOf(hash);
  if (!hash || hash === 'top') active.value = 0;
  else if (screen >= 0) active.value = screen;
  else if (hash === 'footer') active.value = 5;
  else if (expertiseIds.includes(hash)) active.value = 2;
  if (hash === 'footer' || expertiseIds.includes(hash)) {
    nextTick(() => document.getElementById(hash)?.scrollIntoView({ block: 'nearest' }));
  }
}

async function select(index, focus = false) {
  if (index < 0 || index >= sections.length || index === active.value) return;
  previewedSection.value = null;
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

function scrollable(target, direction) {
  const foot = target?.closest?.('.editorial-footer');
  return [foot, currentScreen()].find(element => element && (direction > 0
    ? element.scrollTop + element.clientHeight < element.scrollHeight - 2
    : element.scrollTop > 2));
}

function onWheel(event) {
  if (event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  clearTimeout(wheelTimer);
  wheelTimer = setTimeout(() => {
    wheelMode = undefined;
    wheelDistance = 0;
  }, 180);
  const direction = Math.sign(event.deltaY);
  const textScroll = scrollable(event.target, direction);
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
  if (event.touches.length !== 1 || event.target.closest?.('.section-dots')) {
    touchStart = null;
    return;
  }
  const { clientX, clientY } = event.touches[0];
  touchStart = {
    clientX, clientY,
    canScrollDown: Boolean(scrollable(event.target, 1)),
    canScrollUp: Boolean(scrollable(event.target, -1)),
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
  const textScroll = !['ArrowLeft', 'ArrowRight'].includes(event.key) && scrollable(event.target, direction);
  event.preventDefault();
  if (textScroll) {
    textScroll.scrollTop += direction * (event.key.startsWith('Arrow') ? 48 : textScroll.clientHeight * 0.75);
  } else if (!event.repeat) {
    step(direction, true);
  }
}

onMounted(() => {
  syncHash();
  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKeyDown);
});

watch(() => route.hash, syncHash);

onBeforeUnmount(() => {
  clearTimeout(copyTimer);
  clearTimeout(wheelTimer);
  window.removeEventListener('wheel', onWheel);
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<style scoped src="~/assets/editorial-home.css"></style>
