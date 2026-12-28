// https://nuxt.com/docs/api/configuration/nuxt-config
import { projects } from './content/projects.mjs';

export default defineNuxtConfig({
  pages: true,
  nitro: {
    prerender: {
      routes: ['', '/en', '/fr'].flatMap(prefix => [
        // The home route also serves ?view=legal and must retain the request query.
        prefix + '/projects',
        ...projects.filter(project => !project.locked).map(({ id }) => `${prefix}/projects/${id}`),
      ]),
    },
  },
  hooks: {
    'pages:extend'(pages) {
      // Keep old French links working. Separate records preserve the hash on a language switch.
      for (const page of [...pages]) {
        if (!['/', '/projects', '/projects/:slug()'].includes(page.path)) continue;
        for (const lang of ['en', 'fr']) {
          const suffix = page.path === '/' ? '' : page.path;
          pages.push({ ...page, name: `${page.name}-${lang}`, path: `/${lang}${suffix}` });
        }
      }
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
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
