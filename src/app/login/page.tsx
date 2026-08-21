'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AuthShell, Field } from '@/components/auth/AuthShell';
import { useAppDispatch, useAppSelector } from '@/store';
import { clearError, login } from '@/store/authSlice';

const DEMO_ACCOUNT = { email: 'kiplagat@kootabkoonyit.org', password: 'Password123' };

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { status, error, user } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // A signed-in visitor has no business on this page.
  useEffect(() => {
    if (user) router.replace('/');
  }, [user, router]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) router.push('/');
  };

  const useDemo = () => {
    setEmail(DEMO_ACCOUNT.email);
    setPassword(DEMO_ACCOUNT.password);
  };

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in to Kootabkoonyit"
      subtitle="Pick up where you left off — your contributions, downloads and tier are waiting."
      image="https://images.unsplash.com/photo-1523920290228-4f321a939b4c?w=1400&q=80"
      quote={{
        text: 'A single hand cannot wash itself.',
        attribution: 'Kalenjin proverb',
      }}
      footer={
        <>
          New to the community?{' '}
          <Link href="/register" className="font-semibold text-forest-700 hover:text-forest-900">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-5">
        <Field
          id="email"
          label="Email address"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
          placeholder="you@example.com"
        />
        <Field
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          placeholder="••••••••"
        />

        {error && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full rounded-full bg-forest-700 px-6 py-3.5 text-sm font-semibold text-cream-50 transition hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'loading' ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      {/* Demo convenience — the seeded admin account. */}
      <div className="mt-6 rounded-xl border border-dashed border-forest-200 bg-cream-200/50 px-4 py-4">
        <p className="text-xs font-semibold text-forest-900">Demo account</p>
        <p className="mt-1 text-xs leading-5 text-forest-800/65">
          {DEMO_ACCOUNT.email} · {DEMO_ACCOUNT.password}
        </p>
        <button
          type="button"
          onClick={useDemo}
          className="mt-2.5 text-xs font-semibold text-forest-700 underline underline-offset-2 hover:text-forest-900"
        >
          Fill in the demo credentials
        </button>
      </div>
    </AuthShell>
  );
}
