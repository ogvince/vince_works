import { nextTick } from 'vue';

export default {
  async scrollBehavior(to, from, savedPosition) {
    if (to.meta.key === 'vince-projects' && from.meta.key === 'vince-projects') return false;
    if (savedPosition) return { ...savedPosition, behavior: 'instant' };

    // Locale routes reuse their page. Preserve the exact position on a toggle.
    if (to.path !== from.path && to.meta.key && to.meta.key === from.meta.key && to.hash === from.hash) {
      return false;
    }

    if (to.hash) {
      await nextTick();
      const target = document.getElementById(to.hash.slice(1));
      if (target) return { el: target, top: parseFloat(getComputedStyle(target).scrollMarginTop) || 0 };
    }

    if (to.path !== from.path || from.hash) return { top: 0, behavior: 'instant' };
    return false;
  },
};
