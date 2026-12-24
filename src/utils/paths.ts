/**
 * Helper to prefix internal paths and asset URLs with Astro's configured BASE_URL
 * so the site works seamlessly on both:
 *  - GitHub Pages subpaths: https://<user>.github.io/<repo>/
 *  - Custom root domain:    https://baba-doener-nienburg.de/
 */
export function withBase(path: string): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const normalizedBase = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

  if (!path || path === '/') {
    return normalizedBase ? `${normalizedBase}/` : '/';
  }

  // Leave external URLs, anchors, tel:, mailto:, data: untouched
  if (/^(https?:|mailto:|tel:|data:|#)/i.test(path)) {
    return path;
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

export function getAbsoluteUrl(path: string, site: URL | string | undefined): string {
  const origin = site ? site.toString().replace(/\/+$/, '') : 'https://baba-doener-nienburg.de';
  return `${origin}${withBase(path)}`;
}

export function formatEuro(amount: number): string {
  return amount.toLocaleString('de-DE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + ' €';
}
