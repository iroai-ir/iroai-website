'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth, useTranslation } from '@payloadcms/ui'
import { can, type Role } from '@/contracts/rbac'
import { assetT, toUiLocale } from '../../i18n'
import { gonjaEnabled } from '../../config'

export function AssetsNavLink() {
  const { user } = useAuth<{ role?: Role }>()
  const { i18n } = useTranslation()
  const pathname = usePathname()

  const role = user?.role ?? null
  if (!gonjaEnabled || !user || (!can(role, 'assets.upload') && !can(role, 'assets.manage'))) {
    return null
  }

  const locale = toUiLocale(i18n.language)
  const active = pathname === '/admin/assets' || pathname?.startsWith('/admin/assets/')

  return (
    <Link
      href="/admin/assets"
      data-testid="nav-gonja-assets"
      data-active={active ? 'true' : undefined}
      aria-current={active ? 'page' : undefined}
      className="gonja-admin-nav-link"
    >
      <span>{assetT('managerLink', locale)}</span>
    </Link>
  )
}
