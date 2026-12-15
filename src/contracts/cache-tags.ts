/** On-demand ISR cache tags. Portal fetchers tag cached reads; cms-core hooks revalidate them. */
export const CACHE_TAGS = {
  pages: 'pages',
  page: (id: number | string) => `page:${id}`,
  catalogs: 'catalogs',
  catalog: (key: string) => `catalog:${key}`,
  entries: 'entries',
  entry: (id: number | string) => `entry:${id}`,
  navigation: 'navigation',
  theme: 'theme',
  settings: 'settings',
  redirects: 'redirects',
  assets: 'assets',
} as const
