import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BlogCard, FeaturedBlogCard } from '@/components/blogs/BlogCard';
import { BlogSearch, CategoryFilter, Pagination } from '@/components/blogs/BlogFilters';
import { Container, EmptyState, OfflineNotice, PageHeader } from '@/components/ui';
import { getBlogs, getCategoryCounts } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Articles & Stories',
  description:
    'Long-form writing on Kalenjin history, language, folklore, agriculture, athletics and community life.',
};

const PAGE_SIZE = 6;

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string; search?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? 1) || 1);
  const category = params.category ?? 'All';
  const search = params.search ?? '';

  const isFiltered = category !== 'All' || Boolean(search);

  const [{ data: blogs, meta, offline }, categories, featuredResult] = await Promise.all([
    getBlogs({ page, limit: PAGE_SIZE, category, search }),
    getCategoryCounts(),
    // The featured slot is only shown on an unfiltered first page.
    getBlogs({ limit: 1, featured: true }),
  ]);

  const featured = !isFiltered && page === 1 ? featuredResult.data[0] : undefined;
  const grid = featured ? blogs.filter((b) => b._id !== featured._id) : blogs;

  return (
    <>
      <PageHeader
        eyebrow="Articles & Stories"
        title="The written record"
        description="Members, elders and researchers documenting Kalenjin life — from migration narratives and proverbs to tea farming and the making of champions."
        image="https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=1600&q=80"
      />

      <Container className="py-14 sm:py-16">
        {offline && <OfflineNotice />}

        <div className="mb-10 flex flex-col gap-6">
          <div className="max-w-2xl">
            <Suspense fallback={<div className="h-14 rounded-full bg-white" />}>
              <BlogSearch initial={search} />
            </Suspense>
          </div>
          <Suspense fallback={<div className="h-10" />}>
            <CategoryFilter categories={categories} active={category} />
          </Suspense>
        </div>

        {/* Result summary tells the user exactly what they are looking at. */}
        <p className="mb-8 text-sm text-forest-800/65">
          {meta.total === 0
            ? 'No articles match your filters'
            : `Showing ${grid.length + (featured ? 1 : 0)} of ${meta.total} article${
                meta.total === 1 ? '' : 's'
              }`}
          {search && (
            <>
              {' '}
              for <strong className="font-semibold text-forest-900">&ldquo;{search}&rdquo;</strong>
            </>
          )}
          {category !== 'All' && (
            <>
              {' '}
              in <strong className="font-semibold text-forest-900">{category}</strong>
            </>
          )}
        </p>

        {featured && (
          <div className="mb-12">
            <FeaturedBlogCard blog={featured} />
          </div>
        )}

        {grid.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {grid.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        ) : (
          !featured && (
            <EmptyState
              title="Nothing here yet"
              description="No articles match that search or category. Try a broader term, or clear the filters to see the whole archive."
            />
          )
        )}

        <Suspense fallback={null}>
          <Pagination page={page} totalPages={meta.totalPages} />
        </Suspense>
      </Container>
    </>
  );
}
