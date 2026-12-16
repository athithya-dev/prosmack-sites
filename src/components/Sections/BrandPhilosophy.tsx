'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getAssetPath } from '@/lib/utils';

export default function BrandPhilosophy() {
  return (
    <section
      id="about"
      aria-labelledby="philosophy-heading"
      className="relative w-full bg-background text-foreground py-16 sm:py-24 md:py-28 px-5 sm:px-8 lg:px-12 border-b border-foreground/10"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Agency Visual */}
        <div className="lg:col-span-5 w-full">
          <div className="relative aspect-[4/5] max-w-md mx-auto rounded-3xl overflow-hidden border border-foreground/15 bg-surface shadow-2xl">
            <Image
              src={getAssetPath('/philosophy_portrait.jpg')}
              alt="PROSMACK branding and creative direction team focus"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <span className="text-[11px] font-mono uppercase tracking-widest text-accent font-bold block mb-1">
                Chennai Studio • Since 2016
              </span>
              <p className="text-sm text-white/90 font-medium">
                Strategy, creative production and marketing execution under one roof.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Practical Brand Philosophy & About PROSMACK */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
            Our Point of View &amp; Story
          </span>

          <h2
            id="philosophy-heading"
            className="font-satoshi font-black text-3xl sm:text-4xl md:text-5xl text-foreground tracking-tight leading-[1.12]"
          >
            Good branding starts with understanding the business.
          </h2>

          <p className="text-base sm:text-lg text-secondary leading-relaxed">
            Good branding is not just about looking good. It is about knowing what your business stands for,
            communicating it clearly and making sure the right people remember you. At PROSMACK, every
            identity, campaign and piece of communication starts with understanding the business behind it.
          </p>

          {/* Proper About PROSMACK Block */}
          <div className="w-full rounded-2xl border border-foreground/10 bg-surface p-6 sm:p-7 flex flex-col gap-3">
            <h3 className="font-satoshi font-bold text-lg sm:text-xl text-foreground">
              About PROSMACK
            </h3>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              PROSMACK is a Chennai-based branding and marketing agency working with clients since 2016. We
              bring brand strategy, creative thinking and marketing execution together. Our work spans brand
              identity, digital marketing, advertising, content and strategic communication. Before we start
              designing or campaigning, we take time to understand the business, its audience and the problem
              that needs to be solved.
            </p>
            <div className="pt-2">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent hover:underline"
              >
                <span>Meet Our Approach &amp; Leadership</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
