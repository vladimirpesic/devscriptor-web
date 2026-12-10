import { Metadata } from 'next'
import { RedirectNotice } from '@/components/redirect-notice'

// The landing page of the support checkout the site no longer offers: support
// now goes through GitHub Sponsors, which does not lead back here.
export const metadata: Metadata = {
  title: 'Devscriptor',
  robots: { index: false, follow: true },
  alternates: { canonical: '/' },
}

export default function ThankYouAddress() {
  return <RedirectNotice to="/" what="This page" />
}
