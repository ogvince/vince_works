<template>
  <div class="logo-marquee" :class="{ paused }">
    <p class="logo-caption">{{ labels.caption }}</p>
    <div class="logo-bar">
      <div class="logo-window">
        <div class="logo-track">
          <ul v-for="copy in 2" :key="copy" class="logo-list" :class="{ 'logo-repeat': copy === 2 }"
            :aria-label="copy === 1 ? labels.logos : undefined" :aria-hidden="copy === 2 ? 'true' : undefined">
            <li v-for="logo in logos" :key="logo.name">
              <img v-if="logo.file" :src="'/book/home/collaborations/logos/' + logo.file" :alt="copy === 1 ? logo.name : ''" decoding="async">
              <span v-else class="logo-name">{{ logo.name }}</span>
            </li>
          </ul>
        </div>
      </div>
      <button class="logo-toggle" type="button" :aria-label="paused ? labels.resume : labels.pause"
        :title="paused ? labels.resume : labels.pause" @click="paused = !paused">
        <span aria-hidden="true" :class="paused ? 'play-mark' : 'pause-mark'"></span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { collaborationLogos as logos } from '~/content/home.mjs';

defineProps({ labels: { type: Object, required: true } });
const paused = ref(false);
</script>

<style scoped>
.logo-marquee {
  --logo-gap: clamp(2rem, 5vw, 4rem);
  width: min(100%, 54rem);
  margin: clamp(1.25rem, 3vh, 2rem) auto 0;
}
.logo-caption {
  margin: 0 0 0.45rem;
  color: var(--muted);
  font-size: var(--type-meta);
  text-align: start;
}
.logo-bar {
  display: flex;
  border: 1px solid var(--guide-line);
  border-radius: var(--panel-radius);
}
.logo-window {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, #000 18px, #000 calc(100% - 18px), transparent);
}
.logo-track {
  display: flex;
  width: max-content;
  animation: logo-scroll 48s linear infinite;
}
.paused .logo-track { animation-play-state: paused; }
.logo-list {
  display: flex;
  align-items: center;
  column-gap: var(--logo-gap);
  flex: none;
  list-style: none;
  margin: 0;
  padding: 0 var(--logo-gap) 0 0;
}
.logo-list li {
  display: grid;
  place-items: center;
  height: 44px;
}
.logo-list img {
  display: block;
  max-width: clamp(4.5rem, 7.92vw, 5.76rem);
  width: auto;
  height: 22px;
  object-fit: contain;
  filter: brightness(0) invert(1);
}
.logo-name {
  color: var(--panel-paper);
  font: 500 var(--type-meta, 0.8125rem) / 1.2 'Lausanne 500', sans-serif;
  white-space: nowrap;
}
.logo-toggle {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  padding: 0;
  border: 0;
  border-inline-start: 1px solid var(--guide-line);
  border-start-end-radius: var(--panel-radius);
  border-end-end-radius: var(--panel-radius);
  background: transparent;
  color: var(--panel-paper);
  cursor: pointer;
}
.logo-toggle:focus-visible {
  outline: 1px solid currentColor;
  outline-offset: -3px;
}
.pause-mark {
  width: 8px;
  height: 10px;
  border-inline: 2px solid currentColor;
}
.play-mark {
  border-block: 5px solid transparent;
  border-inline-start: 8px solid currentColor;
}
@keyframes logo-scroll { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .logo-window { mask-image: none; }
  .logo-track { width: 100%; animation: none; }
  .logo-list { width: 100%; flex-wrap: wrap; justify-content: center; padding: 0; }
  .logo-repeat, .logo-toggle { display: none; }
}
</style>
