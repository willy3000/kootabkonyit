'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { logout } from '@/store/authSlice';
import { TIER_STYLES, cn, initials } from '@/lib/format';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/library', label: 'Library' },
  { href: '/membership', label: 'Membership' },
  { href: '/contributors', label: 'Contributors' },
  { href: '/about', label: 'About' },
];

export function Navbar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { user, initialised } = useAppSelector((state) => state.auth);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition duration-300',
        scrolled
          ? 'border-forest-100 bg-cream-50/95 shadow-sm backdrop-blur'
          : 'border-transparent bg-cream-50',
      )}
    >
      <nav className="container-page flex h-20 items-center justify-between gap-4 py-3">
        <Link href="/" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 font-serif text-lg font-bold text-gold-300 transition group-hover:bg-forest-700"
          >
            K
          </span>
          <span className="flex flex-col leading-tight">
            <span className="heading-serif text-lg text-forest-900">Kootabkoonyit</span>
            <span className="hidden text-[0.65rem] font-medium uppercase tracking-[0.16em] text-forest-700/60 sm:block">
              Kalenjin Heritage Hub
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'relative rounded-full px-3.5 py-2 text-sm font-medium transition',
                  isActive(link.href)
                    ? 'text-forest-900'
                    : 'text-forest-800/70 hover:bg-forest-50 hover:text-forest-900',
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gold-400" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop auth area */}
        <div className="hidden items-center gap-2 lg:flex">
          {!initialised ? (
            <div className="h-9 w-36 animate-pulse rounded-full bg-forest-50" />
          ) : user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5 rounded-full border border-forest-100 bg-white py-1 pl-1 pr-3.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-700 text-xs font-semibold text-cream-50">
                  {initials(user.name)}
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-xs font-semibold text-forest-900">
                    {user.name.split(' ')[0]}
                  </span>
                  <span className="text-[0.65rem] font-medium uppercase tracking-wider text-forest-700/60">
                    {TIER_STYLES[user.membershipTier].label} · {user.contributionPoints} pts
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => dispatch(logout())}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-forest-800/70 transition hover:bg-forest-50 hover:text-forest-900"
              >
                Log out
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-4 py-2 text-sm font-medium text-forest-800 transition hover:bg-forest-50"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-forest-700 px-5 py-2.5 text-sm font-medium text-cream-50 transition hover:bg-forest-800"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-forest-100 bg-white text-forest-800 lg:hidden"
        >
          <span className="relative block h-4 w-5" aria-hidden="true">
            <span
              className={cn(
                'absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300',
                open ? 'top-1.5 rotate-45' : 'top-0',
              )}
            />
            <span
              className={cn(
                'absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition-all duration-200',
                open && 'opacity-0',
              )}
            />
            <span
              className={cn(
                'absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300',
                open ? 'top-1.5 -rotate-45' : 'top-3',
              )}
            />
          </span>
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={cn(
          'overflow-hidden border-t border-forest-100 bg-cream-50 transition-[max-height] duration-300 lg:hidden',
          open ? 'max-h-[32rem]' : 'max-h-0 border-t-0',
        )}
      >
        <ul className="container-page flex flex-col py-3">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'block rounded-lg px-3 py-3 text-base font-medium transition',
                  isActive(link.href)
                    ? 'bg-forest-50 text-forest-900'
                    : 'text-forest-800/80 hover:bg-forest-50',
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="container-page flex flex-col gap-2 border-t border-forest-100 py-4">
          {user ? (
            <>
              <p className="px-3 text-sm text-forest-800/70">
                Signed in as <strong className="font-semibold text-forest-900">{user.name}</strong>
              </p>
              <button
                type="button"
                onClick={() => dispatch(logout())}
                className="rounded-full border border-forest-200 px-5 py-2.5 text-sm font-medium text-forest-800"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full border border-forest-200 px-5 py-2.5 text-center text-sm font-medium text-forest-800"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-forest-700 px-5 py-2.5 text-center text-sm font-medium text-cream-50"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
