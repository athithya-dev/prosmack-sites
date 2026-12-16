'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '@/data/work';
import { getAssetPath } from '@/lib/utils';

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
      className="relative w-full bg-surface/40 text-foreground py-16 sm:py-24 md:py-28 px-5 sm:px-8 lg:px-12 border-b border-foreground/10"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              Selected Case Studies
            </span>
            <h2
              id="work-heading"
              className="font-satoshi font-black text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight text-foreground"
            >
              Work built around clear briefs and practical execution.
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              Explore how we approach campaign planning, digital promotion and brand communication across sectors.
            </p>
          </div>

          <Link
            href="/work/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background hover:bg-accent hover:text-white text-xs font-bold uppercase tracking-wider transition-colors self-start md:self-auto shrink-0"
          >
            <span>Explore All Case Studies</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 2x2 Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDIES.map((study) => (
            <Link
              key={study.slug}
              href={`/work/${study.slug}/`}
              className="group rounded-3xl border border-foreground/10 bg-background overflow-hidden flex flex-col justify-between hover:border-accent/50 transition-all shadow-lg"
            >
              <div>
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-card">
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

                <div className="p-6 flex flex-col gap-3">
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

              <div className="px-6 pb-6 pt-3 border-t border-foreground/5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent transition-colors">
                <span>Read Case Study</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>

        {/* Client Logos Strip */}
        <div className="pt-6 border-t border-foreground/10 flex flex-col gap-5">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-secondary text-center">
            Selected Brands &amp; Organisations We Have Worked With
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-center">
            {clientStrip.map((logo) => (
              <div
                key={logo.name}
                className="h-20 rounded-2xl border border-foreground/10 bg-[#0d0d0d] px-4 flex items-center justify-center"
              >
                <img
                  src={getAssetPath(logo.image)}
                  alt={logo.name}
                  loading="lazy"
                  className="max-h-11 w-auto object-contain opacity-90"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
