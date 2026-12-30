'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '@/data/work';
import { getAssetPath } from '@/lib/utils';
import { Reveal, SpotlightCard } from '@/components/MotionPrimitives';
import Magnetic from '@/components/Magnetic';

const clientStrip = [
  { name: 'KMS Hakkim Kalyana Biriyani', image: '/clients/kms_hakkim.png' },
  { name: 'Homepreneur Awards', image: '/clients/homepreneur_dark.png' },
  { name: "St. Britto's Academy CBSE", image: '/clients/st_brittos_dark.png' },
  { name: 'AIBOC', image: '/clients/aiboc_dark.png' },
  { name: 'Sayara Herbal Beauty Care', image: '/clients/sayara_dark.png' },
];

export default function FeaturedWork() {
  return (
    <section
      id="featured-work"
      aria-labelledby="work-heading"
      className="relative w-full bg-surface/40 text-foreground py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-foreground/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute bottom-1/4 left-0 w-[440px] h-[440px] bg-accent/6 rounded-full blur-[160px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-12 sm:gap-14">
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3.5">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-accent/10 border border-accent/25">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
                Selected Case Studies
              </span>
            </div>
            <h2
              id="work-heading"
              className="font-satoshi font-black text-3xl sm:text-5xl tracking-tight leading-tight text-foreground"
            >
              Work built around{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-red-500 to-orange-400">
                clear briefs and execution.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              Explore how we approach campaign planning, digital promotion and brand communication across sectors.
            </p>
          </div>

          <Magnetic range={45}>
            <Link
              href="/work/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background hover:bg-accent hover:text-white text-xs font-satoshi font-bold uppercase tracking-wider transition-colors self-start lg:self-auto shrink-0"
            >
              <span>Explore All Case Studies</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Magnetic>
        </Reveal>

        {/* Editorial 2x2 Case Study Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {CASE_STUDIES.map((study, idx) => (
            <Reveal key={study.slug} delay={idx * 0.06}>
              <Link href={`/work/${study.slug}/`} className="group block h-full">
                <SpotlightCard className="h-full rounded-3xl border border-foreground/10 bg-background/95 hover:border-accent/50 hover:-translate-y-1 shadow-xl">
                  <div>
                    <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-card">
                      <Image
                        src={getAssetPath(study.image)}
                        alt={study.imageAlt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                      <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-accent group-hover:border-accent transition-colors">
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </div>

                      <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-white">
                        <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15">
                          {study.industry}
                        </span>
                        <span className="text-xs font-mono text-white/85 bg-black/50 px-2.5 py-1 rounded-full">
                          {study.timeframe}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 flex flex-col gap-3">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
                        {study.role}
                      </span>
                      <h3 className="font-satoshi font-black text-xl sm:text-2xl text-foreground group-hover:text-accent transition-colors leading-snug">
                        {study.client}
                      </h3>
                      <p className="text-sm text-secondary leading-relaxed">
                        {study.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-foreground/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent transition-colors">
                    <span>Read Case Study</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </SpotlightCard>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Client Logos Infinite Marquee Strip */}
        <Reveal className="pt-8 border-t border-foreground/10 flex flex-col gap-6">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-secondary text-center">
            Selected Brands &amp; Organisations We Have Worked With
          </p>

          <div className="relative w-full overflow-hidden">
            <div className="animate-marquee flex items-center gap-5">
              {[...clientStrip, ...clientStrip, ...clientStrip].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  className="h-20 w-48 sm:w-52 shrink-0 rounded-2xl border border-white/10 bg-[#0d0d10] px-5 flex items-center justify-center group hover:border-accent/40 transition-colors"
                >
                  <img
                    src={getAssetPath(logo.image)}
                    alt={logo.name}
                    loading="lazy"
                    className="max-h-11 w-auto object-contain grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
