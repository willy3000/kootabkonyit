import { Container } from '@/components/ui';

/** Route-level skeleton shown while a server component streams in. */
export default function Loading() {
  return (
    <Container className="py-20">
      <div className="h-8 w-56 animate-pulse rounded-full bg-forest-100" />
      <div className="mt-4 h-4 w-96 max-w-full animate-pulse rounded-full bg-forest-50" />
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card-surface overflow-hidden">
            <div className="aspect-[16/10] animate-pulse bg-forest-100" />
            <div className="space-y-3 p-6">
              <div className="h-5 w-4/5 animate-pulse rounded-full bg-forest-100" />
              <div className="h-3 w-full animate-pulse rounded-full bg-forest-50" />
              <div className="h-3 w-2/3 animate-pulse rounded-full bg-forest-50" />
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
