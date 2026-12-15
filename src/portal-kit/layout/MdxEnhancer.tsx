'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import type { Locale } from '@/contracts/locales'
import { enhanceMdx } from '@/mdx/enhance'

/** Runs the shared MDX progressive enhancement (tabs, PDF embeds, copy buttons) after render. */
export function MdxEnhancer({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  useEffect(() => enhanceMdx(document.getElementById('main'), { locale }), [pathname, locale])
  return null
}
