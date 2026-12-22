import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — Hassaan Yasir',
    description: 'The requested page could not be found.',
  });

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-24 sm:px-6 lg:px-8">
      <div className="border border-slate-200 bg-[#F1F5F9] p-10 sm:p-16">
        <p className="font-display text-sm font-bold tabular-nums text-[#2563EB]">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0B1930] sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-xl text-base text-[#334155]">
          The page you requested does not exist or may have been moved. Return to the homepage or browse the project portfolio.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#0B1930] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1930] transition-colors hover:border-[#0B1930]"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
