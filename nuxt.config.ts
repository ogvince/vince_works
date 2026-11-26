// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  pages: true,
  hooks: {
    'pages:extend'(pages) {
      const homepage = pages.find(page => page.path === '/');
      if (homepage) {
        // Separate route records let the language switch keep the same section hash.
        pages.push({ ...homepage, name: 'home-fr', path: '/fr' });
      }
      const projects = pages.find(page => page.path === '/projects');
      if (projects) pages.push({ ...projects, name: 'projects-fr', path: '/fr/projects' });
    },
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'vince.works',
      meta: [
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://vince.works/og-image.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://vince.works/og-image.jpg' },
      ],
    },
  },
});
