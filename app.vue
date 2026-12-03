<template>
  <div id="vince_works">
    <NuxtPage />
    <CursorCue />
  </div>
</template>
<style>
:root {
  --panel-edge: 10px;
  --safe-left: env(safe-area-inset-left, 0px);
  --safe-right: env(safe-area-inset-right, 0px);
  --panel-top: calc(var(--panel-edge) + env(safe-area-inset-top, 0px));
  --panel-right: calc(var(--panel-edge) + var(--safe-right));
  --panel-bottom: calc(var(--panel-edge) + env(safe-area-inset-bottom, 0px));
  --panel-left: calc(var(--panel-edge) + var(--safe-left));
  --panel-max-width: 440px;
  --panel-preferred-width: var(--panel-max-width);
  --panel-width: min(var(--panel-preferred-width), calc(100% - var(--panel-left) - var(--panel-right)));
  --panel-height: 60px;
  --screen-top: calc(var(--panel-top) + var(--panel-height) + var(--panel-edge));
  --screen-bottom: calc(var(--panel-bottom) + var(--panel-height) + var(--panel-edge));
  --viewport-height: 100vh;
  --panel-radius: 5px;
  --panel-paper: #f2f2f2;
  --panel-control-width: 48px;
  --panel-divider: rgb(0 0 0 / 12%);
  --panel-control-hover: rgb(0 0 0 / 8%);
  --guide-line: rgb(255 255 255 / 9%);
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

@supports (height: 100svh) {
  :root { --viewport-height: 100svh; }
}
@supports (height: 100dvh) {
  :root { --viewport-height: 100dvh; }
}
@media (max-width: 700px) {
  :root { --panel-preferred-width: 100%; }
}

.site-cartouche {
  position: fixed;
  left: var(--panel-left);
  right: var(--panel-right);
  bottom: var(--panel-bottom);
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--panel-width);
  min-height: var(--panel-height);
  padding: 10px 14px;
  border-radius: var(--panel-radius);
  background: var(--panel-paper);
  color: #000;
  text-align: center;
}

* {
  -webkit-user-select: none; /* Safari */
  -ms-user-select: none; /* IE 10 and IE 11 */
  user-select: none; /* Standard syntax */
  box-sizing: border-box;
  scrollbar-width: none;
}
*::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

body {
  margin: 0;
  background: #000;
}
@font-face {
  font-family: "Lausanne 500";
  src: url("/assets/fonts/Lausanne-500.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Lausanne 300";
  src: url("/assets/fonts/Lausanne-300.woff2") format("woff2");
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}
a, a:visited, a:focus {
  color: black;
  text-decoration: none;
}

:is(a, button).link-button {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  min-height: 44px;
  padding: 0.55rem 0.95rem;
  border: 1px solid var(--guide-line);
  border-radius: 999px;
  background-color: #0a0a0a;
  color: var(--panel-paper);
  font: 300 0.8125rem / 1.25 'Lausanne 300', sans-serif;
  text-decoration: none;
}
.link-button:hover, .link-button:focus-visible {
  border-color: var(--panel-paper);
  background-color: var(--panel-paper);
  color: #000;
}
.link-button:focus-visible {
  outline: 2px solid var(--panel-paper);
  outline-offset: 3px;
}
.link-button-arrow { flex: none; }
@media (prefers-reduced-motion: no-preference) {
  .link-button { transition: background-color 220ms ease, border-color 220ms ease, color 220ms ease; }
}
</style>
