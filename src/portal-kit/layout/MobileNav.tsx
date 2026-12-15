'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'

/** Slide-over navigation drawer built on a modal <dialog>: the browser provides the focus trap,
 * inert background and Escape handling. It opens from the inline-end edge in both directions. */
export function MobileNav({
  openLabel,
  closeLabel,
  title,
  children,
}: {
  openLabel: string
  closeLabel: string
  title: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    ref.current?.close()
  }, [pathname])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const onClick = (e: MouseEvent) => {
      // Clicks on the backdrop target the dialog element itself.
      if (e.target === dialog) dialog.close()
      else if ((e.target as HTMLElement).closest('a')) dialog.close()
    }
    dialog.addEventListener('click', onClick)
    return () => dialog.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <button
        type="button"
        className="pk-icon-btn pk-menu-btn"
        aria-label={openLabel}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      <dialog ref={ref} className="pk-drawer" aria-label={title}>
        <div className="pk-drawer__panel">
          <div className="pk-drawer__head">
            <span className="pk-drawer__title">{title}</span>
            <button type="button" className="pk-icon-btn" aria-label={closeLabel} onClick={() => ref.current?.close()} autoFocus>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="pk-drawer__body">{children}</div>
        </div>
      </dialog>
    </>
  )
}
