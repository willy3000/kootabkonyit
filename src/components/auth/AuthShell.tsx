import Link from 'next/link';
import type { ReactNode } from 'react';

/** Split-screen wrapper shared by the login and register pages. */
export function AuthShell({
  eyebrow,
  title,
  subtitle,
  image,
  quote,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  quote: { text: string; attribution: string };
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100vh-5rem)] lg:grid-cols-2">
      {/* Form column */}
      <div className="flex items-center justify-center px-4 py-14 sm:px-8 lg:px-12">
        <div className="w-full max-w-md">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
            {eyebrow}
          </p>
          <h1 className="heading-serif text-3xl text-forest-900 sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm leading-6 text-forest-800/70">{subtitle}</p>

          <div className="mt-8">{children}</div>

          <p className="mt-8 text-center text-sm text-forest-800/70">{footer}</p>

          <p className="mt-6 text-center text-xs text-forest-800/45">
            By continuing you agree to contribute in good faith and to respect the communities whose
            knowledge this archive holds.
          </p>
        </div>
      </div>

      {/* Imagery column */}
      <div className="relative isolate hidden overflow-hidden bg-forest-950 lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/60 to-forest-950/25" />

        <div className="relative flex h-full flex-col justify-end p-12">
          <Link
            href="/"
            className="mb-auto inline-flex items-center gap-3 text-cream-50 transition hover:text-gold-300"
          >
            <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 font-serif text-lg font-bold text-gold-300"
            >
              K
            </span>
            <span className="heading-serif text-lg">Kootabkoonyit</span>
          </Link>

          <blockquote className="max-w-md">
            <p className="heading-serif text-2xl leading-snug text-cream-50">
              &ldquo;{quote.text}&rdquo;
            </p>
            <footer className="mt-4 text-sm text-cream-200/60">— {quote.attribution}</footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
}

/** Labelled text input with inline error support. */
export function Field({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  autoComplete,
  hint,
  required = true,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  hint?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-forest-900">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="mt-2 w-full rounded-xl border border-forest-200 bg-white px-4 py-3 text-sm text-forest-900 placeholder:text-forest-800/35 focus:border-forest-400"
      />
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-forest-800/55">
          {hint}
        </p>
      )}
    </div>
  );
}
