import Link from 'next/link';
import { Hero } from '@/components/home/Hero';
import { CulturalHighlights } from '@/components/home/CulturalHighlights';
import { Statistics } from '@/components/home/Statistics';
import { BlogCard } from '@/components/blogs/BlogCard';
import { TierCard } from '@/components/membership/TierCard';
import { Container, LinkButton, SectionHeading } from '@/components/ui';
import { TIERS } from '@/lib/membership';
import { getBlogs, getContributors } from '@/lib/content';
import { formatNumber } from '@/lib/format';

export default async function HomePage() {
  const [{ data: articles }, { meta: stats }] = await Promise.all([
    getBlogs({ limit: 3 }),
    getContributors(4),
  ]);

  return (
    <>
      <Hero />

      {/* ---------------------------------------------------- Featured articles */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="From the archive"
            title="Featured Articles"
            description="Long-form writing from members, elders and researchers documenting Kalenjin life past and present."
            action={
              <LinkButton href="/blogs" variant="secondary">
                Browse all articles →
              </LinkButton>
            }
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <BlogCard key={article._id} blog={article} />
            ))}
          </div>
        </Container>
      </section>

      <CulturalHighlights />

      {/* ------------------------------------------------------------ Library */}
      <section className="bg-forest-50/60 py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80"
                  alt="Shelves of books and archive material"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden w-52 rounded-2xl border border-forest-100 bg-white p-5 shadow-card-hover sm:block">
                <p className="heading-serif text-3xl text-forest-800">12,000+</p>
                <p className="mt-1 text-xs leading-5 text-forest-800/70">
                  dictionary entries across Nandi and Kipsigis
                </p>
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
                The digital library
              </p>
              <h2 className="heading-serif text-3xl text-forest-900 sm:text-4xl">
                A reference shelf the community owns
              </h2>
              <p className="mt-4 text-base leading-7 text-forest-800/75">
                Dictionaries, recorded songs, transcribed elder interviews, research papers and
                genealogy tools — gathered in one place, free to members and licensed for use in
                Kenyan classrooms.
              </p>

              <ul className="mt-7 space-y-3.5">
                {[
                  'English–Kalenjin dictionary with dialect notes',
                  'Sixty-eight folktales recorded in Kalenjin with translations',
                  'Transcribed interviews with 60 elders born 1928–1952',
                  'Printable genealogy charts for mapping your oret',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-forest-800/85">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <LinkButton href="/library" size="lg">
                  Explore Library
                </LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* --------------------------------------------------------- Membership */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Membership"
            title="Grow with the community"
            description="Every contribution earns points, and points move you up the tiers. Recognition here is earned by what you add to the archive."
            align="center"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TIERS.map((tier) => (
              <TierCard key={tier.tier} tier={tier} compact />
            ))}
          </div>

          <div className="mt-10 text-center">
            <LinkButton href="/membership" size="lg">
              Compare all benefits
            </LinkButton>
          </div>
        </Container>
      </section>

      <Statistics
        stats={[
          {
            value: 120,
            label: 'Articles',
            caption: `${formatNumber(stats.totalArticles)} published so far in this demo archive`,
          },
          { value: 850, label: 'Members', caption: 'Across Kenya and the diaspora' },
          {
            value: 75,
            label: 'Resources',
            caption: `${formatNumber(stats.totalResources)} available to download today`,
          },
          {
            value: 12,
            label: 'Contributors',
            caption: `${formatNumber(stats.totalContributors)} members currently ranked`,
          },
        ]}
      />

      {/* ------------------------------------------------------------- Closing */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="relative isolate overflow-hidden rounded-3xl bg-forest-900 px-8 py-16 text-center sm:px-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1400&q=80"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 -z-10 bg-forest-950/60" />

            <h2 className="heading-serif mx-auto max-w-2xl text-3xl text-cream-50 sm:text-4xl">
              The wisdom of the ancestors is only preserved if someone writes it down
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-cream-200/80">
              Join Kootabkoonyit as a member, contribute what your family holds, and help build the
              record our grandchildren will read.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <LinkButton href="/register" variant="gold" size="lg">
                Join Community
              </LinkButton>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-cream-100/40 px-7 py-3.5 text-base font-medium text-cream-50 transition hover:bg-cream-50/10"
              >
                Read our mission
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
