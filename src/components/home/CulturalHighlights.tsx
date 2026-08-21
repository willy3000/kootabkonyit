import Link from 'next/link';
import { Container, SectionHeading } from '@/components/ui';

const HIGHLIGHTS = [
  {
    title: 'Language',
    href: '/blogs?category=Language',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&q=80',
    description:
      'Orthography, proverbs, personal names and the everyday vocabulary that carries the deepest history.',
    icon: '✎',
  },
  {
    title: 'History',
    href: '/blogs?category=History',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900&q=80',
    description:
      'Migration from Tulwetab Kony, the age-set system, the kokwet councils and the colonial encounter.',
    icon: '⌛',
  },
  {
    title: 'Traditions',
    href: '/blogs?category=Traditions',
    image: 'https://images.unsplash.com/photo-1523875194681-bedd468c58bf?w=900&q=80',
    description:
      'Initiation, ceremony, ornament and the customary law that governed marriage, land and dispute.',
    icon: '◈',
  },
  {
    title: 'Athletics',
    href: '/blogs?category=Athletics',
    image: 'https://images.unsplash.com/photo-1502904550040-7534597429ae?w=900&q=80',
    description:
      'How the highlands of Nandi and Elgeyo Marakwet came to shape global distance running.',
    icon: '⚡',
  },
  {
    title: 'Agriculture',
    href: '/blogs?category=Agriculture',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=900&q=80',
    description:
      'Tea, dairy, cattle vocabulary, mursik and the furrow irrigation of the Kerio Valley escarpment.',
    icon: '❦',
  },
];

export function CulturalHighlights() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Explore the archive"
          title="Cultural Highlights"
          description="Five threads run through everything we collect. Follow any one of them into the articles, recordings and research it holds."
          align="center"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className={
                // First two cards span wider on large screens for a woven, non-uniform grid.
                index < 2
                  ? 'group relative isolate flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-2xl p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover lg:col-span-1'
                  : 'group relative isolate flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-2xl p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover'
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950 via-forest-950/70 to-forest-950/20" />

              <span
                aria-hidden="true"
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-400/90 text-lg text-forest-950"
              >
                {item.icon}
              </span>
              <h3 className="heading-serif text-2xl text-cream-50">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-cream-200/75">{item.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-300">
                Explore
                <span aria-hidden="true" className="transition group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          ))}

          {/* Closing tile invites contribution rather than consumption. */}
          <div className="flex min-h-[15rem] flex-col justify-center rounded-2xl border border-dashed border-forest-200 bg-white/70 p-7 text-center">
            <p className="heading-serif text-xl text-forest-900">Something missing?</p>
            <p className="mt-2 text-sm leading-6 text-forest-800/70">
              The archive grows from what members bring to it — a recording, a photograph, a
              grandmother&apos;s story.
            </p>
            <Link
              href="/membership"
              className="mt-5 inline-flex justify-center rounded-full bg-forest-700 px-5 py-2.5 text-sm font-medium text-cream-50 transition hover:bg-forest-800"
            >
              Contribute
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
