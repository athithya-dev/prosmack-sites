import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INSIGHTS_ARTICLES, getInsightBySlug } from '@/data/insights';
import Contact from '@/components/Sections/Contact';

export function generateStaticParams() {
  return INSIGHTS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: 'Insights | PROSMACK' };

  return {
    title: `${article.title} | PROSMACK`,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}/` },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  return (
    <main className="flex-1 w-full flex flex-col pt-20 sm:pt-24">
      <article className="w-full bg-background py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          <Link
            href="/insights/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-secondary hover:text-accent transition-colors self-start"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Insights</span>
          </Link>

          <div className="flex items-center gap-3 text-xs font-mono text-secondary">
            <span className="text-accent font-bold uppercase">{article.category}</span>
            <span>•</span>
            <span>{article.publishedDate}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-satoshi font-black text-3xl sm:text-5xl text-foreground leading-[1.1] tracking-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-secondary leading-relaxed border-b border-foreground/10 pb-6">
            {article.excerpt}
          </p>

          <div className="flex flex-col gap-8 pt-2">
            {article.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-3">
                <h2 className="font-satoshi font-bold text-xl sm:text-2xl text-foreground">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, i) => (
                  <p key={i} className="text-sm sm:text-base text-foreground/85 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-foreground/10 bg-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-accent font-bold block">
                Related Service
              </span>
              <p className="font-satoshi font-bold text-lg text-foreground mt-1">
                {article.relatedServiceLabel}
              </p>
            </div>
            <Link
              href={article.relatedServiceHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-wider self-start sm:self-auto"
            >
              <span>Explore Service</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      <Contact showDirectAnchor={false} />
    </main>
  );
}
