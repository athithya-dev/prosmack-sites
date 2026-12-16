import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '@/data/work';
import { getAssetPath } from '@/lib/utils';
import Contact from '@/components/Sections/Contact';

export const metadata: Metadata = {
  title: 'Work & Case Studies — Branding, Digital & Campaign Projects | PROSMACK',
  description:
    'Selected projects and case studies by PROSMACK covering digital promotion, social media strategy, launch campaigns and brand communication.',
  alternates: { canonical: '/work/' },
};

export default function WorkPage() {
  return (
    <main className="flex-1 w-full flex flex-col pt-20 sm:pt-24">
      <section className="w-full bg-background py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto flex flex-col gap-5">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
            Portfolio &amp; Case Studies
          </span>
          <h1 className="font-satoshi font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-foreground max-w-3xl">
            How we think, what we delivered and how it supported our clients.
          </h1>
          <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-2xl">
            Each case study breaks down the brief, the communication challenge, our thinking, the deliverables
            produced and a factual delivery summary.
          </p>
        </div>
      </section>

      <section className="w-full bg-surface/40 py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-7">
          {CASE_STUDIES.map((study) => (
            <Link
              key={study.slug}
              href={`/work/${study.slug}/`}
              className="group rounded-3xl border border-foreground/10 bg-background overflow-hidden flex flex-col justify-between hover:border-accent/50 transition-all shadow-lg"
            >
              <div>
                <div className="relative h-60 sm:h-68 w-full overflow-hidden bg-card">
                  <Image
                    src={getAssetPath(study.image)}
                    alt={study.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-white">
                    <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-black/70 border border-white/15">
                      {study.industry}
                    </span>
                    <span className="text-xs font-mono text-white/80">{study.timeframe}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex flex-col gap-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
                    {study.role}
                  </span>
                  <h2 className="font-satoshi font-black text-xl sm:text-2xl text-foreground group-hover:text-accent transition-colors leading-snug">
                    {study.title}
                  </h2>
                  <p className="text-sm text-secondary leading-relaxed">
                    {study.summary}
                  </p>
                  <p className="text-xs text-secondary/80 font-mono">
                    Scope: {study.scope}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-foreground/5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent">
                <span>View Full Case Study</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Contact showDirectAnchor={false} />
    </main>
  );
}
