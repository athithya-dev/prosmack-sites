'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal, SpotlightCard } from '@/components/MotionPrimitives';

const outcomePillars = [
  {
    num: '01',
    label: 'Attention',
    summary: 'Get noticed by the people who matter.',
    href: '/advertising-and-campaigns/',
    linkText: 'Advertising & Campaigns',
  },
  {
    num: '02',
    label: 'Authority',
    summary: 'Build trust through consistent, credible communication.',
    href: '/work/',
    linkText: 'See Case Studies',
  },
  {
    num: '03',
    label: 'Influence',
    summary: 'Turn audience interest into meaningful engagement.',
    href: '/digital-marketing-agency-chennai/',
    linkText: 'Digital Marketing',
  },
  {
    num: '04',
    label: 'Identity',
    summary: 'Give your business a clear and recognisable identity.',
    href: '/branding-agency-chennai/',
    linkText: 'Branding & Strategy',
  },
];

export default function ScrollingStatement() {
  return (
    <section
      aria-labelledby="achieve-heading"
      className="relative w-full bg-surface/50 text-foreground py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b border-foreground/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[240px] bg-accent/8 rounded-full blur-[130px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-12">
        <Reveal className="max-w-3xl flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-accent/10 border border-accent/25">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              What We Help You Achieve
            </span>
          </div>
          <h2
            id="achieve-heading"
            className="font-satoshi font-black text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight text-foreground"
          >
            Make your brand easier to notice, understand and remember.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-secondary leading-relaxed">
            We help businesses define what makes them different, express it consistently and take that
            message into the market through design, content and campaigns.
          </p>
        </Reveal>

        {/* Four Interactive Bento Spotlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {outcomePillars.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.06}>
              <Link href={item.href} className="group block h-full">
                <SpotlightCard className="h-full rounded-3xl border border-foreground/10 bg-background/95 hover:border-accent/50 hover:-translate-y-1 p-6 sm:p-7 shadow-lg">
                  {/* Giant Subtle Number Watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-2 right-4 font-satoshi font-black text-6xl text-outline opacity-35 group-hover:opacity-60 transition-opacity"
                  >
                    {item.num}
                  </span>

                  <div className="flex flex-col gap-3 pt-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent">
                      {item.label}
                    </span>
                    <p className="font-satoshi font-bold text-lg sm:text-xl text-foreground leading-snug">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-foreground/10 flex items-center justify-between text-xs font-semibold text-secondary group-hover:text-accent transition-colors">
                    <span>{item.linkText}</span>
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
      </div>
    </section>
  );
}
