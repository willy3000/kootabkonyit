import Link from 'next/link';

const QUICK_LINKS = [
  { href: '/blogs', label: 'Articles & Stories' },
  { href: '/library', label: 'Digital Library' },
  { href: '/membership', label: 'Become a Member' },
  { href: '/contributors', label: 'Contributor Leaderboard' },
  { href: '/about', label: 'About the Project' },
];

const SOCIALS = [
  { label: 'Facebook', href: 'https://facebook.com', glyph: 'f' },
  { label: 'X', href: 'https://x.com', glyph: '𝕏' },
  { label: 'Instagram', href: 'https://instagram.com', glyph: '◎' },
  { label: 'YouTube', href: 'https://youtube.com', glyph: '▶' },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-forest-950 text-cream-200/70">
      <div className="kente-rule" />
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="mb-4 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 font-serif text-lg font-bold text-gold-300"
            >
              K
            </span>
            <span className="heading-serif text-lg text-cream-50">Kootabkoonyit</span>
          </div>
          <p className="text-sm leading-6">
            A community-built digital archive preserving Kalenjin culture, language, heritage and
            history — gathered from elders, researchers and members across the Rift Valley and the
            diaspora.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-gold-300">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-cream-50">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-gold-300">
            Contact
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>Kericho Heritage Centre</li>
            <li>Off Moi Highway, Kericho, Kenya</li>
            <li>
              <a href="mailto:hello@kootabkoonyit.org" className="transition hover:text-cream-50">
                hello@kootabkoonyit.org
              </a>
            </li>
            <li>
              <a href="tel:+254700123456" className="transition hover:text-cream-50">
                +254 700 123 456
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-gold-300">
            Follow the Work
          </h3>
          <div className="mb-6 flex gap-2.5">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-200/20 text-sm transition hover:border-gold-300 hover:text-gold-300"
              >
                <span aria-hidden="true">{social.glyph}</span>
              </a>
            ))}
          </div>
          <p className="text-sm leading-6">
            Have a story, a recording or a photograph? We would like to archive it.
          </p>
          <Link
            href="/membership"
            className="mt-3 inline-flex rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-forest-950 transition hover:bg-gold-300"
          >
            Join the community
          </Link>
        </div>
      </div>

      <div className="border-t border-cream-200/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="font-serif text-sm italic text-cream-200/60">
            &ldquo;Preserving the wisdom of our ancestors for future generations.&rdquo;
          </p>
          <p className="text-xs text-cream-200/50">
            © {new Date().getFullYear()} Kootabkoonyit. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
