import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INSIGHTS_ARTICLES } from '@/data/insights';
import Contact from '@/components/Sections/Contact';

export const metadata: Metadata = {
  title: 'Insights — Practical Branding, SEO & Marketing Guides | PROSMACK',
  description:
    'Original articles and practical perspectives from PROSMACK on brand positioning, service-led SEO, creative production and campaign clarity.',
  alternates: { canonical: '/insights/' },
};

export default function InsightsPage() {
  return (
    <main className="flex-1 w-full flex flex-col pt-20 sm:pt-24">
      <section className="w-full bg-background py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto flex flex-col gap-5">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
            Insights &amp; Expertise
          </span>
          <h1 className="font-satoshi font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-foreground max-w-3xl">
            Practical notes on branding, marketing and customer trust.
          </h1>
          <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-2xl">
            Straightforward guides written for founders, marketing leaders and growing teams in Chennai and beyond.
          </p>
        </div>
      </section>

      <section className="w-full bg-surface/40 py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {INSIGHTS_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}/`}
              className="group rounded-3xl border border-foreground/10 bg-background p-7 flex flex-col justify-between gap-6 hover:border-accent/50 transition-colors"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs font-mono text-secondary">
                  <span className="text-accent font-bold uppercase">{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="font-satoshi font-black text-xl text-foreground group-hover:text-accent transition-colors leading-snug">
                  {article.title}
                </h2>
                <p className="text-sm text-secondary leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent pt-3 border-t border-foreground/10">
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Contact showDirectAnchor={false} />
    </main>
  );
}
