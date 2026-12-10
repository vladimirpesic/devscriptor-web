import { Metadata } from 'next'
import { RedirectNotice } from '@/components/redirect-notice'

// The landing page of a checkout that is no longer offered: it leads to the
// home page.
export const metadata: Metadata = {
  title: 'Devscriptor',
  robots: { index: false, follow: true },
  alternates: { canonical: '/' },
}

export default function LicenseConfirmedAddress() {
  return <RedirectNotice to="/" what="This page" />
}
