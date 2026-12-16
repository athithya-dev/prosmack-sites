'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CORE_FIVE_PILLARS } from '@/data/services';
import { getAssetPath } from '@/lib/utils';

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full bg-background text-foreground py-16 sm:py-24 md:py-28 px-5 sm:px-8 lg:px-12 border-b border-foreground/10"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              Our Five Service Pillars
            </span>
            <h2
              id="services-heading"
              className="font-satoshi font-black text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight text-foreground"
            >
              Clear capabilities built around real business outcomes.
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              Every service connects strategy, creative production and execution without duplicated jargon.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/seo-services-chennai/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-foreground/15 bg-surface hover:border-accent/50 text-xs font-semibold text-foreground transition-colors"
            >
              <span>SEO Services in Chennai</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background hover:bg-accent hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Five Consolidated Service Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_FIVE_PILLARS.map((pillar) => (
            <Link
              key={pillar.id}
              href={pillar.href}
              className="group rounded-3xl border border-foreground/10 bg-surface overflow-hidden flex flex-col justify-between hover:border-accent/50 transition-all shadow-lg"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-card">
                  <Image
                    src={getAssetPath(pillar.image)}
                    alt={pillar.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs font-mono font-bold text-white">
                    {pillar.number}
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <h3 className="font-satoshi font-black text-xl sm:text-2xl text-foreground group-hover:text-accent transition-colors leading-snug">
                    {pillar.name}
                  </h3>
                  <p className="text-xs font-mono text-accent font-semibold">
                    {pillar.includes}
                  </p>
                  <p className="text-sm text-secondary leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent transition-colors border-t border-foreground/5 mt-auto">
                <span>Explore {pillar.shortName}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
