import type { MembershipTier } from './types';

/** Joins conditional class names, dropping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(value: string | Date): string {
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatShortDate(value: string | Date): string {
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-KE').format(value);
}

export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export interface TierStyle {
  label: string;
  chip: string;
  ring: string;
  dot: string;
}

export const TIER_STYLES: Record<MembershipTier, TierStyle> = {
  bronze: {
    label: 'Bronze',
    chip: 'bg-bark-100 text-bark-800 border-bark-200',
    ring: 'ring-bark-300',
    dot: 'bg-bark-500',
  },
  silver: {
    label: 'Silver',
    chip: 'bg-slate-100 text-slate-700 border-slate-200',
    ring: 'ring-slate-300',
    dot: 'bg-slate-400',
  },
  gold: {
    label: 'Gold',
    chip: 'bg-gold-100 text-gold-800 border-gold-200',
    ring: 'ring-gold-300',
    dot: 'bg-gold-500',
  },
  platinum: {
    label: 'Platinum',
    chip: 'bg-forest-100 text-forest-800 border-forest-200',
    ring: 'ring-forest-300',
    dot: 'bg-forest-600',
  },
};

/** Category accent colours used on blog cards and filter chips. */
export const CATEGORY_STYLES: Record<string, string> = {
  History: 'bg-bark-100 text-bark-800',
  Language: 'bg-forest-100 text-forest-800',
  Folklore: 'bg-gold-100 text-gold-800',
  Agriculture: 'bg-tea-100 text-tea-800',
  Athletics: 'bg-orange-100 text-orange-800',
  Traditions: 'bg-rose-100 text-rose-800',
  'Community Stories': 'bg-sky-100 text-sky-800',
};

export function categoryStyle(category: string): string {
  return CATEGORY_STYLES[category] ?? 'bg-forest-100 text-forest-800';
}

/**
 * Splits article body text into renderable blocks. Supports `## ` headings and blank-line
 * separated paragraphs — enough for the demo without pulling in a markdown parser.
 */
export type ContentBlock = { type: 'heading' | 'paragraph'; text: string };

export function parseContent(content: string): ContentBlock[] {
  return content
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) =>
      chunk.startsWith('## ')
        ? { type: 'heading' as const, text: chunk.slice(3).trim() }
        : { type: 'paragraph' as const, text: chunk.replace(/\n/g, ' ') },
    );
}
