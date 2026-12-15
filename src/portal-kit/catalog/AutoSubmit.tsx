'use client'

import { useEffect, useRef } from 'react'

/** Submits the enclosing catalog filter form when any `[data-autosubmit]` control changes. */
export function AutoSubmit() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const form = ref.current?.closest('form')
    if (!form) return
    const onChange = (e: Event) => {
      const target = e.target as HTMLElement | null
      if (target?.matches('[data-autosubmit]')) {
        form.requestSubmit()
      }
    }
    form.addEventListener('change', onChange)
    return () => form.removeEventListener('change', onChange)
  }, [])

  return <span ref={ref} hidden />
}
