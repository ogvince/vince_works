<template>
  <div>
    <Header :locale="locale" />
    <ProjectReel :locale="locale" :project="project" />
  </div>
</template>

<script setup>
import { projects } from '~/content/projects.mjs';
import { siteUrl } from '~/content/home.mjs';

definePageMeta({ key: route => 'vince-project-' + route.params.slug, pageTransition: false, scrollToTop: false });

const route = useRoute();
const project = projects.find(item => item.id === route.params.slug);
if (!project || project.locked) throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true });

const locale = computed(() => localeFromPath(route.path));
const path = '/projects/' + project.id;
const title = project.title + ' — vince.works';

useHead(() => {
  const canonical = siteUrl + localizedPath(locale.value, path);
  const description = project.description[locale.value];
  const firstMedia = project.media[0];
  const image = siteUrl + (firstMedia.poster ?? firstMedia.src);
  return {
    title,
    htmlAttrs: { lang: locale.value },
    link: [
      { rel: 'canonical', href: canonical },
      { rel: 'alternate', hreflang: 'en', href: siteUrl + '/en' + path },
      { rel: 'alternate', hreflang: 'fr', href: siteUrl + path },
      { rel: 'alternate', hreflang: 'x-default', href: siteUrl + path },
    ],
    meta: [
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:locale', content: locale.value === 'fr' ? 'fr_FR' : 'en_GB' },
      { property: 'og:image', content: image },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
  };
});
</script>
