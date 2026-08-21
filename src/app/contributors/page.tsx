import type { Metadata } from 'next';
import { Badge, Container, LinkButton, OfflineNotice, PageHeader } from '@/components/ui';
import { getContributors } from '@/lib/content';
import { TIER_STYLES, cn, formatNumber, initials } from '@/lib/format';
import type { Contributor } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Contributors',
  description:
    'The members building the Kootabkoonyit archive, ranked by the contribution points they have earned.',
};

const MEDALS = ['🥇', '🥈', '🥉'];

export default async function ContributorsPage() {
  const { data: contributors, meta, offline } = await getContributors(20);
  const [first, second, third] = contributors;
  const podium = [second, first, third].filter(Boolean) as Contributor[];
  const rest = contributors.slice(3);

  return (
    <>
      <PageHeader
        eyebrow="Contributors"
        title="The people building this archive"
        description="Every article, recording and correction here was contributed by a member. Points are earned, reviewed and ranked — this is who is doing the work."
        image="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=1600&q=80"
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {[
            { label: 'Contributors', value: formatNumber(meta.totalContributors) },
            { label: 'Articles', value: formatNumber(meta.totalArticles) },
            { label: 'Resources', value: formatNumber(meta.totalResources) },
            { label: 'Points earned', value: formatNumber(meta.totalPoints) },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-xs uppercase tracking-[0.14em] text-cream-200/50">
                {stat.label}
              </dt>
              <dd className="heading-serif mt-1 text-2xl text-gold-300">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <Container className="py-14 sm:py-16">
        {offline && <OfflineNotice />}

        {/* ---------------------------------------------------------- Podium */}
        {podium.length === 3 && (
          <section className="mb-16">
            <h2 className="heading-serif mb-8 text-center text-2xl text-forest-900">
              Top contributors
            </h2>
            <div className="grid items-end gap-5 sm:grid-cols-3">
              {podium.map((person) => {
                const isFirst = person.rank === 1;
                const style = TIER_STYLES[person.membershipTier];
                return (
                  <article
                    key={person._id}
                    className={cn(
                      'card-surface flex flex-col items-center p-7 text-center',
                      isFirst && 'border-gold-300 ring-2 ring-gold-200 sm:-mt-6 sm:pb-10',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn('mb-3', isFirst ? 'text-4xl' : 'text-3xl')}
                    >
                      {MEDALS[person.rank - 1]}
                    </span>

                    <span
                      className={cn(
                        'flex items-center justify-center rounded-full bg-forest-700 font-semibold text-cream-50 ring-4',
                        style.ring,
                        isFirst ? 'h-20 w-20 text-xl' : 'h-16 w-16 text-base',
                      )}
                    >
                      {initials(person.name)}
                    </span>

                    <h3 className="heading-serif mt-4 text-lg text-forest-900">{person.name}</h3>
                    <p className="mt-1 text-xs text-forest-800/60">{person.county}</p>

                    <Badge className={cn('mt-3 border', style.chip)}>{style.label}</Badge>

                    <p className="heading-serif mt-5 text-3xl text-forest-800">
                      {formatNumber(person.contributionPoints)}
                    </p>
                    <p className="text-xs uppercase tracking-[0.14em] text-forest-700/50">points</p>

                    <p className="mt-4 text-xs leading-5 text-forest-800/60">
                      {person.articlesContributed} articles · {person.resourcesShared} resources
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ------------------------------------------------------ Leaderboard */}
        <section>
          <h2 className="heading-serif mb-6 text-2xl text-forest-900">Full leaderboard</h2>

          <div className="overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[46rem] text-left">
                <caption className="sr-only">
                  Kootabkoonyit contributors ranked by contribution points
                </caption>
                <thead>
                  <tr className="border-b border-forest-100 bg-cream-200/60 text-xs font-bold uppercase tracking-[0.14em] text-forest-700/60">
                    <th scope="col" className="px-6 py-4">
                      Rank
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Member
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Tier
                    </th>
                    <th scope="col" className="px-6 py-4 text-right">
                      Points
                    </th>
                    <th scope="col" className="px-6 py-4 text-right">
                      Articles
                    </th>
                    <th scope="col" className="px-6 py-4 text-right">
                      Resources
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rest.map((person) => {
                    const style = TIER_STYLES[person.membershipTier];
                    return (
                      <tr
                        key={person._id}
                        className="border-b border-forest-50 transition last:border-0 hover:bg-forest-50/50"
                      >
                        <td className="px-6 py-4">
                          <span className="text-sm font-semibold text-forest-800/50">
                            {person.rank}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-100 text-xs font-semibold text-forest-800 ring-2',
                                style.ring,
                              )}
                            >
                              {initials(person.name)}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-forest-900">
                                {person.name}
                              </p>
                              <p className="truncate text-xs text-forest-800/55">
                                {person.county || 'Kenya'}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge className={cn('border', style.chip)}>{style.label}</Badge>
                        </td>
                        <td className="px-6 py-4 text-right text-sm font-semibold text-forest-900">
                          {formatNumber(person.contributionPoints)}
                        </td>
                        <td className="px-6 py-4 text-right text-sm text-forest-800/70">
                          {person.articlesContributed}
                        </td>
                        <td className="px-6 py-4 text-right text-sm text-forest-800/70">
                          {person.resourcesShared}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- CTA */}
        <section className="mt-16 rounded-3xl bg-forest-900 px-8 py-14 text-center sm:px-16">
          <h2 className="heading-serif mx-auto max-w-2xl text-2xl text-cream-50 sm:text-3xl">
            There is room on this list for you
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-cream-200/75">
            Ten points is one accepted article, or two shared resources. Most members reach Silver
            within their first month.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <LinkButton href="/register" variant="gold" size="lg">
              Start contributing
            </LinkButton>
            <LinkButton href="/membership" variant="outline-light" size="lg">
              How points work
            </LinkButton>
          </div>
        </section>
      </Container>
    </>
  );
}
