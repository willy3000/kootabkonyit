'use client';

import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui';
import { formatNumber } from '@/lib/format';

interface Stat {
  value: number;
  label: string;
  caption: string;
}

const DEFAULT_STATS: Stat[] = [
  { value: 120, label: 'Articles', caption: 'Published across seven subject areas' },
  { value: 850, label: 'Members', caption: 'Across Kenya and the diaspora' },
  { value: 75, label: 'Resources', caption: 'Dictionaries, recordings and papers' },
  { value: 12, label: 'Contributors', caption: 'Elders, researchers and volunteers' },
];

/** Counts from 0 to `target` once the block scrolls into view. */
function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    // Respect users who have asked for reduced motion — jump straight to the value.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setValue(target);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active, duration]);

  return value;
}

function StatTile({ stat, active }: { stat: Stat; active: boolean }) {
  const value = useCountUp(stat.value, active);
  return (
    <div className="text-center">
      <p className="heading-serif text-4xl text-gold-300 sm:text-5xl">
        {formatNumber(value)}
        <span className="text-gold-400/70">+</span>
      </p>
      <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-cream-50">
        {stat.label}
      </p>
      <p className="mx-auto mt-1.5 max-w-[15rem] text-xs leading-5 text-cream-200/55">
        {stat.caption}
      </p>
    </div>
  );
}

export function Statistics({ stats = DEFAULT_STATS }: { stats?: Stat[] }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden bg-forest-900">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 -z-10 bg-forest-950/70" />

      <Container className="py-16 sm:py-20">
        <p className="mb-10 text-center text-xs font-bold uppercase tracking-[0.22em] text-gold-300">
          The archive so far
        </p>
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatTile key={stat.label} stat={stat} active={active} />
          ))}
        </div>
      </Container>
    </section>
  );
}
