import Link from 'next/link';
import { Reveal } from './Reveal';
import { BreadcrumbsLd } from '@/components/seo/JsonLd';

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle?: string;
  breadcrumbs: { name: string; path: string }[];
}

export function PageHero({
  kicker,
  title,
  subtitle,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-dots-brand" aria-hidden="true" />
      <BreadcrumbsLd crumbs={breadcrumbs} />
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 md:pb-16 md:pt-16">
        <nav aria-label="面包屑" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-soft">
            {breadcrumbs.map((c, i) => {
              const last = i === breadcrumbs.length - 1;
              return (
                <li key={c.path} className="flex items-center gap-1.5">
                  {last ? (
                    <span className="font-bold text-ink" aria-current="page">
                      {c.name}
                    </span>
                  ) : (
                    <>
                      <Link
                        href={c.path}
                        className="hover:text-ink hover:underline"
                      >
                        {c.name}
                      </Link>
                      <span aria-hidden="true" className="text-ink-soft">
                        /
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <Reveal>
          <p className="font-display text-lg text-blush">{kicker}</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl leading-snug text-ink sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">
              {subtitle}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
