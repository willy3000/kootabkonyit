import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ResourceCard } from '@/components/library/ResourceCard';
import { TypeFilter } from '@/components/library/TypeFilter';
import { Container, EmptyState, LinkButton, OfflineNotice, PageHeader } from '@/components/ui';
import { getResources } from '@/lib/content';
import { formatNumber } from '@/lib/format';

export const metadata: Metadata = {
  title: 'Digital Library',
  description:
    'Dictionaries, recorded songs, oral history transcripts, research papers and genealogy tools for the Kalenjin community.',
};

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const type = params.type ?? 'All';

  const { data: resources, meta, offline } = await getResources({ type });
  const totalDownloads = resources.reduce((sum, r) => sum + r.downloads, 0);

  return (
    <>
      <PageHeader
        eyebrow="Digital Library"
        title="The community reference shelf"
        description="Everything the archive has gathered so far, free to members: dictionaries, recordings, transcripts, research and the tools to trace your own line."
        image="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1600&q=80"
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {[
            { label: 'Resources', value: formatNumber(meta.total) },
            { label: 'Formats', value: formatNumber(meta.types.length) },
            { label: 'Downloads', value: formatNumber(totalDownloads) },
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

        <div className="mb-10">
          <Suspense fallback={<div className="h-10" />}>
            <TypeFilter types={meta.types} active={type} />
          </Suspense>
        </div>

        {resources.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <ResourceCard key={resource._id} resource={resource} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No resources of that type yet"
            description="This part of the shelf is still being filled. Try another format, or contribute something you hold."
          />
        )}

        {/* -------------------------------------------------- Contribute CTA */}
        <section className="mt-16 grid items-center gap-10 rounded-3xl border border-forest-100 bg-white p-8 shadow-card lg:grid-cols-2 lg:p-12">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
              Grow the shelf
            </p>
            <h2 className="heading-serif text-2xl text-forest-900 sm:text-3xl">
              Every recording you share becomes part of the record
            </h2>
            <p className="mt-4 text-base leading-7 text-forest-800/75">
              We are actively looking for elder interviews, family photographs, ceremonial
              recordings, hand-written notebooks and any material documenting Kalenjin life before
              1980. Members earn contribution points for everything accepted into the archive.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/register">Become a contributor</LinkButton>
              <LinkButton href="/membership" variant="secondary">
                See how points work
              </LinkButton>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1568667256549-094345857637?w=1000&q=80"
              alt="Archive boxes and documents"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </section>
      </Container>
    </>
  );
}
