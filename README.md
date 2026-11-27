# vince_works

## Homepage

- `/`: English homepage.
- `/fr`: French homepage, using the same Nuxt page and components.
- `/projects` and `/fr/projects`: full-screen project slides with the same dot navigation as the homepage and muted videos that play on arrival. Videos stay still when reduced motion is requested. The former `?view=projects` links redirect here.
- `/projects/<slug>` and `/fr/projects/<slug>`: individual project galleries. The caption in the project reel opens the gallery, and gallery arrows, dots, wheel, swipe and keyboard navigate its media.
- `/#about`: new About section. `/about` and `/?view=about` are compatibility redirects.
- `/?view=legal`: legal notice. French Work and Legal links retain the `/fr` path.

```sh
npm install
npm run dev
```

Production check: `npm run build`.

- `content/home.mjs`: French and English homepage copy and metadata. To add an
  expertise, add its stable ID to `expertiseIds` and a matching category in both locales.
- `components/EditorialHome.vue` and `assets/editorial-home.css`: shared editorial layout,
  native HTML accordions and responsive styles. Service descriptions and lists are server rendered.
- `components/BackdropGrid.vue`: shared grid behind the hero, About and Legal. The hero uses a larger grid.
- `content/projects.mjs`: project order, captions and gallery media. Where no separate project stills were available, gallery images were drawn from the existing videos.
- `components/ProjectReel.vue` and `assets/project-reel.css`: full-page reel, original caption and CSS fade.
- `components/ContentPanel.vue`: shared readable, scrollable overlay layout.
- `components/LegalContent.vue`: publisher Vincent G., Netlify hosting, privacy
  and credits in both languages. The notice carries over the existing publisher and hosting
  details. Verify the details against the site's professional status before publication.
The homepage uses staggered GSAP entrances for slide content. The portfolio uses CSS fades.
Reduced motion disables these transitions.
