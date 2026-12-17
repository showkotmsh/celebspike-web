import Link from 'next/link'

export default function TrustPage({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <header className="border-b border-white/[0.07] bg-black/95">
        <div className="mx-auto flex max-w-4xl items-center px-6 py-5">
          <Link href="/">
            <img
              src="/celebspike-logo.png"
              alt="Celebspike"
              className="w-[180px]"
            />
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-3xl font-bold lg:text-4xl">{title}</h1>
        <div className="mt-8 space-y-5 leading-8 text-zinc-300">
          {children}
        </div>
      </article>

      <footer className="border-t border-white/[0.08] bg-black">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 px-6 py-10">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-400">
            <Link href="/about" className="transition hover:text-white">
              About
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
            <Link
              href="/privacy-policy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="transition hover:text-white">
              Disclaimer
            </Link>
          </nav>
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Celebspike. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
