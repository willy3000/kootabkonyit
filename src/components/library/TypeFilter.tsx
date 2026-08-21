'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { cn } from '@/lib/format';

export function TypeFilter({ types, active }: { types: string[]; active: string }) {
  const router = useRouter();
  const params = useSearchParams();

  const select = (type: string) => {
    const next = new URLSearchParams(params.toString());
    if (type === 'All') next.delete('type');
    else next.set('type', type);
    const qs = next.toString();
    router.push(qs ? `/library?${qs}` : '/library');
  };

  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {['All', ...types].map((type) => {
        const selected = type === active;
        return (
          <button
            key={type}
            type="button"
            onClick={() => select(type)}
            aria-pressed={selected}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition',
              selected
                ? 'border-forest-700 bg-forest-700 text-cream-50'
                : 'border-forest-200 bg-white text-forest-800/80 hover:border-forest-300 hover:bg-forest-50',
            )}
          >
            {type}
          </button>
        );
      })}
    </div>
  );
}
