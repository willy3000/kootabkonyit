import Link from 'next/link';
import { Container, LinkButton } from '@/components/ui';

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="heading-serif text-7xl text-forest-200">404</p>
      <h1 className="heading-serif mt-4 text-3xl text-forest-900">This page is not in the archive</h1>
      <p className="mt-3 max-w-md text-base leading-7 text-forest-800/70">
        The page you were looking for has moved or never existed. The articles and the library are
        both still where you left them.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <LinkButton href="/">Back to home</LinkButton>
        <LinkButton href="/blogs" variant="secondary">
          Browse articles
        </LinkButton>
      </div>
      <Link href="/library" className="mt-6 text-sm text-forest-700 underline underline-offset-4">
        or explore the digital library
      </Link>
    </Container>
  );
}
