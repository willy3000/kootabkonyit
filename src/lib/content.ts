import fallback from '@/data/fallback.json';
import { API_URL } from './api';
import type {
  Blog,
  BlogCategory,
  BlogListMeta,
  BlogSummary,
  Contributor,
  ContributorMeta,
  Resource,
} from './types';

/**
 * Server-side data access for the demo.
 *
 * Every reader hits the Express API first and falls back to the bundled seed snapshot
 * (generated from the same seed modules) when the API is unreachable. That keeps the
 * demo presentable even if only the frontend is running.
 */

const FALLBACK_BLOGS = fallback.blogs as unknown as Blog[];
const FALLBACK_RESOURCES = fallback.resources as unknown as Resource[];
const FALLBACK_CONTRIBUTORS = fallback.contributors as unknown as Contributor[];

export interface DataResult<T, M> {
  data: T;
  meta: M;
  /** True when the API could not be reached and bundled seed data was used instead. */
  offline: boolean;
}

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      // Demo data changes rarely; revalidate every 30s rather than on every request.
      next: { revalidate: 30 },
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- blogs ----

export interface BlogQuery {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  featured?: boolean;
}

function filterFallbackBlogs({ category, search, featured }: BlogQuery): Blog[] {
  const term = search?.trim().toLowerCase();
  return FALLBACK_BLOGS.filter((blog) => {
    if (category && category !== 'All' && blog.category !== category) return false;
    if (featured !== undefined && blog.featured !== featured) return false;
    if (!term) return true;
    return (
      blog.title.toLowerCase().includes(term) ||
      blog.excerpt.toLowerCase().includes(term) ||
      blog.category.toLowerCase().includes(term) ||
      blog.tags.some((tag) => tag.toLowerCase().includes(term))
    );
  }).sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}

export async function getBlogs(query: BlogQuery = {}): Promise<DataResult<BlogSummary[], BlogListMeta>> {
  const page = query.page ?? 1;
  const limit = query.limit ?? 9;

  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (query.category && query.category !== 'All') params.set('category', query.category);
  if (query.search) params.set('search', query.search);
  if (query.featured !== undefined) params.set('featured', String(query.featured));

  const res = await getJson<{ data: BlogSummary[]; meta: BlogListMeta }>(`/blogs?${params}`);
  if (res) return { data: res.data, meta: res.meta, offline: false };

  const matched = filterFallbackBlogs(query);
  return {
    data: matched.slice((page - 1) * limit, page * limit),
    meta: {
      page,
      limit,
      total: matched.length,
      totalPages: Math.max(1, Math.ceil(matched.length / limit)),
      categories: BLOG_CATEGORIES,
    },
    offline: true,
  };
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const res = await getJson<{ data: Blog }>(`/blogs/${encodeURIComponent(slug)}`);
  if (res) return res.data;

  const blog = FALLBACK_BLOGS.find((b) => b.slug === slug);
  if (!blog) return null;

  const related = FALLBACK_BLOGS.filter(
    (b) => b.category === blog.category && b.slug !== blog.slug,
  ).slice(0, 3);

  return { ...blog, related };
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const res = await getJson<{ data: BlogSummary[] }>('/blogs?limit=50');
  return (res?.data ?? FALLBACK_BLOGS).map((b) => b.slug);
}

export async function getCategoryCounts(): Promise<{ name: string; count: number }[]> {
  const res = await getJson<{ data: { name: string; count: number }[] }>('/blogs/categories');
  if (res) return res.data;

  return BLOG_CATEGORIES.map((name) => ({
    name,
    count: FALLBACK_BLOGS.filter((b) => b.category === name).length,
  }));
}

// ------------------------------------------------------------ resources ----

export async function getResources(
  query: { type?: string; search?: string } = {},
): Promise<DataResult<Resource[], { total: number; types: string[] }>> {
  const params = new URLSearchParams();
  if (query.type && query.type !== 'All') params.set('type', query.type);
  if (query.search) params.set('search', query.search);

  const res = await getJson<{ data: Resource[]; meta: { total: number; types: string[] } }>(
    `/resources?${params}`,
  );
  if (res) return { data: res.data, meta: res.meta, offline: false };

  const term = query.search?.trim().toLowerCase();
  const items = FALLBACK_RESOURCES.filter((r) => {
    if (query.type && query.type !== 'All' && r.type !== query.type) return false;
    if (!term) return true;
    return r.title.toLowerCase().includes(term) || r.description.toLowerCase().includes(term);
  });

  return {
    data: items,
    meta: {
      total: items.length,
      types: Array.from(new Set(FALLBACK_RESOURCES.map((r) => r.type))).sort(),
    },
    offline: true,
  };
}

// --------------------------------------------------------- contributors ----

export async function getContributors(
  limit = 20,
): Promise<DataResult<Contributor[], ContributorMeta>> {
  const res = await getJson<{ data: Contributor[]; meta: ContributorMeta }>(
    `/contributors?limit=${limit}`,
  );
  if (res) return { data: res.data, meta: res.meta, offline: false };

  const data = FALLBACK_CONTRIBUTORS.slice(0, limit);
  return {
    data,
    meta: {
      totalContributors: FALLBACK_CONTRIBUTORS.length,
      totalArticles: FALLBACK_BLOGS.length,
      totalResources: FALLBACK_RESOURCES.length,
      totalPoints: FALLBACK_CONTRIBUTORS.reduce((sum, c) => sum + c.contributionPoints, 0),
    },
    offline: true,
  };
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'History',
  'Language',
  'Folklore',
  'Agriculture',
  'Athletics',
  'Traditions',
  'Community Stories',
];
