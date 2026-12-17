import type {Metadata} from 'next'
import TrustPage from '../TrustPage'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact CelebSpike with questions, corrections or a figure you think we got wrong.',
  alternates: {canonical: '/contact'},
}

export default function ContactPage() {
  return (
    <TrustPage title="Contact">
      <p>
        Questions, corrections or a figure you think we got wrong? We read
        everything.
      </p>
      <p>
        Email:{' '}
        <a
          href="mailto:2026bd.showkotmsh@gmail.com"
          className="text-red-500 transition hover:text-red-400"
        >
          2026bd.showkotmsh@gmail.com
        </a>
      </p>
      <p>
        For corrections, please include the article link and the source for
        the correct information so we can update quickly.
      </p>
    </TrustPage>
  )
}
