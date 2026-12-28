# vince_works

## Homepage

- `/` is French by default. `/en` is English. Old `/fr` links still resolve in French.
- `/projects` and `/en/projects` show the full-screen portfolio. Append `/<slug>` for individual galleries.
- `/#about` opens About. `/about` and `/?view=about` are compatibility redirects.
- `/?view=legal` and `/en?view=legal` open the legal notice.
- Publishable media live in `public/book/`. Keep masters and unused media in the local, ignored `media-archive/` directory and back them up separately.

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
