import { Badge } from '@/components/ui';
import { TIER_STYLES, cn } from '@/lib/format';
import type { TierDefinition } from '@/lib/membership';

export function TierCard({
  tier,
  compact = false,
}: {
  tier: TierDefinition;
  compact?: boolean;
}) {
  const style = TIER_STYLES[tier.tier];

  return (
    <div
      className={cn(
        'relative flex flex-col rounded-2xl border bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover',
        tier.highlighted ? 'border-gold-300 ring-2 ring-gold-200' : 'border-forest-100',
      )}
    >
      {tier.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-400 px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-forest-950">
          Most popular
        </span>
      )}

      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className={cn('h-3 w-3 rounded-full', style.dot)} aria-hidden="true" />
          <h3 className="heading-serif text-2xl text-forest-900">{tier.name}</h3>
        </div>
        <Badge className={cn('border', style.chip)}>{tier.points} pts</Badge>
      </div>

      <p className="text-sm leading-6 text-forest-800/70">{tier.tagline}</p>

      <div className="mt-5 rounded-xl bg-cream-200/70 px-4 py-3">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest-700/60">
          Requirement
        </p>
        <p className="mt-1 text-sm font-semibold text-forest-900">{tier.requirement}</p>
      </div>

      <ul className={cn('mt-6 flex-1 space-y-3', compact && 'space-y-2.5')}>
        {tier.benefits.slice(0, compact ? 2 : tier.benefits.length).map((benefit) => (
          <li key={benefit} className="flex gap-2.5 text-sm leading-6 text-forest-800/80">
            <span aria-hidden="true" className="mt-0.5 shrink-0 text-forest-500">
              ✓
            </span>
            {benefit}
          </li>
        ))}
      </ul>
    </div>
  );
}
