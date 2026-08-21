'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { AuthShell, Field } from '@/components/auth/AuthShell';
import { useAppDispatch, useAppSelector } from '@/store';
import { clearError, register } from '@/store/authSlice';
import { cn } from '@/lib/format';

/** Cheap strength signal — length plus variety, enough to guide without being strict. */
function passwordStrength(password: string): { score: 0 | 1 | 2 | 3; label: string } {
  if (password.length < 8) return { score: 0, label: 'Too short' };
  const variety =
    Number(/[a-z]/.test(password)) +
    Number(/[A-Z]/.test(password)) +
    Number(/\d/.test(password)) +
    Number(/[^\w\s]/.test(password));
  if (variety >= 3 && password.length >= 12) return { score: 3, label: 'Strong' };
  if (variety >= 2) return { score: 2, label: 'Good' };
  return { score: 1, label: 'Weak' };
}

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { status, error, user } = useAppSelector((state) => state.auth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (user) router.replace('/');
  }, [user, router]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const strength = useMemo(() => passwordStrength(password), [password]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLocalError(null);

    if (password.length < 8) {
      setLocalError('Choose a password of at least 8 characters.');
      return;
    }

    const result = await dispatch(register({ name: name.trim(), email: email.trim(), password }));
    if (register.fulfilled.match(result)) router.push('/');
  };

  const message = localError ?? error;

  return (
    <AuthShell
      eyebrow="Join the community"
      title="Create your account"
      subtitle="Registration is free. You start at Bronze with access to every public article and resource in the archive."
      image="https://images.unsplash.com/photo-1502904550040-7534597429ae?w=1400&q=80"
      quote={{
        text: 'The wisdom of the ancestors is only preserved if someone writes it down.',
        attribution: 'Kootabkoonyit',
      }}
      footer={
        <>
          Already a member?{' '}
          <Link href="/login" className="font-semibold text-forest-700 hover:text-forest-900">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-5">
        <Field
          id="name"
          label="Full name"
          value={name}
          onChange={setName}
          autoComplete="name"
          placeholder="Chepkoech Jerotich"
        />
        <Field
          id="email"
          label="Email address"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
          placeholder="you@example.com"
        />

        <div>
          <Field
            id="password"
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            placeholder="At least 8 characters"
          />

          {password.length > 0 && (
            <div className="mt-2.5 flex items-center gap-3">
              <div className="flex flex-1 gap-1" aria-hidden="true">
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={cn(
                      'h-1 flex-1 rounded-full transition',
                      strength.score >= step
                        ? step === 3
                          ? 'bg-forest-600'
                          : step === 2
                            ? 'bg-gold-400'
                            : 'bg-bark-400'
                        : 'bg-forest-100',
                    )}
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-forest-800/60">{strength.label}</span>
            </div>
          )}
        </div>

        {message && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full rounded-full bg-forest-700 px-6 py-3.5 text-sm font-semibold text-cream-50 transition hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'loading' ? 'Creating your account…' : 'Create account'}
        </button>
      </form>

      <ul className="mt-6 space-y-2.5">
        {[
          'Read every public article and story',
          'Download Bronze-tier library resources',
          'Earn points and climb to Silver, Gold and Platinum',
        ].map((benefit) => (
          <li key={benefit} className="flex gap-2.5 text-sm leading-6 text-forest-800/75">
            <span aria-hidden="true" className="mt-0.5 text-forest-500">
              ✓
            </span>
            {benefit}
          </li>
        ))}
      </ul>
    </AuthShell>
  );
}
