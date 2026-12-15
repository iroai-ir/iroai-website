'use client'
import { useEffect, useRef } from 'react'
import type { Locale } from '@/contracts/locales'
import { enhanceMdx } from './enhance'

/**
 * Client island that enhances the MDX root rendered immediately before it
 * (tabs, lazy PDF embeds, code copy buttons). Renders an empty hidden marker.
 */
export function MdxEnhancer({ locale, version, pdfOrigins }: { locale: Locale; version?: string; pdfOrigins?: string[] }) {
  const ref = useRef<HTMLSpanElement>(null)
  const origins = pdfOrigins?.join(' ')
  useEffect(() => {
    const target = ref.current?.previousElementSibling
    return enhanceMdx(target, { locale, pdfOrigins: origins ? origins.split(' ') : [] })
  }, [locale, version, origins])
  return <span ref={ref} hidden data-mdx-enhancer="" />
}
