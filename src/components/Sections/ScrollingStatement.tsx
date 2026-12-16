'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const outcomePillars = [
  {
    label: 'Attention',
    summary: 'Get noticed by the people who matter.',
    href: '/advertising-and-campaigns/',
    linkText: 'Advertising & Campaigns',
  },
  {
    label: 'Authority',
    summary: 'Build trust through consistent, credible communication.',
    href: '/work/',
    linkText: 'See Case Studies',
  },
  {
    label: 'Influence',
    summary: 'Turn audience interest into meaningful engagement.',
    href: '/digital-marketing-agency-chennai/',
    linkText: 'Digital Marketing',
  },
  {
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
      className="relative w-full bg-surface/50 text-foreground py-16 sm:py-20 md:py-24 px-5 sm:px-8 lg:px-12 border-b border-foreground/10"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-10">
        {/* Concise Positioning Header */}
        <div className="max-w-3xl flex flex-col gap-4">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
            What We Help You Achieve
          </span>
          <h2
            id="achieve-heading"
            className="font-satoshi font-black text-2xl sm:text-4xl md:text-5xl tracking-tight leading-tight text-foreground"
          >
            Make your brand easier to notice, understand and remember.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-secondary leading-relaxed">
            We help businesses define what makes them different, express it consistently and take that
            message into the market through design, content and campaigns.
          </p>
        </div>

        {/* Four Plain-Language Outcome Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {outcomePillars.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group rounded-2xl border border-foreground/10 bg-background p-6 flex flex-col justify-between gap-4 hover:border-accent/50 transition-colors"
            >
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent">
                  {item.label}
                </span>
                <p className="font-satoshi font-bold text-lg text-foreground leading-snug">
                  {item.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary group-hover:text-accent transition-colors">
                <span>{item.linkText}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
