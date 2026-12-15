import { redirect } from 'next/navigation'
import { DEFAULT_LOCALE } from '@/contracts/locales'

export default function RootRedirectPage() {
  redirect(`/${DEFAULT_LOCALE}`)
}
