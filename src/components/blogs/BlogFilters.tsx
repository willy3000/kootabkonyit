'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/format';

/** Search box. Submitting resets pagination back to page 1. */
export function BlogSearch({ initial = '' }: { initial?: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const [term, setTerm] = useState(initial);

  // Keep the field in step when the user navigates back or clears a filter.
  useEffect(() => setTerm(initial), [initial]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next = new URLSearchParams(params.toString());
    if (term.trim()) next.set('search', term.trim());
    else next.delete('search');
    next.delete('page');
    router.push(`/blogs?${next.toString()}`);
  };

  return (
    <form onSubmit={submit} role="search" className="relative">
      <label htmlFor="blog-search" className="sr-only">
        Search articles
      </label>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-forest-700/40"
      >
        ⌕
      </span>
      <input
        id="blog-search"
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search articles, topics or tags…"
        className="w-full rounded-full border border-forest-200 bg-white py-3.5 pl-11 pr-28 text-sm text-forest-900 placeholder:text-forest-800/40 focus:border-forest-400"
      />
      <button
        type="submit"
        className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-medium text-cream-50 transition hover:bg-forest-800"
      >
        Search
      </button>
    </form>
  );
}

/** Horizontally scrollable category chips. */
export function CategoryFilter({
  categories,
  active,
}: {
  categories: { name: string; count: number }[];
  active: string;
}) {
  const router = useRouter();
  const params = useSearchParams();

  const select = (name: string) => {
    const next = new URLSearchParams(params.toString());
    if (name === 'All') next.delete('category');
    else next.set('category', name);
    next.delete('page');
    router.push(`/blogs?${next.toString()}`);
  };

  const total = categories.reduce((sum, c) => sum + c.count, 0);
  const options = [{ name: 'All', count: total }, ...categories];

  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {options.map((option) => {
        const selected = option.name === active;
        return (
          <button
            key={option.name}
            type="button"
            onClick={() => select(option.name)}
            aria-pressed={selected}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition',
              selected
                ? 'border-forest-700 bg-forest-700 text-cream-50'
                : 'border-forest-200 bg-white text-forest-800/80 hover:border-forest-300 hover:bg-forest-50',
            )}
          >
            {option.name}
            <span className={cn('ml-1.5 text-xs', selected ? 'text-cream-200/70' : 'text-forest-800/45')}>
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Page links that preserve the current search and category filters. */
export function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  const params = useSearchParams();
  if (totalPages <= 1) return null;

  const hrefFor = (target: number) => {
    const next = new URLSearchParams(params.toString());
    if (target <= 1) next.delete('page');
    else next.set('page', String(target));
    const qs = next.toString();
    return qs ? `/blogs?${qs}` : '/blogs';
  };

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-2">
      <PageLink href={hrefFor(page - 1)} disabled={page === 1} label="Previous page">
        ←
      </PageLink>

      {pages.map((n) => (
        <PageLink key={n} href={hrefFor(n)} current={n === page} label={`Page ${n}`}>
          {n}
        </PageLink>
      ))}

      <PageLink href={hrefFor(page + 1)} disabled={page === totalPages} label="Next page">
        →
      </PageLink>
    </nav>
  );
}

function PageLink({
  href,
  children,
  current,
  disabled,
  label,
}: {
  href: string;
  children: React.ReactNode;
  current?: boolean;
  disabled?: boolean;
  label: string;
}) {
  const base =
    'flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-sm font-medium transition';

  if (disabled) {
    return (
      <span
        aria-disabled="true"
        aria-label={label}
        className={cn(base, 'cursor-not-allowed border-forest-100 text-forest-800/30')}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      aria-label={label}
      aria-current={current ? 'page' : undefined}
      className={cn(
        base,
        current
          ? 'border-forest-700 bg-forest-700 text-cream-50'
          : 'border-forest-200 bg-white text-forest-800/80 hover:border-forest-300 hover:bg-forest-50',
      )}
    >
      {children}
    </a>
  );
}
