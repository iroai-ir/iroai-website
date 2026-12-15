'use client'

import { COLOR_SCHEME_STORAGE_KEY } from './colorScheme'

function currentScheme(): 'light' | 'dark' {
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr === 'light' || attr === 'dark') return attr
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Color scheme toggle. Icons swap with CSS so server and client markup are identical. */
export function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="pk-icon-btn pk-theme-toggle"
      data-testid="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => {
        const next = currentScheme() === 'dark' ? 'light' : 'dark'
        document.documentElement.setAttribute('data-theme', next)
        try {
          localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, next)
        } catch {
          /* storage unavailable: the choice lasts for this page only */
        }
      }}
    >
      <svg className="pk-theme-toggle__moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      <svg className="pk-theme-toggle__sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  )
}
