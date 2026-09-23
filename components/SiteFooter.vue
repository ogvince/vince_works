<template>
  <footer class="site-footer">
    <NuxtLink to="/?view=legal" aria-label="© 2026 - vince.works — Legal notice" title="Legal notice">
      © 2026 - vince.works
    </NuxtLink>
  </footer>
</template>

<style scoped>
.site-footer {
  position: fixed;
  inset: auto 0 0;
  z-index: 20;
  display: flex;
  justify-content: center;
  padding: 12px 56px calc(8px + env(safe-area-inset-bottom));
  background: linear-gradient(transparent, rgb(0 0 0 / 85%));
  pointer-events: none;
}
.site-footer a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: #fff;
  font-family: 'Lausanne 300', sans-serif;
  font-size: 11px;
  line-height: 1.2;
  text-align: center;
  pointer-events: auto;
}
.site-footer a:hover { text-decoration: underline; text-underline-offset: 3px; }
.site-footer a:focus-visible { outline: 1px solid #fff; outline-offset: 2px; }
</style>
