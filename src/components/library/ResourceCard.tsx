'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui';
import { TIER_STYLES, cn, formatNumber } from '@/lib/format';
import type { Resource } from '@/lib/types';

const TYPE_ICONS: Record<string, string> = {
  Dictionary: '📖',
  Audio: '🎧',
  Archive: '🗄',
  'Research Paper': '📄',
  Collection: '📚',
  Guide: '🧭',
  Video: '🎬',
};

export function ResourceCard({ resource }: { resource: Resource }) {
  const [requested, setRequested] = useState(false);
  const tier = TIER_STYLES[resource.requiredTier];
  const gated = resource.requiredTier !== 'bronze';

  return (
    <article className="card-surface card-surface-hover group flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-forest-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resource.coverImage}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <Badge className="bg-white/95 text-forest-800">
            <span aria-hidden="true">{TYPE_ICONS[resource.type] ?? '📁'}</span>
            {resource.type}
          </Badge>
          {gated && (
            <Badge className={cn('border', tier.chip)}>
              <span aria-hidden="true">🔒</span>
              {tier.label}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="heading-serif text-lg leading-snug text-forest-900">{resource.title}</h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-6 text-forest-800/70">
          {resource.description}
        </p>

        <dl className="mt-5 flex items-center gap-4 text-xs text-forest-800/55">
          <div className="flex gap-1.5">
            <dt className="sr-only">File size</dt>
            <dd>{resource.fileSize}</dd>
          </div>
          <span aria-hidden="true">·</span>
          <div className="flex gap-1.5">
            <dt className="sr-only">Downloads</dt>
            <dd>{formatNumber(resource.downloads)} downloads</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => setRequested(true)}
          aria-live="polite"
          className={cn(
            'mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition',
            requested
              ? 'bg-forest-50 text-forest-800'
              : 'bg-forest-700 text-cream-50 hover:bg-forest-800',
          )}
        >
          {requested ? (
            <>
              <span aria-hidden="true">✓</span> Demo only — no file attached
            </>
          ) : (
            <>
              <span aria-hidden="true">↓</span> Download
            </>
          )}
        </button>
      </div>
    </article>
  );
}
