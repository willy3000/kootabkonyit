import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BlogCard } from '@/components/blogs/BlogCard';
import { Badge, Container, LinkButton } from '@/components/ui';
import { getAllBlogSlugs, getBlogBySlug } from '@/lib/content';
import { categoryStyle, formatDate, initials, parseContent } from '@/lib/format';

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return { title: 'Article not found' };

  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      images: [blog.coverImage],
      type: 'article',
      publishedTime: blog.publishedAt,
    },
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) notFound();

  const blocks = parseContent(blog.content);

  return (
    <article>
      {/* ------------------------------------------------------------- Header */}
      <header className="relative isolate overflow-hidden bg-forest-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={blog.coverImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/75 via-forest-950/85 to-forest-950" />

        <Container className="relative py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-cream-200/55">
            <Link href="/blogs" className="transition hover:text-gold-300">
              Articles
            </Link>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            <span className="text-cream-200/80">{blog.category}</span>
          </nav>

          <Badge className={categoryStyle(blog.category)}>{blog.category}</Badge>

          <h1 className="heading-serif mt-5 max-w-4xl text-3xl leading-tight text-cream-50 sm:text-4xl lg:text-5xl">
            {blog.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-cream-200/75 sm:text-lg">
            {blog.excerpt}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-400 text-sm font-bold text-forest-950">
                {initials(blog.authorName ?? 'Kootabkoonyit')}
              </span>
              <div>
                <p className="text-sm font-semibold text-cream-50">
                  {blog.authorName ?? 'Kootabkoonyit'}
                </p>
                <p className="text-xs text-cream-200/55">Contributor</p>
              </div>
            </div>

            <span aria-hidden="true" className="hidden h-8 w-px bg-cream-200/20 sm:block" />

            <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-cream-200/65">
              <div className="flex gap-1.5">
                <dt className="sr-only">Published</dt>
                <dd>
                  <time dateTime={blog.publishedAt}>{formatDate(blog.publishedAt)}</time>
                </dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="sr-only">Reading time</dt>
                <dd>{blog.readTime} min read</dd>
              </div>
            </dl>
          </div>
        </Container>

        <div className="kente-rule" />
      </header>

      {/* ------------------------------------------------------- Cover image */}
      <Container className="relative">
        <div className="-mt-10 overflow-hidden rounded-2xl shadow-card-hover sm:-mt-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="aspect-[21/9] w-full object-cover"
          />
        </div>
      </Container>

      {/* ------------------------------------------------------------- Body */}
      <Container className="py-14 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="prose-article">
            {blocks.map((block, index) =>
              block.type === 'heading' ? (
                <h2 key={index}>{block.text}</h2>
              ) : (
                <p key={index}>{block.text}</p>
              ),
            )}
          </div>

          {blog.tags.length > 0 && (
            <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-forest-100 pt-8">
              <span className="mr-1 text-xs font-bold uppercase tracking-[0.14em] text-forest-700/50">
                Tags
              </span>
              {blog.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blogs?search=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-forest-200 bg-white px-3.5 py-1.5 text-xs font-medium text-forest-800/80 transition hover:border-forest-300 hover:bg-forest-50"
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}

          {/* Contribution prompt keeps the community loop visible at the end of a read. */}
          <aside className="mt-12 rounded-2xl border border-gold-200 bg-gold-50 p-7">
            <p className="heading-serif text-xl text-forest-900">
              Do you know more about this than we have written?
            </p>
            <p className="mt-2 text-sm leading-6 text-forest-800/75">
              Corrections, additions and family accounts are what keep this archive honest. Members
              earn contribution points for every verified addition.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/register">Join and contribute</LinkButton>
              <LinkButton href="/library" variant="secondary">
                Browse the library
              </LinkButton>
            </div>
          </aside>
        </div>
      </Container>

      {/* ---------------------------------------------------------- Related */}
      {blog.related && blog.related.length > 0 && (
        <section className="bg-forest-50/60 py-16">
          <Container>
            <h2 className="heading-serif mb-8 text-2xl text-forest-900 sm:text-3xl">
              Related articles
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {blog.related.map((related) => (
                <BlogCard key={related._id} blog={related} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </article>
  );
}
