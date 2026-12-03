<template>
  <div ref="cue" class="cursor-cue" :class="{ 'is-visible': label }" aria-hidden="true">
    <span class="cursor-cue-point"></span>
    <div class="cursor-cue-trail" :class="{ 'is-magnetic': magnetic }">
      <span class="cursor-cue-ring"></span>
      <div class="cursor-cue-caption">
        <Transition name="cursor-caption" mode="out-in">
          <div v-if="label" :key="label" class="cursor-cue-panel">
            <svg v-if="mark === 'lock'" class="cursor-cue-mark" width="13" height="13" viewBox="0 0 16 16"
              fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
              <rect x="3" y="7" width="10" height="7" rx="1" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
            </svg>
            <span v-else-if="mark" class="cursor-cue-mark">{{ mark }}</span>
            <span>{{ label }}</span>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

const route = useRoute();
const cue = ref(null);
const label = ref('');
const mark = ref('');
const magnetic = ref(false);
let preference;
let target;
let activeTarget;
let magnetBounds;
let frame = 0;
let captionTimer;
let showAlternate = false;
let previousTime = 0;
let pointerX = 0;
let pointerY = 0;
let x = 0;
let y = 0;
const pull = (from, to, limit) => Math.max(-limit, Math.min(limit, (to - from) * 0.24));

function resetCaptionCycle() {
  clearTimeout(captionTimer);
  captionTimer = undefined;
  showAlternate = false;
}

function hide() {
  label.value = '';
  target = null;
  activeTarget?.removeAttribute('data-cursor-active');
  activeTarget = null;
  magnetBounds = null;
  previousTime = 0;
  resetCaptionCycle();
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}

function draw(time) {
  frame = 0;
  if (!target?.isConnected || !cue.value) return hide();
  const nextLabel = target.dataset.cursorLabel;
  if (!nextLabel) return hide();
  if (target !== activeTarget) {
    resetCaptionCycle();
    activeTarget?.removeAttribute('data-cursor-active');
    activeTarget = target;
    activeTarget.setAttribute('data-cursor-active', '');
    magnetic.value = target.hasAttribute('data-cursor-magnet');
    magnetBounds = magnetic.value ? target.getBoundingClientRect() : null;
  }
  const alternateLabel = target.dataset.cursorAlternateLabel;
  if (!alternateLabel) resetCaptionCycle();
  else if (!captionTimer) {
    captionTimer = setTimeout(() => {
      captionTimer = undefined;
      showAlternate = !showAlternate;
      if (!frame) frame = requestAnimationFrame(draw);
    }, 1900);
  }

  if (!label.value) {
    x = pointerX;
    y = pointerY;
  }
  const magnetX = magnetBounds ? pull(pointerX, magnetBounds.left + magnetBounds.width / 2, 10) : 0;
  const magnetY = magnetBounds ? pull(pointerY, magnetBounds.top + magnetBounds.height / 2, 7) : 0;
  const destinationX = pointerX + magnetX;
  const destinationY = pointerY + magnetY;
  const ease = 1 - Math.exp(-(previousTime ? time - previousTime : 16) / 46);
  x += (destinationX - x) * ease;
  y += (destinationY - y) * ease;
  const moving = Math.abs(destinationX - x) > 0.5 || Math.abs(destinationY - y) > 0.5;
  previousTime = moving ? time : 0;
  label.value = showAlternate ? alternateLabel : nextLabel;
  mark.value = (showAlternate ? target.dataset.cursorAlternateMark : target.dataset.cursorMark) ?? '';
  cue.value.style.setProperty('--pointer-x', `${pointerX}px`);
  cue.value.style.setProperty('--pointer-y', `${pointerY}px`);
  cue.value.style.setProperty('--cursor-x', `${moving ? x : destinationX}px`);
  cue.value.style.setProperty('--cursor-y', `${moving ? y : destinationY}px`);
  cue.value.style.setProperty('--cursor-offset-x', pointerX > window.innerWidth - 260 ? 'calc(-100% - 30px)' : '30px');
  const captionOffsetY = pointerY > window.innerHeight - 24 ? 'calc(-100% - 8px)' : pointerY < 24 ? '8px' : '-50%';
  cue.value.style.setProperty('--cursor-offset-y', captionOffsetY);
  if (moving) frame = requestAnimationFrame(draw);
}

function findTarget(element) {
  if (!(element instanceof Element) || element.closest('.editorial--mobile, [data-cursor-ignore]')) return null;
  return element.closest('[data-cursor-label]');
}

function track(event) {
  if (event.pointerType !== 'mouse' || event.buttons) return hide();
  target = findTarget(event.target);
  if (!target) return hide();

  pointerX = event.clientX;
  pointerY = event.clientY;
  if (!frame) frame = requestAnimationFrame(draw);
}

function leave(event) {
  if (!event.relatedTarget) hide();
}

const listeners = [
  ['pointermove', track], ['pointerup', track], ['pointerdown', hide],
  ['pointerout', leave], ['pointercancel', hide], ['blur', hide], ['keydown', hide], ['resize', hide],
];

function syncListeners() {
  for (const [event, handler] of listeners) {
    if (preference.matches) window.addEventListener(event, handler, { passive: true });
    else window.removeEventListener(event, handler);
  }
  if (!preference.matches) hide();
}

onMounted(() => {
  preference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  preference.addEventListener('change', syncListeners);
  syncListeners();
});

watch(() => route.fullPath, (current, previous) => {
  const samePage = current.split('#')[0] === previous.split('#')[0];
  if (!samePage || !target?.closest('.project-reel')) return hide();

  // The reel changes its hash at each step, even with a stationary pointer.
  target = findTarget(document.elementFromPoint(pointerX, pointerY));
  if (!target) return hide();
  if (!frame) frame = requestAnimationFrame(draw);
}, { flush: 'post' });

onBeforeUnmount(() => {
  preference?.removeEventListener('change', syncListeners);
  for (const [event, handler] of listeners) window.removeEventListener(event, handler);
  hide();
});
</script>

<style scoped>
.cursor-cue {
  position: fixed;
  z-index: 1002;
  inset: 0;
  pointer-events: none;
  user-select: none;
}
.cursor-cue-point, .cursor-cue-trail { position: absolute; top: 0; left: 0; }
.cursor-cue-point {
  width: 7px;
  height: 7px;
  border: 1px solid #111;
  border-radius: 50%;
  background: var(--panel-paper);
  opacity: 0;
  transform: translate3d(var(--pointer-x, 0px), var(--pointer-y, 0px), 0) translate(-50%, -50%);
}
.cursor-cue.is-visible .cursor-cue-point { opacity: 1; }
.cursor-cue-trail {
  transform: translate3d(var(--cursor-x, 0px), var(--cursor-y, 0px), 0);
}
.cursor-cue-ring {
  position: absolute;
  width: 32px;
  height: 32px;
  border: 1px solid var(--panel-paper);
  border-radius: 50%;
  box-shadow: 0 0 0 1px rgb(0 0 0 / 40%);
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.55);
  transition: opacity 160ms ease, transform 300ms cubic-bezier(0.18, 0.8, 0.3, 1.25);
}
.cursor-cue.is-visible .cursor-cue-ring { opacity: 1; transform: translate(-50%, -50%) scale(1); }
.cursor-cue.is-visible .is-magnetic .cursor-cue-ring { transform: translate(-50%, -50%) scale(1.3); }
.cursor-cue-caption {
  position: absolute;
  transform: translate(var(--cursor-offset-x, 30px), var(--cursor-offset-y, -50%));
}
.cursor-cue-panel {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.5rem;
  border: 1px solid var(--panel-divider);
  border-radius: var(--panel-radius);
  background: var(--panel-paper);
  color: #000;
  font: 500 0.75rem / 1.2 'Lausanne 500', sans-serif;
  white-space: nowrap;
}
.cursor-cue-mark { color: #555; }
.cursor-caption-enter-active { transition: opacity 190ms ease, transform 300ms cubic-bezier(0.18, 0.8, 0.3, 1); }
.cursor-caption-leave-active { transition: opacity 110ms ease, transform 110ms ease; }
.cursor-caption-enter-from, .cursor-caption-leave-to { opacity: 0; transform: translateX(-6px) scale(0.92); }

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  :global([data-cursor-label][data-cursor-active]:hover),
  :global([data-cursor-label][data-cursor-active]:hover *) { cursor: none; }
}

@media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
  .cursor-cue { display: none; }
}
</style>
