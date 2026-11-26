# vince_works

## Homepage

- `/`: English homepage.
- `/fr`: French homepage, using the same Nuxt page and components.
- `/projects` and `/fr/projects`: selected work from the WebGL branch, with one full-screen slide per wheel or swipe gesture and a project index. The former `?view=projects` links redirect here.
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
- `components/LegacyLanding.vue`: original ASCII overlay for Legal.
- `content/projects.mjs`: project order, captions and existing desktop/mobile videos.
- `components/ProjectReel.vue`, `utils/projectDistortion.js` and
  `assets/shaders/project-refraction.frag`: full-page reel, original caption and OGL glass transition.
- `components/AsciiBackground.client.vue`: OGL lifecycle and settings.
  Adjust `uSpeed` (currently `0.12`), `uFrequency` (`3.2`) and `cellSize`
  (`10` on mobile, `12` on desktop) to tune the animation.
- `components/ContentPanel.vue`: shared readable, scrollable overlay layout.
- `components/LegalContent.vue`: publisher Vincent G., Netlify hosting, privacy
  and credits in both languages. The notice carries over the existing publisher and hosting
  details. Verify the details against the site's professional status before publication.
- `assets/shaders/noise.frag`: animated organic shapes.
- `assets/shaders/ascii.frag`: glyph density and the saturated heatmap palette
  (violet/blue through cyan, green and yellow to red) on black.

Rendering is capped at 30 fps and pauses in hidden tabs. Reduced-motion users
get a still frame. Without WebGL 2, the home keeps a plain black background
and the header remains usable. Shaders are bundled locally, with no runtime
requests to a shader CDN. See `THIRD_PARTY_NOTICES.md` for credits.
 
