import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found | MONTERRA REALTY',
    description:
      'The page you are looking for could not be found. Return to MONTERRA REALTY to explore properties, services, or contact our advisory desk.',
    canonicalPath: '/404',
  });

  return (
    <section className="flex min-h-[60vh] items-center bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <span className="font-serif text-6xl font-normal text-ochre-ink tabular-nums sm:text-7xl">
          404
        </span>
        <h1 className="mt-4 text-4xl leading-[1.1] font-normal text-forest sm:text-5xl">
          This Page Could Not Be Found.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-charcoal-muted">
          The link may have moved or been typed incorrectly. Return to our homepage or browse our
          property categories and services.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-ivory-card px-6 py-3 text-xs font-semibold tracking-wider uppercase text-forest transition-colors hover:border-forest hover:bg-sand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            Explore Properties
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
