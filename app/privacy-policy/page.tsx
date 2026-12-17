import type {Metadata} from 'next'
import TrustPage from '../TrustPage'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How CelebSpike collects and uses information when you visit celebspike.com.',
  alternates: {canonical: '/privacy-policy'},
}

export default function PrivacyPolicyPage() {
  return (
    <TrustPage title="Privacy Policy">
      <p className="text-sm text-zinc-500">
        Last updated: 17 December 2026
      </p>
      <p>
        CelebSpike (&ldquo;we&rdquo;, &ldquo;us&rdquo;) operates
        celebspike.com. This page explains what information is collected when
        you visit and how it is used.
      </p>
      <p>
        <strong className="text-white">Information we collect.</strong> We do
        not ask visitors to create accounts. Like most websites, our hosting
        provider may automatically collect standard log data such as your IP
        address, browser type, pages visited and the time of your visit.
      </p>
      <p>
        <strong className="text-white">Cookies and advertising.</strong>{' '}
        Cookies are small files stored on your device. We may use cookies to
        remember preferences and to measure traffic. If we show advertising
        through Google AdSense or a similar network, those providers may use
        cookies (including Google&rsquo;s advertising cookies) to serve ads
        based on your visits to this and other websites. You can opt out of
        personalised advertising at Google Ads Settings
        (adssettings.google.com) and manage or block cookies in your browser
        settings.
      </p>
      <p>
        <strong className="text-white">Third-party links.</strong> Articles
        may link to other websites. We are not responsible for the privacy
        practices of those sites.
      </p>
      <p>
        <strong className="text-white">Your choices.</strong> You can disable
        cookies in your browser, and you may contact us at{' '}
        <a
          href="mailto:2026bd.showkotmsh@gmail.com"
          className="text-red-500 transition hover:text-red-400"
        >
          2026bd.showkotmsh@gmail.com
        </a>{' '}
        with any privacy question.
      </p>
      <p>
        <strong className="text-white">Changes.</strong> We may update this
        policy; the date above shows the latest version.
      </p>
    </TrustPage>
  )
}
