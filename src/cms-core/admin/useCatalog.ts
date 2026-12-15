'use client'
import { useConfig } from '@payloadcms/ui'
import { useEffect, useState } from 'react'
import type { CatalogFieldDef, CatalogTaxonomyTerm } from '@/contracts/catalog'

export interface AdminCatalog {
  id: number | string
  key: string
  fieldSchema?: CatalogFieldDef[] | null
  taxonomy?: CatalogTaxonomyTerm[] | null
}

type State = { status: 'idle' | 'loading' | 'error' | 'ready'; catalog?: AdminCatalog }

const inflight = new Map<string, Promise<AdminCatalog>>()

function fetchCatalog(url: string): Promise<AdminCatalog> {
  let pending = inflight.get(url)
  if (!pending) {
    pending = fetch(url, { credentials: 'include', headers: { Accept: 'application/json' } }).then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return (await res.json()) as AdminCatalog
    })
    inflight.set(url, pending)
    // Dedupe concurrent requests from sibling fields only.
    void pending.finally(() => setTimeout(() => inflight.delete(url), 2000)).catch(() => undefined)
  }
  return pending
}

export function catalogIdFrom(value: unknown): number | string | undefined {
  if (typeof value === 'number' || (typeof value === 'string' && value)) return value
  if (value && typeof value === 'object') {
    const v = value as { id?: number | string; value?: unknown }
    if (v.id !== undefined) return v.id
    if (v.value !== undefined) return catalogIdFrom(v.value)
  }
  return undefined
}

/** Load a catalog definition (depth 0) in the given locale through the REST API. */
export function useCatalog(id: number | string | undefined, locale: string | undefined): State {
  const { config } = useConfig()
  const [state, setState] = useState<State>({ status: 'idle' })
  const base = `${config.serverURL || ''}${config.routes?.api || '/api'}`

  useEffect(() => {
    if (id === undefined) {
      setState({ status: 'idle' })
      return
    }
    let cancelled = false
    setState((s) => ({ status: 'loading', catalog: s.catalog && String(s.catalog.id) === String(id) ? s.catalog : undefined }))
    const params = new URLSearchParams({ depth: '0' })
    if (locale) params.set('locale', locale)
    fetchCatalog(`${base}/catalogs/${encodeURIComponent(String(id))}?${params.toString()}`)
      .then((catalog) => !cancelled && setState({ status: 'ready', catalog }))
      .catch(() => !cancelled && setState({ status: 'error' }))
    return () => {
      cancelled = true
    }
  }, [base, id, locale])

  return state
}
