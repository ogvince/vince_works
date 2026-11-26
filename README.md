# vince_works

## Homepage

- `/`: English homepage.
- `/fr`: French homepage, using the same Nuxt page and components.
- `/projects` and `/fr/projects`: full-screen project slides with the same dot navigation as the homepage and muted videos that play on arrival. Videos stay still when reduced motion is requested. The former `?view=projects` links redirect here.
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
- `components/LegacyLanding.vue`: static ASCII overlay for Legal.
- `content/projects.mjs`: project order, captions and existing desktop/mobile videos.
- `components/ProjectReel.vue` and `assets/project-reel.css`: full-page reel, original caption and CSS fade.
- `assets/ascii-still.svg`: static heatmap for the homepage and legal notice. See `THIRD_PARTY_NOTICES.md` for credits.
- `components/ContentPanel.vue`: shared readable, scrollable overlay layout.
- `components/LegalContent.vue`: publisher Vincent G., Netlify hosting, privacy
  and credits in both languages. The notice carries over the existing publisher and hosting
  details. Verify the details against the site's professional status before publication.
The homepage and portfolio only animate opacity between full-page screens.
These fades are disabled when reduced motion is requested.
