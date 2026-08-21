import type { Metadata } from 'next';
import { PaymentPanel } from '@/components/membership/PaymentPanel';
import { TierCard } from '@/components/membership/TierCard';
import { Container, LinkButton, PageHeader, SectionHeading } from '@/components/ui';
import { POINT_ACTIVITIES, TIERS } from '@/lib/membership';

export const metadata: Metadata = {
  title: 'Membership',
  description:
    'Join Kootabkoonyit. Four membership tiers earned through contribution, and an annual fee of KES 1,200 that keeps the archive running.',
};

const FAQ = [
  {
    q: 'Does paying the fee move me up a tier?',
    a: 'No. Tiers are earned through contribution points only. The annual fee covers recording, transcription and hosting — it is support for the archive, not a way to buy status.',
  },
  {
    q: 'What counts as a contribution?',
    a: 'Writing an article, sharing a resource, recording an elder, translating existing material, or verifying and correcting entries already in the archive. Every accepted contribution is reviewed before points are awarded.',
  },
  {
    q: 'Can I join without paying?',
    a: 'Yes. Registration is free and gives you Bronze access to every public article and resource. The fee unlocks premium downloads and directly funds the fieldwork.',
  },
  {
    q: 'Who reviews contributions?',
    a: 'Gold and Platinum members, alongside the editorial team. Where a submission concerns a specific community, we seek confirmation from elders of that section before publishing.',
  },
];

export default function MembershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Membership"
        title="Recognition earned, not bought"
        description="Kootabkoonyit is built by the people who contribute to it. Four tiers mark the journey from new member to custodian of the archive."
        image="https://images.unsplash.com/photo-1523875194681-bedd468c58bf?w=1600&q=80"
      >
        <LinkButton href="/register" variant="gold" size="lg">
          Create a free account
        </LinkButton>
      </PageHeader>

      {/* ------------------------------------------------------------- Tiers */}
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="The four tiers"
          title="Membership tiers"
          description="Your tier is set automatically by your contribution points. Everything below Platinum is a step on the way there."
          align="center"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((tier) => (
            <TierCard key={tier.tier} tier={tier} />
          ))}
        </div>
      </Container>

      {/* ------------------------------------------------------------ Points */}
      <section className="bg-forest-50/60 py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr,1.1fr] lg:items-center">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
                How points work
              </p>
              <h2 className="heading-serif text-3xl text-forest-900 sm:text-4xl">
                Every contribution counts toward your standing
              </h2>
              <p className="mt-4 text-base leading-7 text-forest-800/75">
                Points are awarded once a contribution has been reviewed and accepted into the
                archive. Ten points takes you to Silver, fifty to Gold, and a hundred to Platinum
                and the featured contributor badge.
              </p>
              <div className="mt-7">
                <LinkButton href="/contributors" variant="secondary">
                  See the leaderboard →
                </LinkButton>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-card">
              <table className="w-full text-left">
                <caption className="sr-only">Contribution activities and the points awarded</caption>
                <thead>
                  <tr className="border-b border-forest-100 bg-cream-200/60">
                    <th scope="col" className="px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-forest-700/60">
                      Activity
                    </th>
                    <th scope="col" className="px-6 py-4 text-right text-xs font-bold uppercase tracking-[0.14em] text-forest-700/60">
                      Points
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {POINT_ACTIVITIES.map((activity) => (
                    <tr key={activity.action} className="border-b border-forest-50 last:border-0">
                      <td className="px-6 py-4 text-sm text-forest-800/85">{activity.action}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="inline-flex min-w-9 justify-center rounded-full bg-gold-100 px-2.5 py-1 text-sm font-semibold text-gold-800">
                          +{activity.points}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      {/* ----------------------------------------------------------- Payment */}
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="Support the archive"
          title="Annual membership"
          description="KES 1,200 a year funds the fieldwork, the transcription and the storage that keeps this material alive."
          align="center"
        />
        <div className="mx-auto max-w-5xl">
          <PaymentPanel />
        </div>
      </Container>

      {/* --------------------------------------------------------------- FAQ */}
      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="heading-serif mb-8 text-center text-2xl text-forest-900 sm:text-3xl">
              Questions members ask
            </h2>
            <div className="space-y-3">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-forest-100 bg-white px-6 py-5 shadow-card open:border-forest-200"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-forest-900">
                    {item.q}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-forest-600 transition group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-forest-800/75">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
