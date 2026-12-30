'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CORE_FIVE_PILLARS } from '@/data/services';
import { getAssetPath, cn } from '@/lib/utils';
import { Reveal, SpotlightCard } from '@/components/MotionPrimitives';
import Magnetic from '@/components/Magnetic';

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full bg-background text-foreground py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-foreground/10 overflow-hidden"
    >
      {/* Subtle Ambient Accent Glow */}
      <div className="pointer-events-none absolute top-1/4 right-0 w-[440px] h-[440px] bg-accent/6 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-12 sm:gap-14">
        {/* Section Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3.5">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-accent/10 border border-accent/25">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
                Our Five Service Pillars
              </span>
            </div>
            <h2
              id="services-heading"
              className="font-satoshi font-black text-3xl sm:text-5xl tracking-tight leading-tight text-foreground"
            >
              Clear capabilities built around{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-red-500 to-orange-400">
                real business outcomes.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              Every service connects strategy, creative production and execution without duplicated jargon.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/seo-services-chennai/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-foreground/15 bg-surface hover:border-accent/50 text-xs font-semibold text-foreground transition-colors"
            >
              <span>SEO Services in Chennai</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Magnetic range={45}>
              <Link
                href="/services/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background hover:bg-accent hover:text-white text-xs font-satoshi font-bold uppercase tracking-wider transition-colors"
              >
                <span>View All Services</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Magnetic>
          </div>
        </Reveal>

        {/* Balanced 12-Column Editorial Bento Grid (2 featured top + 3 bottom = 5 pillars) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {CORE_FIVE_PILLARS.map((pillar, idx) => {
            const isTopRow = idx < 2;
            return (
              <Reveal
                key={pillar.id}
                delay={idx * 0.06}
                className={cn(isTopRow ? 'lg:col-span-6' : 'lg:col-span-4')}
              >
                <Link href={pillar.href} className="group block h-full">
                  <SpotlightCard className="h-full rounded-3xl border border-foreground/10 bg-surface/95 hover:border-accent/50 hover:-translate-y-1 shadow-xl">
                    <div>
                      <div
                        className={cn(
                          'relative w-full overflow-hidden bg-card',
                          isTopRow ? 'h-56 sm:h-64' : 'h-48 sm:h-52'
                        )}
                      >
                        <Image
                          src={getAssetPath(pillar.image)}
                          alt={pillar.imageAlt}
                          fill
                          loading="lazy"
                          sizes={
                            isTopRow
                              ? '(max-width: 1024px) 100vw, 50vw'
                              : '(max-width: 1024px) 100vw, 33vw'
                          }
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15" />

                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                          <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs font-mono font-bold text-white">
                            {pillar.number}
                          </span>
                          <span className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-accent group-hover:border-accent transition-colors">
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </div>

                        <div className="absolute bottom-4 left-5 right-5">
                          <span className="text-[11px] font-mono uppercase tracking-widest text-accent font-bold">
                            {pillar.shortName}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 sm:p-7 flex flex-col gap-3">
                        <h3 className="font-satoshi font-black text-xl sm:text-2xl text-foreground group-hover:text-accent transition-colors leading-snug">
                          {pillar.name}
                        </h3>
                        <p className="text-xs font-mono text-accent/90 font-semibold">
                          {pillar.includes}
                        </p>
                        <p className="text-sm text-secondary leading-relaxed">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-foreground/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent transition-colors">
                      <span>Explore {pillar.shortName}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </SpotlightCard>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
