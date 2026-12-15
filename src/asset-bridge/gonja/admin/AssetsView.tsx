import { DefaultTemplate } from '@payloadcms/next/templates'
import type { AdminViewServerProps } from 'payload'
import { redirect } from 'next/navigation'
import { can, type Role } from '@/contracts/rbac'
import { assetT, toUiLocale } from '../../i18n'
import { gonjaEnabled } from '../../config'
import { GonjaAssetsClient } from './GonjaAssetsClient'

export function AssetsView({
  i18n,
  initPageResult,
  params,
  payload,
  searchParams,
  user,
  viewType,
}: AdminViewServerProps) {
  const reqUser = initPageResult.req.user
  if (!reqUser) {
    redirect('/admin/login')
  }

  const role = (reqUser as { role?: Role }).role ?? null
  if (!gonjaEnabled || (!can(role, 'assets.upload') && !can(role, 'assets.manage'))) {
    redirect('/admin')
  }

  const uiLocale = toUiLocale(i18n.language)

  return (
    <DefaultTemplate
      i18n={i18n}
      locale={initPageResult.locale}
      params={params}
      payload={payload}
      permissions={initPageResult.permissions}
      req={initPageResult.req}
      searchParams={searchParams}
      user={user ?? reqUser}
      viewType={viewType}
      visibleEntities={initPageResult.visibleEntities}
    >
      <div className="gonja-admin-page">
        <header className="gonja-admin-page__header">
          <div>
            <h1 className="gonja-admin-page__title">{assetT('managerTitle', uiLocale)}</h1>
            <p className="gonja-admin-page__subtitle">{assetT('managerDescription', uiLocale)}</p>
          </div>
        </header>
        <GonjaAssetsClient />
      </div>
    </DefaultTemplate>
  )
}
