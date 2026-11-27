<template>
  <div>
    <Header :locale="locale" />
    <ProjectReel :locale="locale" />
  </div>
</template>

<script setup>
import { projectCopy } from '~/content/projects.mjs';
import { siteUrl } from '~/content/home.mjs';

definePageMeta({ key: 'vince-projects', pageTransition: false, scrollToTop: false });
const route = useRoute();
const locale = computed(() => route.path.startsWith('/fr/') ? 'fr' : 'en');
const enUrl = siteUrl + '/projects';
const frUrl = siteUrl + '/fr/projects';
const title = computed(() => projectCopy[locale.value].heading + ' — vince.works');
const description = computed(() => projectCopy[locale.value].description);
const canonical = computed(() => locale.value === 'fr' ? frUrl : enUrl);

useHead(() => ({
  title: title.value,
  htmlAttrs: { lang: locale.value },
  link: [
    { rel: 'canonical', href: canonical.value },
    { rel: 'alternate', hreflang: 'en', href: enUrl },
    { rel: 'alternate', hreflang: 'fr', href: frUrl },
    { rel: 'alternate', hreflang: 'x-default', href: enUrl },
  ],
  meta: [
    { name: 'description', content: description.value },
    { property: 'og:title', content: title.value },
    { property: 'og:description', content: description.value },
    { property: 'og:url', content: canonical.value },
    { property: 'og:locale', content: locale.value === 'fr' ? 'fr_FR' : 'en_GB' },
    { name: 'twitter:title', content: title.value },
    { name: 'twitter:description', content: description.value },
  ],
}));
</script>
