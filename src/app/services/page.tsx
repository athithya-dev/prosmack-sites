import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CORE_FIVE_PILLARS, getServiceBySlug } from '@/data/services';
import { getAssetPath } from '@/lib/utils';
import Contact from '@/components/Sections/Contact';

export const metadata: Metadata = {
  title: 'Services — Branding, Digital Marketing, Advertising & Production | PROSMACK',
  description:
    'Explore PROSMACK’s five core service pillars in Chennai: branding & strategy, digital marketing & SEO, advertising & campaigns, creative production, and leadership branding.',
  alternates: {
    canonical: '/services/',
  },
};

export default function ServicesOverviewPage() {
  const seoService = getServiceBySlug('seo-services-chennai');

  return (
    <main className="flex-1 w-full flex flex-col pt-20 sm:pt-24">
      <section className="w-full bg-background py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto flex flex-col gap-5">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
            Services Overview
          </span>
          <h1 className="font-satoshi font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-foreground max-w-3xl">
            Five core service pillars built for business growth.
          </h1>
          <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-2xl">
            We combine brand strategy, creative production and marketing execution under clear, practical
            deliverables—with dedicated pages for every core capability.
          </p>
        </div>
      </section>

      <section className="w-full bg-surface/40 py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_FIVE_PILLARS.map((pillar) => (
            <Link
              key={pillar.id}
              href={pillar.href}
              className="group rounded-3xl border border-foreground/10 bg-background overflow-hidden flex flex-col justify-between hover:border-accent/50 transition-all shadow-lg"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-card">
                  <Image
                    src={getAssetPath(pillar.image)}
                    alt={pillar.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 text-xs font-mono font-bold text-white border border-white/15">
                    {pillar.number}
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <h2 className="font-satoshi font-black text-xl sm:text-2xl text-foreground group-hover:text-accent transition-colors">
                    {pillar.name}
                  </h2>
                  <p className="text-xs font-mono text-accent font-semibold">
                    {pillar.includes}
                  </p>
                  <p className="text-sm text-secondary leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-foreground/5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent">
                <span>View Service Details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </Link>
          ))}

          {seoService && (
            <Link
              href={seoService.href}
              className="group rounded-3xl border border-accent/30 bg-background overflow-hidden flex flex-col justify-between hover:border-accent transition-all shadow-lg"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-card">
                  <Image
                    src={getAssetPath(seoService.image)}
                    alt={seoService.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent text-xs font-mono font-bold text-white">
                    SPECIALIST SEO
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <h2 className="font-satoshi font-black text-xl sm:text-2xl text-foreground group-hover:text-accent transition-colors">
                    {seoService.name}
                  </h2>
                  <p className="text-xs font-mono text-accent font-semibold">
                    {seoService.includes}
                  </p>
                  <p className="text-sm text-secondary leading-relaxed">
                    {seoService.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-foreground/5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent">
                <span>View SEO Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </Link>
          )}
        </div>
      </section>

      <Contact showDirectAnchor={false} />
    </main>
  );
}
