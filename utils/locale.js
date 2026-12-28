export const localeFromPath = path => /^\/en(?:\/|$)/.test(path) ? 'en' : 'fr';

export function localizedPath(locale, path = '/') {
  const suffix = path.replace(/^\/(en|fr)(?=\/|$)/, '');
  return (locale === 'en' ? '/en' : '') + (suffix === '/' ? '' : suffix) || '/';
}
