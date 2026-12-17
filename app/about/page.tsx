import type {Metadata} from 'next'
import TrustPage from '../TrustPage'

export const metadata: Metadata = {
  title: 'About CelebSpike',
  description:
    'CelebSpike covers celebrity net worth, careers and the stories behind the numbers. Real stories. No filters.',
  alternates: {canonical: '/about'},
}

export default function AboutPage() {
  return (
    <TrustPage title="About CelebSpike">
      <p>
        CelebSpike covers celebrity net worth, careers and the stories behind
        the numbers — how well-known people built their fortunes, what they
        earn, and what the reported figures really mean.
      </p>
      <p>
        Every net worth figure we publish is an estimate based on publicly
        available reporting, company filings and reputable sources such as
        Forbes, and we say so in the article. Where sources disagree, we show
        the range instead of picking the biggest number.
      </p>
      <p>Real stories. No filters.</p>
    </TrustPage>
  )
}
