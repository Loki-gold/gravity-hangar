/**
 * asset — префикс BASE_URL для файлов из public.
 * Нужен, чтобы сайт работал и в корне, и в подпапке GitHub Pages.
 */
export function asset(path) {
  if (!path) return path
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('data:')) return path

  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}
