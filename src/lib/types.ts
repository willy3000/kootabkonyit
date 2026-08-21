export type MembershipTier = 'bronze' | 'silver' | 'gold' | 'platinum';
export type UserRole = 'member' | 'contributor' | 'admin';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  membershipTier: MembershipTier;
  contributionPoints: number;
  avatar?: string;
  bio?: string;
  county?: string;
  articlesContributed: number;
  resourcesShared: number;
  createdAt: string;
}

export interface Contributor extends User {
  rank: number;
}

export type BlogCategory =
  | 'History'
  | 'Language'
  | 'Folklore'
  | 'Agriculture'
  | 'Athletics'
  | 'Traditions'
  | 'Community Stories';

export interface BlogSummary {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: BlogCategory;
  coverImage: string;
  authorId: string;
  authorName?: string;
  readTime: number;
  tags: string[];
  featured: boolean;
  publishedAt: string;
  createdAt: string;
}

export interface Blog extends BlogSummary {
  content: string;
  related?: BlogSummary[];
}

export type ResourceType =
  | 'Dictionary'
  | 'Audio'
  | 'Archive'
  | 'Research Paper'
  | 'Collection'
  | 'Guide'
  | 'Video';

export interface Resource {
  _id: string;
  title: string;
  description: string;
  fileUrl: string;
  coverImage: string;
  type: ResourceType;
  fileSize: string;
  requiredTier: MembershipTier;
  downloads: number;
  createdAt: string;
}

export interface ApiEnvelope<T, M = undefined> {
  success: boolean;
  data: T;
  meta?: M;
  message?: string;
}

export interface BlogListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  categories: BlogCategory[];
}

export interface ContributorMeta {
  totalContributors: number;
  totalArticles: number;
  totalResources: number;
  totalPoints: number;
}

export interface AuthPayload {
  token: string;
  user: User;
}

export const TIER_ORDER: MembershipTier[] = ['bronze', 'silver', 'gold', 'platinum'];

export const TIER_POINTS: Record<MembershipTier, number> = {
  bronze: 0,
  silver: 10,
  gold: 50,
  platinum: 100,
};
