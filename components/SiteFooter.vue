<template>
  <footer class="site-footer">
    <NuxtLink :to="{ path: locale === 'fr' ? '/fr' : '/', query: { view: 'legal' } }"
      :aria-label="`© ${year} - vince.works — ${legal}`" :title="legal">
      © {{ year }} - vince.works
    </NuxtLink>
  </footer>
</template>

<script setup>
const props = defineProps({ locale: { type: String, default: 'en' } });
const year = useState('copyright-year', () => new Date().getUTCFullYear());
const legal = computed(() => props.locale === 'fr' ? 'Mentions légales' : 'Legal notice');
</script>

<style scoped>
.site-footer {
  position: fixed;
  inset: auto 0 0;
  z-index: 20;
  display: flex;
  justify-content: center;
  padding: 12px calc(56px + var(--safe-right)) calc(var(--panel-bottom) - 2px) calc(56px + var(--safe-left));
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
