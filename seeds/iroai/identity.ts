import brand from '../../brand/brand.json' with { type: 'json' }
import { t } from './lib/l10n'

export const SITE_NAME = t('المپیاد ملی هوش مصنوعی ایران', brand.organization.fullNameEn)
export const SHORT_NAME = brand.organization.shortName
export const COMMITTEE_NAME = t(
  'کمیتهٔ ملی المپیاد هوش مصنوعی ایران',
  `National Committee of the ${SITE_NAME.en}`,
)
