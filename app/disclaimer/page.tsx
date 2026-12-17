import type {Metadata} from 'next'
import TrustPage from '../TrustPage'

export const metadata: Metadata = {
  title: 'Disclaimer & Editorial Policy',
  description:
    'CelebSpike net worth figures are estimates from publicly available sources, for information and entertainment only.',
  alternates: {canonical: '/disclaimer'},
}

export default function DisclaimerPage() {
  return (
    <TrustPage title="Disclaimer & Editorial Policy">
      <p>
        CelebSpike publishes entertainment journalism. Net worth figures are
        estimates compiled from publicly available sources and are provided
        for information and entertainment only; they are not verified
        financial statements and should not be relied on for financial
        decisions. Figures change over time, and we update articles when
        better information becomes available.
      </p>
      <p>
        We aim to credit image sources. If you believe any content infringes
        your rights, contact us at{' '}
        <a
          href="mailto:2026bd.showkotmsh@gmail.com"
          className="text-red-500 transition hover:text-red-400"
        >
          2026bd.showkotmsh@gmail.com
        </a>{' '}
        and we will review it promptly.
      </p>
    </TrustPage>
  )
}
