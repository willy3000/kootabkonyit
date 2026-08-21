import { Container, LinkButton } from '@/components/ui';

const PROOF_POINTS = [
  { value: '7', label: 'Counties represented' },
  { value: '60+', label: 'Elders recorded' },
  { value: '4', label: 'Membership tiers' },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1523920290228-4f321a939b4c?w=1800&q=80"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      <Container className="relative py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-forest-950/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 backdrop-blur">
            <span aria-hidden="true">✦</span> A Kalenjin Heritage Hub
          </p>

          <h1 className="heading-serif text-5xl leading-[1.05] text-cream-50 sm:text-6xl lg:text-7xl">
            Kootabkoonyit
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-cream-200/85 sm:text-xl">
            Preserving Kalenjin Culture, Language, Heritage and History for Future Generations.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/register" variant="gold" size="lg">
              Join Community
            </LinkButton>
            <LinkButton href="/library" variant="outline-light" size="lg">
              Explore Library
            </LinkButton>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-cream-200/15 pt-8">
            {PROOF_POINTS.map((point) => (
              <div key={point.label}>
                <dt className="sr-only">{point.label}</dt>
                <dd>
                  <span className="heading-serif block text-3xl text-gold-300">{point.value}</span>
                  <span className="mt-1 block text-xs leading-5 text-cream-200/60">
                    {point.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>

      <div className="kente-rule" />
    </section>
  );
}
