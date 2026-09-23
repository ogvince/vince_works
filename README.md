# vince_works

## ASCII home

The home page uses a heatmap-colored OGL background inspired by the Codrops ASCII
shader tutorial. This temporary WORK IN PROGRESS version keeps the header and
loader, with one persistent ASCII scene behind all content views.

- `/`: rotating activity labels, all in two words.
- `/?view=projects`: REBUILDING MY PORTFOLIO, over the same dark overlay as About and Legal.
- `/?view=about`: the existing About content in a scrollable, darkened overlay.
- `/?view=legal`: English legal notice, also linked by the persistent footer.

The logo returns to the home view. Menu links change only the content; the
canvas is not remounted. Browser back/forward and direct links work normally.
The old `/projects` and `/about` URLs redirect to the corresponding home view.
`/mentions-legales` redirects to the legal view. The footer reads
`© 2026 - vince.works` on every view. The bottom-right pause button controls
both ASCII animation and activity text without storing any preference.
The previous portfolio remains recoverable from Git history.

```sh
npm install
npm run dev
```

Production check: `npm run build`.

- `pages/index.vue`: full-screen home layout and centered Lausanne activity text.
  Edit `activities` for the messages and `intervalMs` for the timing (700 ms,
  hard cuts with no transition). The text pauses for reduced motion and in hidden tabs;
  screen readers receive the complete static list instead of repeated announcements.
- `components/AsciiBackground.client.vue`: OGL lifecycle and settings.
  Adjust `uSpeed` (currently `0.12`), `uFrequency` (`3.2`) and `cellSize`
  (`10` on mobile, `12` on desktop) to tune the animation.
- `components/AboutContent.vue`: About text, links and overlay styles.
- `components/ContentPanel.vue`: shared readable, scrollable overlay layout.
- `components/LegalContent.vue`: publisher Vincent G., Netlify hosting, privacy
  and credits. No publisher address is displayed, at the owner's request.
  The owner confirmed this is a personal, non-professional site. Before publication,
  ensure the host has the owner's complete identity for the anonymity exemption
  under LCEN article 1-1 II. Revisit the legal notice if the site's status changes.
  Netlify's address was verified on its official terms page on 2026-09-23;
  no unverified host telephone number has been added. Check hosting features
  and the actual email retention practice against the privacy wording before launch.
- `assets/shaders/noise.frag`: animated organic shapes.
- `assets/shaders/ascii.frag`: glyph density and the saturated heatmap palette
  (violet/blue through cyan, green and yellow to red) on black.

Rendering is capped at 30 fps and pauses in hidden tabs. Reduced-motion users
get a still frame. Without WebGL 2, the home keeps a plain black background
and the header remains usable. Shaders are bundled locally, with no runtime
requests to a shader CDN. See `THIRD_PARTY_NOTICES.md` for credits.
 
