'use client';

import { useState } from 'react';
import { cn, formatNumber } from '@/lib/format';
import { MEMBERSHIP_FEE_KES } from '@/lib/membership';

type Method = 'mpesa' | 'card';
type Status = 'idle' | 'sending' | 'sent';

/**
 * Demo payment UI. No payment provider is wired up — submitting simulates the
 * M-Pesa STK push so stakeholders can see the intended flow.
 */
export function PaymentPanel() {
  const [method, setMethod] = useState<Method>('mpesa');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (method === 'mpesa') {
      // Accepts 07xxxxxxxx, 01xxxxxxxx or +2547xxxxxxxx.
      const normalised = phone.replace(/[\s-]/g, '');
      if (!/^(?:\+?254|0)(?:1|7)\d{8}$/.test(normalised)) {
        setError('Enter a valid Kenyan mobile number, for example 0712 345 678.');
        return;
      }
    }

    setStatus('sending');
    window.setTimeout(() => setStatus('sent'), 1400);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-forest-100 bg-white shadow-card">
      <div className="border-b border-forest-100 bg-forest-50/60 px-8 py-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">
              Annual membership
            </p>
            <p className="heading-serif mt-1 text-3xl text-forest-900">
              KES {formatNumber(MEMBERSHIP_FEE_KES)}
              <span className="ml-2 text-base font-normal text-forest-800/55">/ year</span>
            </p>
          </div>
          <span className="rounded-full border border-gold-300 bg-gold-100 px-3.5 py-1.5 text-xs font-semibold text-gold-800">
            Demo payment — nothing is charged
          </span>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.1fr,0.9fr]">
        <form onSubmit={submit} className="p-8">
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-forest-900">Payment method</legend>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  { id: 'mpesa', label: 'M-Pesa', hint: 'Paybill 400200' },
                  { id: 'card', label: 'Card', hint: 'Visa / Mastercard' },
                ] as const
              ).map((option) => (
                <label
                  key={option.id}
                  className={cn(
                    'cursor-pointer rounded-xl border px-4 py-3.5 transition',
                    method === option.id
                      ? 'border-forest-600 bg-forest-50 ring-1 ring-forest-300'
                      : 'border-forest-200 hover:border-forest-300',
                  )}
                >
                  <input
                    type="radio"
                    name="method"
                    value={option.id}
                    checked={method === option.id}
                    onChange={() => {
                      setMethod(option.id);
                      setStatus('idle');
                      setError(null);
                    }}
                    className="sr-only"
                  />
                  <span className="block text-sm font-semibold text-forest-900">{option.label}</span>
                  <span className="mt-0.5 block text-xs text-forest-800/60">{option.hint}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {method === 'mpesa' ? (
            <div className="mt-6">
              <label htmlFor="mpesa-phone" className="block text-sm font-semibold text-forest-900">
                M-Pesa phone number
              </label>
              <input
                id="mpesa-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setStatus('idle');
                }}
                placeholder="0712 345 678"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'mpesa-error' : 'mpesa-hint'}
                className="mt-2 w-full rounded-xl border border-forest-200 px-4 py-3 text-sm text-forest-900 placeholder:text-forest-800/35 focus:border-forest-400"
              />
              <p id="mpesa-hint" className="mt-2 text-xs text-forest-800/55">
                You will receive an STK push on this number. Enter your M-Pesa PIN to confirm.
              </p>
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-dashed border-forest-200 bg-cream-200/50 px-5 py-8 text-center">
              <p className="text-sm font-semibold text-forest-900">Card payments coming soon</p>
              <p className="mx-auto mt-1.5 max-w-xs text-xs leading-5 text-forest-800/65">
                For this demo, M-Pesa is the only method with a simulated flow.
              </p>
            </div>
          )}

          {error && (
            <p id="mpesa-error" role="alert" className="mt-4 text-sm text-red-700">
              {error}
            </p>
          )}

          {status === 'sent' && (
            <div role="status" className="mt-5 rounded-xl border border-forest-200 bg-forest-50 p-4">
              <p className="text-sm font-semibold text-forest-900">
                ✓ Request sent to {phone || 'your phone'}
              </p>
              <p className="mt-1 text-xs leading-5 text-forest-800/70">
                In the live platform an M-Pesa prompt would appear on the handset. This demo stops
                here — no payment is processed and no money moves.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={method === 'card' || status === 'sending'}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-700 px-6 py-3.5 text-sm font-semibold text-cream-50 transition hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === 'sending'
              ? 'Sending request…'
              : `Pay via M-Pesa · KES ${formatNumber(MEMBERSHIP_FEE_KES)}`}
          </button>

          <p className="mt-3 text-center text-xs text-forest-800/50">
            Membership runs for 12 months and supports recording, transcription and hosting costs.
          </p>
        </form>

        {/* Right column: what the fee pays for */}
        <aside className="border-t border-forest-100 bg-cream-200/40 p-8 lg:border-l lg:border-t-0">
          <h3 className="heading-serif text-lg text-forest-900">What your fee supports</h3>
          <ul className="mt-5 space-y-4">
            {[
              {
                title: 'Field recording',
                body: 'Travel and equipment to record elders across seven counties.',
              },
              {
                title: 'Transcription & translation',
                body: 'Paid work for fluent speakers turning audio into searchable text.',
              },
              {
                title: 'Hosting & preservation',
                body: 'Storage, backups and long-term custody of the archive.',
              },
              {
                title: 'Free classroom material',
                body: 'Readers and dictionaries licensed free for Kenyan schools.',
              },
            ].map((item) => (
              <li key={item.title} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                />
                <div>
                  <p className="text-sm font-semibold text-forest-900">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-5 text-forest-800/70">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-7 rounded-xl border border-forest-100 bg-white p-4">
            <p className="text-xs leading-5 text-forest-800/70">
              Paying the fee does not buy a tier. Tiers are earned through contribution points —
              membership keeps the archive running.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
