import type { Metadata } from 'next';
import { Container, LinkButton, PageHeader, SectionHeading } from '@/components/ui';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Why Kootabkoonyit exists: our mission, our vision, and the case for preserving Kalenjin heritage while the people who hold it are still with us.',
};

const GOALS = [
  {
    icon: '🎙',
    title: 'Record while we still can',
    body: 'Interview and transcribe elders born before 1955 across all Kalenjin sections. This is the work with a deadline attached, and it sets everything else we do.',
  },
  {
    icon: '📚',
    title: 'Build a usable reference',
    body: 'A dictionary, a proverbs collection and graded readers that a teacher in Kericho can actually put in front of a class next term.',
  },
  {
    icon: '🌍',
    title: 'Reach the diaspora',
    body: 'Make the archive accessible to Kalenjin families abroad whose children have never spent a school holiday upcountry.',
  },
  {
    icon: '🤝',
    title: 'Keep custody local',
    body: 'The community that holds the knowledge should hold the record of it. Contributors, not outside researchers, decide what gets archived.',
  },
  {
    icon: '✅',
    title: 'Verify before we publish',
    body: 'Every entry is reviewed, and material concerning a specific section is confirmed with elders of that section before it goes live.',
  },
  {
    icon: '🎓',
    title: 'Support the curriculum',
    body: 'Kenyan curriculum reform allows mother-tongue instruction in early primary. We are producing the material that reform assumes exists.',
  },
];

const TIMELINE = [
  {
    year: '2019',
    title: 'A notebook and a recorder',
    body: 'The project starts as one volunteer recording grandparents in Uasin Gishu, with no plan beyond not losing what they said.',
  },
  {
    year: '2021',
    title: 'The first collections',
    body: 'Proverbs and folktales are transcribed and translated. A small group of teachers and linguists joins the effort.',
  },
  {
    year: '2023',
    title: 'Going digital',
    body: 'Recordings, transcripts and research are consolidated into a single searchable archive rather than scattered drives.',
  },
  {
    year: 'Today',
    title: 'A community platform',
    body: 'Kootabkoonyit opens to members, with contribution points, a public library and an editorial process the community runs itself.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Kootabkoonyit"
        title="A record built by the people it belongs to"
        description="Kootabkoonyit is a digital hub dedicated to preserving, promoting and documenting the culture, heritage, language, history and traditions of the Kalenjin community."
        image="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600&q=80"
      />

      {/* ---------------------------------------------------- Mission/Vision */}
      <Container className="py-16 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-forest-100 bg-white p-9 shadow-card">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
              Our mission
            </p>
            <h2 className="heading-serif text-2xl text-forest-900 sm:text-3xl">
              To preserve Kalenjin knowledge in a form that outlasts the people who carry it
            </h2>
            <p className="mt-5 text-base leading-7 text-forest-800/75">
              We record, transcribe, translate and publish the language, history and practice of the
              Kalenjin community — working with elders, teachers, researchers and families — and we
              make the result freely available to the people it came from.
            </p>
          </div>

          <div className="rounded-3xl bg-forest-900 p-9 text-cream-100 shadow-card">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-300">
              Our vision
            </p>
            <h2 className="heading-serif text-2xl text-cream-50 sm:text-3xl">
              A generation that inherits its language, not just its name
            </h2>
            <p className="mt-5 text-base leading-7 text-cream-200/80">
              A Kalenjin child anywhere in the world should be able to find their clan, hear their
              grandmother&apos;s language spoken well, read the stories she was told, and understand
              exactly what their own name means.
            </p>
          </div>
        </div>
      </Container>

      {/* -------------------------------------------------------------- Why */}
      <section className="bg-forest-50/60 py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=1200&q=80"
                alt="An elder in conversation"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
                Why this matters
              </p>
              <h2 className="heading-serif text-3xl text-forest-900 sm:text-4xl">
                Heritage does not disappear all at once
              </h2>
              <div className="mt-5 space-y-4 text-base leading-7 text-forest-800/80">
                <p>
                  It goes quietly. A grandmother dies and forty folktales go with her. A household
                  stops making mursik in the family gourd and a technique refined over generations
                  ends in a single season. Children who understand the language but answer in
                  English raise children who understand nothing at all.
                </p>
                <p>
                  None of this is anyone&apos;s fault. It is what happens when schooling, work and
                  media all run in other languages. But it is reversible in one direction only: what
                  is written down, recorded and translated can be recovered. What is not, cannot.
                </p>
                <p>
                  The people who remember the age-set cycles, the furrow rules, the ox-praise poetry
                  and the pre-independence years are mostly in their eighties and nineties. That is
                  the whole argument for doing this now rather than later.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ Goals */}
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="Community goals"
          title="What we are working toward"
          description="Six commitments that shape what the project takes on, and what it declines."
          align="center"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GOALS.map((goal) => (
            <div key={goal.title} className="card-surface card-surface-hover p-7">
              <span
                aria-hidden="true"
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-xl"
              >
                {goal.icon}
              </span>
              <h3 className="heading-serif text-lg text-forest-900">{goal.title}</h3>
              <p className="mt-2.5 text-sm leading-6 text-forest-800/70">{goal.body}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* --------------------------------------------------------- Timeline */}
      <section className="bg-forest-50/60 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="How we got here"
            title="From one recorder to a community archive"
            align="center"
          />

          <ol className="relative mx-auto max-w-3xl border-l-2 border-forest-200 pl-8">
            {TIMELINE.map((entry) => (
              <li key={entry.year} className="relative pb-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.55rem] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gold-400 bg-cream-100"
                />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">
                  {entry.year}
                </p>
                <h3 className="heading-serif mt-1.5 text-xl text-forest-900">{entry.title}</h3>
                <p className="mt-2 text-sm leading-6 text-forest-800/75">{entry.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* -------------------------------------------------------------- CTA */}
      <Container className="py-16 sm:py-20">
        <div className="rounded-3xl border border-gold-200 bg-gold-50 px-8 py-14 text-center sm:px-16">
          <h2 className="heading-serif mx-auto max-w-2xl text-2xl text-forest-900 sm:text-3xl">
            Kootabkoonyit only works if the community fills it
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-forest-800/75">
            If your family holds recordings, photographs, notebooks or a grandparent willing to
            talk, that is exactly what the archive needs next.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <LinkButton href="/register" size="lg">
              Join Community
            </LinkButton>
            <LinkButton href="/blogs" variant="secondary" size="lg">
              Read the archive
            </LinkButton>
          </div>
        </div>
      </Container>
    </>
  );
}
