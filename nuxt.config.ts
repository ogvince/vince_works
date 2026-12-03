// https://nuxt.com/docs/api/configuration/nuxt-config
import { projects } from './content/projects.mjs';

export default defineNuxtConfig({
  pages: true,
  nitro: {
    prerender: {
      routes: projects.filter(project => !project.locked).flatMap(({ id }) => [`/projects/${id}`, `/fr/projects/${id}`]),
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
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48' },
        { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
      ],
      meta: [
        { name: 'theme-color', content: '#000000' },
        { name: 'application-name', content: 'vince.works' },
        { name: 'apple-mobile-web-app-title', content: 'vince.works' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://vince.works/book/brand/social-card.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://vince.works/book/brand/social-card.jpg' },
      ],
    },
  },
});
