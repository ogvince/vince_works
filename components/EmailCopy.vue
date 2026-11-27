<template>
  <div class="email-copy" :class="{ 'email-copy--tile': tile }">
    <button type="button" class="email-copy-button" :class="{ 'link-button': !tile }"
      :aria-label="`${labels.copyEmail} ${email}`" :title="labels.copyEmail" @click="copyEmail">
      <span class="email-copy-address">{{ email }}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
        stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path v-if="status === 'copied'" d="m5 12 4 4L19 6" />
        <template v-else>
          <rect x="8" y="8" width="12" height="12" rx="1" />
          <path d="M15 8V4H4v11h4" />
        </template>
      </svg>
    </button>
    <span class="email-copy-feedback" :class="{ 'is-error': status === 'error' }" role="status">
      {{ status === 'error' ? labels.copyError : status === 'copied' ? labels.emailCopied : '' }}
    </span>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue';
import { email, home } from '~/content/home.mjs';

const props = defineProps({ locale: { type: String, required: true }, tile: Boolean });
const labels = computed(() => home[props.locale].ui);
const status = ref('');
let copyTimer;

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email);
    status.value = 'copied';
  } catch {
    status.value = 'error';
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => { status.value = ''; }, status.value === 'error' ? 4000 : 1800);
}

onBeforeUnmount(() => clearTimeout(copyTimer));
</script>

<style scoped>
.email-copy { position: relative; }
.email-copy-button { cursor: pointer; }
.email-copy-address { user-select: text; }
.email-copy-button svg { flex: none; width: 18px; height: 18px; }

.email-copy--tile, .email-copy--tile .email-copy-button { width: 100%; height: 100%; }
.email-copy--tile .email-copy-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0 1rem;
  border: 0;
  border-radius: var(--panel-radius);
  background: transparent;
  color: inherit;
  font: inherit;
}
.email-copy--tile .email-copy-button:focus-visible { outline-offset: -5px; }

.email-copy-feedback {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.email-copy-feedback.is-error {
  inset: calc(100% + 0.5rem) 0 auto;
  width: auto;
  height: auto;
  padding: 0.4rem;
  clip-path: none;
  border-radius: var(--panel-radius);
  background: var(--panel-paper);
  color: #000;
  font: 300 0.75rem / 1.3 'Lausanne 300', sans-serif;
  text-align: center;
}
</style>
