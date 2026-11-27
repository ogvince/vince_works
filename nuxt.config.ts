// https://nuxt.com/docs/api/configuration/nuxt-config
import { projects } from './content/projects.mjs';

export default defineNuxtConfig({
  pages: true,
  nitro: {
    prerender: {
      routes: projects.flatMap(({ id }) => [`/projects/${id}`, `/fr/projects/${id}`]),
    },
  },
  hooks: {
    'pages:extend'(pages) {
      const homepage = pages.find(page => page.path === '/');
      if (homepage) {
        // Separate route records let the language switch keep the same section hash.
        pages.push({ ...homepage, name: 'home-fr', path: '/fr' });
      }
      const projects = pages.find(page => page.path === '/projects');
      if (projects) pages.push({ ...projects, name: 'projects-fr', path: '/fr/projects' });
      const project = pages.find(page => page.path === '/projects/:slug()');
      if (project) pages.push({ ...project, name: 'project-fr', path: '/fr/projects/:slug()' });
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'vince.works',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [
        { name: 'theme-color', content: '#000000' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://vince.works/og-image.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://vince.works/og-image.jpg' },
      ],
    },
  },
});
