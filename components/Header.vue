<template>
  <header ref="headerElement" class="legacy-header" @keydown.esc="closeAll">
    <div id="vince_works-logo" @click="closeAll">
      <NuxtLink :to="homePath" :aria-label="french ? 'Retour à l’accueil' : 'Back to home'">
        <svg id="text-logo" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 248.026 57.214">
          <g id="logo">
            <g>
              <g>
                <path class="cls-1" d="M34.405,19.643c1.49,4.714,3.015,9.22,4.471,13.898h.069c1.282-4.298,2.911-9.149,4.437-13.898h4.229l-6.516,17.919h-4.471c-2.183-5.962-4.332-11.957-6.516-17.919h4.296Z" />
                <path class="cls-1" d="M50.244,16.835v-3.951h4.193v3.951h-4.193Zm.105,2.807h3.985v17.919h-3.985V19.643Z" />
                <path class="cls-1" d="M74.296,26.368v11.195h-3.985v-10.363c0-2.911-.935-4.748-3.466-4.748s-4.298,1.63-4.298,6.031v9.08h-4.021V19.644h3.985v3.431c.624-2.114,2.357-3.916,5.338-3.916,4.645,0,6.447,3.084,6.447,7.208Z" />
                <path class="cls-1" d="M86.703,38.048c-5.372,0-9.428-3.743-9.428-9.428s4.055-9.462,9.428-9.462c4.437,0,7.452,2.496,8.145,6.17h-3.847c-.658-1.802-2.01-2.981-4.367-2.981-3.015,0-5.407,2.391-5.407,6.273s2.357,6.239,5.407,6.239c2.218,0,3.813-1.04,4.437-3.084h3.847c-.832,4.055-3.916,6.273-8.214,6.273h-.001Z" />
                <path class="cls-1" d="M114.811,29.694h-13.794c.277,3.258,2.357,5.13,5.164,5.13,2.044,0,3.743-.763,4.401-2.565h3.987c-1.074,3.639-4.159,5.788-8.388,5.788-5.372,0-9.046-3.847-9.046-9.496s3.813-9.393,9.046-9.393c6.1,0,8.596,4.714,8.63,9.773v.763Zm-3.985-2.912c-.277-2.807-1.906-4.506-4.679-4.506s-4.645,1.767-5.06,4.506h9.739Z" />
                <path class="cls-1" d="M121.951,32.987v4.575h-4.645v-4.575h4.645Z" />
                <path class="cls-1" d="M123.753,19.643h4.124l2.357,9.393c.416,1.664,.624,2.981,1.006,4.714h.034c.416-1.664,.624-3.05,1.074-4.853l2.322-9.254h4.748l2.322,9.288c.382,1.525,.727,3.292,1.109,4.887h.034c.347-1.49,.693-3.258,1.074-4.887l2.254-9.288h4.124l-5.164,17.919h-4.679l-2.426-9.357c-.382-1.49-.763-3.084-1.006-4.401h-.103c-.311,1.49-.59,2.807-.97,4.367l-2.426,9.393h-4.679l-5.13-17.919h-.001Z" />
                <path class="cls-1" d="M151.582,28.62c0-5.615,3.916-9.462,9.22-9.462s9.22,3.847,9.22,9.462-3.916,9.428-9.22,9.428-9.22-3.813-9.22-9.428h0Zm14.418,0c0-3.639-2.218-6.17-5.199-6.17s-5.199,2.53-5.199,6.17,2.218,6.17,5.199,6.17,5.199-2.565,5.199-6.17Z" />
                <path class="cls-1" d="M177.23,29.07v8.491h-4.021V19.643h3.951v3.813h.069c.693-2.426,2.426-4.021,5.268-4.159v4.021c-3.397,.034-5.268,2.218-5.268,5.754h.001Z" />
                <path class="cls-1" d="M191.092,30.042l-1.733,1.767v5.754h-4.021V12.816h4.021v14.245l7.071-7.416h4.817l-7.487,7.66,8.04,10.26h-4.922l-5.788-7.521h.001Z" />
                <path class="cls-1" d="M209.945,22.208c-1.559,0-2.911,.935-2.911,2.218,0,1.733,2.08,2.218,5.095,2.911,3.154,.693,5.441,2.183,5.441,5.06,0,3.571-3.431,5.649-7.382,5.649-3.674,0-7.14-1.664-7.556-5.962h3.987c.347,1.975,1.559,2.876,3.639,2.876,1.698,0,3.292-.693,3.292-2.357,0-1.767-1.767-2.044-4.645-2.738-2.876-.658-5.754-2.01-5.754-5.268s3.189-5.441,6.863-5.441c3.882,0,6.794,1.975,7.208,5.857h-3.813c-.277-1.975-1.838-2.807-3.466-2.807v.003Z" />
              </g>
              <path class="cls-1" d="M219.419,57.214H28.607C12.833,57.214,0,44.381,0,28.607S12.833,0,28.607,0H219.419c15.774,0,28.607,12.833,28.607,28.607s-12.833,28.607-28.607,28.607ZM28.607,4.015C15.048,4.015,4.017,15.047,4.017,28.606s11.031,24.59,24.59,24.59H219.419c13.559,0,24.59-11.031,24.59-24.59s-11.031-24.59-24.59-24.59H28.607Z" />
            </g>
          </g>
        </svg>

        <svg id="circle-logo" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 98 98">
          <path class="cls-1" d="M49,0C21.98,0,0,21.98,0,49s21.98,49,49,49,49-21.98,49-49c-.009-27.02-21.99-49-49-49Zm0,83.084v11.086h0c-24.903,0-45.161-20.258-45.161-45.161H14.925c-.009,18.81,15.246,34.075,34.075,34.075v-26.452c4.215,0,7.632-3.418,7.632-7.632h-7.632v7.632c-4.215,0-7.632-3.418-7.632-7.632h7.632v-7.632c-4.215,0-7.632,3.418-7.632,7.632H14.916c0-18.819,15.255-34.084,34.084-34.084v26.452c4.215,0,7.632,3.418,7.632,7.632h26.452c0-18.819-15.255-34.084-34.084-34.084V3.83c24.903,0,45.161,20.258,45.161,45.161h-11.086c0,18.829-15.255,34.093-34.075,34.093Z" />
        </svg>
      </NuxtLink>
    </div>

    <button type="button" @click="toggleMenu" class="header-control" id="vince_works-menu" aria-label="Menu" :aria-expanded="menuOpen">
      <img src="/book/brand/interface/burger.svg" id="burger" alt="" />
      <img src="/book/brand/interface/cross.svg" id="cross" alt="" />
    </button>

    <button type="button" @click="toggleMail" class="header-control" id="vince_works-mail" aria-label="Contact" :aria-expanded="mailOpen">
      <img src="/book/brand/interface/mail.svg" id="mail" alt="" />
    </button>

    <Transition name="header-fade">
      <div v-show="menuOpen" :inert="!menuOpen" class="overlay-menu" @click="closeAll">
        <NuxtLink :to="homePath + '#about'">{{ french ? 'À propos' : 'About' }}</NuxtLink>
      </div>
    </Transition>
    <Transition name="header-fade">
      <div v-show="menuOpen" :inert="!menuOpen" class="overlay-menu overlay-menu--lower" @click="closeAll">
        <NuxtLink :to="french ? '/fr/projects' : '/projects'">{{ french ? 'Projets' : 'Work' }}</NuxtLink>
      </div>
    </Transition>
    <Transition name="header-fade">
      <div v-show="menuOpen" :inert="!menuOpen" class="overlay-menu overlay-menu--languages" role="group" :aria-label="french ? 'Langue' : 'Language'">
        <NuxtLink v-for="language in languages" :key="language"
          :to="{ path: languagePath(language), query: route.query, hash: route.hash }"
          :lang="language" :hreflang="language" :aria-current="language === locale ? 'true' : undefined"
          @click="closeAll">
          {{ language.toUpperCase() }}
        </NuxtLink>
      </div>
    </Transition>

    <Transition name="header-fade">
      <div v-show="mailOpen" :inert="!mailOpen" class="overlay-menu">
        <EmailCopy :locale="locale" tile />
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue';

const props = defineProps({ locale: { type: String, default: 'en' } });
const french = computed(() => props.locale === 'fr');
const homePath = computed(() => french.value ? '/fr' : '/');

const route = useRoute();
const languages = ['fr', 'en'];
const languagePath = (language) => {
  const prefix = language === 'fr' ? '/fr' : '';
  const path = route.path.replace(/^\/fr(?=\/|$)/, '');
  return /^\/projects(?:\/|$)/.test(path) ? prefix + path : prefix || '/';
};
const headerElement = ref(null);

const menuOpen = ref(false);
const mailOpen = ref(false);

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value;
  mailOpen.value = false;
};

const toggleMail = () => {
  mailOpen.value = !mailOpen.value;
  menuOpen.value = false;
};

const closeAll = () => {
  mailOpen.value = false;
  menuOpen.value = false;
};

watch(() => route.fullPath, closeAll);

const closeOutside = (event) => {
  if (event.target instanceof Node && !headerElement.value?.contains(event.target)) {
    closeAll();
  }
};

onMounted(() => {
  document.addEventListener('pointerdown', closeOutside, true);
  document.addEventListener('focusin', closeOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeOutside, true);
  document.removeEventListener('focusin', closeOutside);
});
</script>

<style lang="scss">
.header-control {
  appearance: none;
  display: grid;
  place-items: center;
  min-width: 0;
  border: 0;
  border-radius: var(--panel-radius);
  padding: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;

  img {
    width: 22px;
    height: 22px;
    object-fit: contain;
    filter: brightness(0) opacity(0.68);
  }

  &:active { background: var(--panel-control-hover); }
}

.legacy-header :focus-visible {
  outline: 2px solid #000;
  outline-offset: 3px;
}

.legacy-header {
  --menu-row-height: clamp(44px, (var(--viewport-height) - var(--screen-top) - var(--panel-bottom) - 56px) / 2, var(--panel-height));
  position: fixed;
  top: var(--panel-top);
  left: var(--panel-left);
  right: var(--panel-right);
  margin-inline: auto;
  z-index: 1000;
  display: grid;
  grid-template-columns: var(--panel-control-width) minmax(0, 1fr) var(--panel-control-width);
  grid-template-rows: minmax(0, 1fr);
  width: var(--panel-width);
  height: var(--panel-height);
  background: var(--panel-paper);
  color: #000;
  border-radius: var(--panel-radius);
}

#vince_works-logo {
  grid-area: 1 / 2;
  display: grid;
  place-items: center;
  min-width: 0;
  min-height: 0;
  border-inline: 1px solid var(--panel-divider);

  a {
    display: grid;
    place-items: center;
    width: min(180px, calc(100% - 1rem));
    height: calc(var(--panel-height) * 0.7);
  }

  svg {
    width: 100%;
    height: 100%;

    path {
      fill: currentColor;
    }
  }
}

#vince_works-menu {
  grid-area: 1 / 1;

  #burger,
  #cross {
    grid-area: 1 / 1;
  }

  #cross,
  &[aria-expanded="true"] #burger { opacity: 0; }

  &[aria-expanded="true"] #cross { opacity: 1; }
}

#vince_works-mail { grid-area: 1 / 3; }
.legacy-header .header-control:focus-visible { outline-offset: -3px; }

@media (hover: hover) {
  .header-control:hover { background: var(--panel-control-hover); }
}

.header-fade-enter-from,
.header-fade-leave-to { opacity: 0; }

@media (prefers-reduced-motion: no-preference) {
  .header-fade-enter-active { transition: opacity 260ms ease-out; }
  .header-fade-leave-active { transition: opacity 180ms ease-in; }
  .header-control { transition: background-color 220ms ease; }
  #vince_works-menu img { transition: opacity 220ms ease-in-out; }
}

.overlay-menu {
  position: fixed;
  top: var(--screen-top);
  left: var(--panel-left);
  right: var(--panel-right);
  margin-inline: auto;
  width: var(--panel-width);
  height: var(--menu-row-height);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--panel-paper);
  border-radius: var(--panel-radius);
  font-family: "Lausanne 500";
  a{
    width:100%;
    height:100%;
    text-align: center;
    line-height: var(--menu-row-height);
  }
  &--lower {
    top: calc(var(--screen-top) + var(--menu-row-height) + var(--panel-edge));
  }
  &.overlay-menu--languages {
    top: calc(var(--screen-top) + 2 * (var(--menu-row-height) + var(--panel-edge)));
    width: min(132px, var(--panel-width));
    height: 36px;
    font-size: 0.8125rem;

    a {
      flex: 1;
      line-height: 36px;
    }

    a + a {
      border-left: 1px solid var(--panel-divider);
    }

    a[aria-current] {
      text-decoration: underline;
      text-underline-offset: 0.25em;
    }
  }

  a:focus-visible {
    position: relative;
    outline: 2px solid #161616;
    outline-offset: -5px;
  }

}

#circle-logo {
  display: none;
}

@media screen and (max-width: 320px) {
  #circle-logo {
    display: block;
  }

  #text-logo {
    display: none;
  }
}

@media screen and (max-width: 160px) {
  .legacy-header {
    display: none;
  }
}

html,
body {
  height: 100%;
}

body.no-scroll {
  overflow: hidden;
}
</style>
