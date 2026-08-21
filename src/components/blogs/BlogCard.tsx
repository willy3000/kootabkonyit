import Link from 'next/link';
import { Badge } from '@/components/ui';
import { categoryStyle, cn, formatShortDate, initials } from '@/lib/format';
import type { BlogSummary } from '@/lib/types';

/** Standard article card used on the home page and the blog grid. */
export function BlogCard({ blog, className }: { blog: BlogSummary; className?: string }) {
  return (
    <article className={cn('card-surface card-surface-hover group overflow-hidden', className)}>
      <Link href={`/blogs/${blog.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-forest-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={blog.coverImage}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4">
            <Badge className={categoryStyle(blog.category)}>{blog.category}</Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="heading-serif text-xl leading-snug text-forest-900 transition group-hover:text-forest-700">
            {blog.title}
          </h3>
          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-forest-800/70">
            {blog.excerpt}
          </p>

          <div className="mt-6 flex items-center gap-3 border-t border-forest-50 pt-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-100 text-xs font-semibold text-forest-800">
              {initials(blog.authorName ?? 'Kootabkoonyit')}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-forest-900">
                {blog.authorName ?? 'Kootabkoonyit'}
              </p>
              <p className="text-xs text-forest-800/60">
                {formatShortDate(blog.publishedAt)} · {blog.readTime} min read
              </p>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

/** Large horizontal card for the single featured article at the top of /blogs. */
export function FeaturedBlogCard({ blog }: { blog: BlogSummary }) {
  return (
    <article className="card-surface group overflow-hidden">
      <Link href={`/blogs/${blog.slug}`} className="grid gap-0 md:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden bg-forest-100 md:aspect-auto md:h-full md:min-h-[22rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={blog.coverImage}
            alt=""
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-col justify-center p-8 lg:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge className="bg-gold-400 text-forest-950">Featured</Badge>
            <Badge className={categoryStyle(blog.category)}>{blog.category}</Badge>
          </div>

          <h3 className="heading-serif text-2xl leading-tight text-forest-900 transition group-hover:text-forest-700 lg:text-3xl">
            {blog.title}
          </h3>
          <p className="mt-4 line-clamp-4 text-base leading-7 text-forest-800/70">{blog.excerpt}</p>

          <div className="mt-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-100 text-sm font-semibold text-forest-800">
              {initials(blog.authorName ?? 'Kootabkoonyit')}
            </span>
            <div>
              <p className="text-sm font-semibold text-forest-900">
                {blog.authorName ?? 'Kootabkoonyit'}
              </p>
              <p className="text-xs text-forest-800/60">
                {formatShortDate(blog.publishedAt)} · {blog.readTime} min read
              </p>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
