'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getAssetPath } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full bg-background text-foreground pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 md:pb-24 px-5 sm:px-8 lg:px-12 border-b border-foreground/10 overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle 520px at 80% 25%, var(--hero-gradient), transparent 80%)',
      }}
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Clear Value Proposition & Primary Actions (visible immediately above fold) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left gap-5 sm:gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-foreground/15 bg-surface/80 text-xs font-mono uppercase tracking-wider text-secondary">
            <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
            <span>Chennai Branding & Marketing Partner</span>
          </div>

          <h1 className="font-satoshi font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-foreground max-w-2xl">
            Branding and marketing that help businesses{' '}
            <span className="text-accent">grow.</span>
          </h1>

          <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-xl font-normal">
            PROSMACK is a Chennai-based branding and marketing agency helping businesses build clear
            identities, communicate with confidence and reach the right audience.
          </p>

          {/* Two clear CTAs visible without scrolling on mobile & desktop */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto pt-1">
            <Link
              href="/contact/"
              onClick={() => trackEvent('contact_click', { method: 'hero_primary_cta', location: 'hero' })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent hover:bg-accent/90 text-white font-satoshi font-bold text-sm uppercase tracking-wider shadow-lg shadow-accent/25 transition-all active:scale-[0.98]"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/work/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-foreground/20 bg-surface hover:border-foreground/40 text-foreground font-satoshi font-bold text-sm uppercase tracking-wider transition-all active:scale-[0.98]"
            >
              <span>Explore Our Work</span>
            </Link>
          </div>

          {/* Proof Line */}
          <div className="flex items-start sm:items-center gap-2.5 pt-2 text-xs sm:text-sm text-secondary">
            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>
              Branding, digital marketing, advertising and creative production. Serving clients since 2016.
            </span>
          </div>
        </div>

        {/* Right: Single Strong Project Visual Focal Point */}
        <div className="lg:col-span-5 w-full">
          <Link
            href="/work/"
            className="group block relative rounded-3xl overflow-hidden border border-foreground/15 bg-surface shadow-2xl"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={getAssetPath('/services_branding.jpg')}
                alt="Selected brand identity and campaign work by PROSMACK"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            </div>

            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white flex items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-accent font-bold block mb-1">
                  Selected Client Work
                </span>
                <p className="font-satoshi font-bold text-base sm:text-lg leading-snug text-white">
                  IRCTC, TTDC, Tata Hexa &amp; SBI Home Loans
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-colors">
                <ArrowRight className="w-4 h-4 text-white" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
