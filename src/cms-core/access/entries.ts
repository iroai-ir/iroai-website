import type { Access, Where } from 'payload'
import { committeeCatalogIds } from '../catalog/load'
import { reqCan } from './roles'

type StatusData = { _status?: string } | undefined

/** Create: any author; catalog-level checks happen in the beforeChange hook (create access cannot
 * return a Where constraint). Publishing requires `entries.publish`. */
export const entriesCreate: Access = ({ req, data }) => {
  if (!reqCan(req, 'entries.write', 'entries.writeScientific')) return false
  if ((data as StatusData)?._status === 'published' && !reqCan(req, 'entries.publish')) return false
  return true
}

/** Update: editors everywhere; committee members only in committee-editable catalogs. */
export const entriesUpdate: Access = async ({ req, data }) => {
  if ((data as StatusData)?._status === 'published' && !reqCan(req, 'entries.publish')) return false
  if (reqCan(req, 'entries.write')) return true
  if (!reqCan(req, 'entries.writeScientific')) return false
  const ids = await committeeCatalogIds(req)
  const where: Where = { catalog: { in: ids.length ? ids : [-1] } }
  return where
}

export const pagesWrite: Access = ({ req, data }) => {
  if (!reqCan(req, 'pages.write')) return false
  if ((data as StatusData)?._status === 'published' && !reqCan(req, 'pages.publish')) return false
  return true
}
