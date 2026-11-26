<template>
  <div>
    <Header :locale="locale" />
    <EditorialHome v-if="!legacy" :locale="locale" />
    <template v-else>
      <LegacyLanding :locale="locale" />
      <SiteFooter :locale="locale" />
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue';

definePageMeta({
  // FR and EN share one mounted page, including the canvas and open accordions.
  key: 'vince-home',
  pageTransition: false,
  scrollToTop: false,
  middleware: (to) => {
    if (to.query.view === 'projects') {
      return navigateTo(to.path.startsWith('/fr') ? '/fr/projects' : '/projects', { redirectCode: 301 });
    }
    if (to.query.view === 'about') {
      return navigateTo({ path: to.path, hash: '#about' }, { redirectCode: 301 });
    }
  },
});

const route = useRoute();
const locale = computed(() => route.path.replace(/\/$/, '') === '/fr' ? 'fr' : 'en');
const legacy = computed(() => route.query.view === 'legal');
useHead(() => legacy.value ? {
  htmlAttrs: { lang: locale.value },
  title: locale.value === 'fr' ? 'Mentions légales — vince.works' : 'Legal notice — vince.works',
  meta: [{ name: 'robots', content: 'noindex, follow' }],
} : {});
</script>
