import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/format';

// ------------------------------------------------------------------ Button ---

type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'ghost' | 'outline-light';
type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-forest-700 text-cream-50 hover:bg-forest-800 shadow-sm',
  secondary: 'bg-white text-forest-800 border border-forest-200 hover:bg-forest-50',
  gold: 'bg-gold-400 text-forest-950 hover:bg-gold-300 shadow-sm font-semibold',
  ghost: 'text-forest-700 hover:bg-forest-50',
  'outline-light': 'border border-cream-100/60 text-cream-50 hover:bg-cream-50/10',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-60';

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md') {
  return cn(BUTTON_BASE, VARIANTS[variant], SIZES[size]);
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cn(buttonClass(variant, size), className)} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(buttonClass(variant, size), className)}>
      {children}
    </Link>
  );
}

// ------------------------------------------------------------------- Badge ---

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
        className,
      )}
    >
      {children}
    </span>
  );
}

// --------------------------------------------------------------- Container ---

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn('container-page', className)}>{children}</div>;
}

// ---------------------------------------------------------- SectionHeading ---

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
}) {
  const centered = align === 'center';
  return (
    <div
      className={cn(
        'mb-10 flex flex-col gap-4',
        centered ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
      )}
    >
      <div className={cn('max-w-2xl', centered && 'mx-auto')}>
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
            {eyebrow}
          </p>
        )}
        <h2 className="heading-serif text-3xl text-forest-900 sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-base leading-7 text-forest-800/70">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

// ----------------------------------------------------------- PageHeader ------

export function PageHeader({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-forest-950">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-forest-950/80 to-forest-950" />
      <Container className="relative py-16 sm:py-20">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-300">{eyebrow}</p>
        <h1 className="heading-serif max-w-3xl text-4xl text-cream-50 sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-cream-200/80 sm:text-lg">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </Container>
      <div className="kente-rule" />
    </header>
  );
}

// ---------------------------------------------------------------- Notices ----

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-forest-200 bg-white/60 px-6 py-16 text-center">
      <p className="heading-serif text-xl text-forest-900">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-forest-800/70">{description}</p>
    </div>
  );
}

/** Shown when the API could not be reached and bundled demo data is on screen. */
export function OfflineNotice() {
  return (
    <div className="mb-8 flex items-start gap-3 rounded-xl border border-gold-200 bg-gold-50 px-4 py-3 text-sm text-gold-900">
      <span aria-hidden="true" className="mt-0.5 text-base">
        ⚑
      </span>
      <p>
        <strong className="font-semibold">Demo data.</strong> The Kootabkoonyit API is not reachable,
        so this page is showing the bundled sample content. Start the backend on{' '}
        <code className="rounded bg-gold-100 px-1 py-0.5 font-mono text-xs">localhost:5000</code> for
        live data.
      </p>
    </div>
  );
}
