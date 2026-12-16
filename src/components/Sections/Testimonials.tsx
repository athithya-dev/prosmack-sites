'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { getAssetPath, cn } from '@/lib/utils';

export interface ClientReview {
  id: string;
  name: string;
  designation: string;
  association: string;
  quote: string;
  imgSrc: string;
  relatedHref: string;
  relatedLabel: string;
}

export const PROSMACK_TESTIMONIALS: ClientReview[] = [
  {
    id: 'anjali',
    name: 'Miss. Anjali Natarajan',
    designation: 'Founder, RedLabs',
    association: 'Volyah Brand Growth',
    quote:
      "When it comes to building a brand, Prosmack does an ideal job. On time delivery, professionalism and perfection. Client meetings are handled with proper research and strategy for the brand development. They have a set of hardworking and creative employees. I've found the best place for Volyah. I would strongly suggest Prosmack for your brand growth.",
    imgSrc: '/testimonials/anjali.png',
    relatedHref: '/branding-agency-chennai/',
    relatedLabel: 'Branding & Brand Strategy',
  },
  {
    id: 'lakshmanan',
    name: 'S P Lakshmanan',
    designation: 'Journalist',
    association: 'Media & Strategic Communication',
    quote:
      'These guys have been really impressive. Good team, very prompt in responding to queries and respectful of time. They provide good ideas and they are very practical. They provide you with insights and suggestions that you otherwise wouldn’t think of. My experience has been fantastic!',
    imgSrc: '/testimonials/lakshmanan.png',
    relatedHref: '/advertising-and-campaigns/',
    relatedLabel: 'Advertising & Strategic Communication',
  },
  {
    id: 'bhoopalm',
    name: 'Bhoopalm',
    designation: 'Celebrity Photographer',
    association: 'Creative Direction & Digital Support',
    quote:
      'I highly recommend Prosmack. It completely fulfilled my criteria. Even if there were delays on my end, you guys were exceedingly patient. The pricing was reasonable, and all of our requests were satisfied. I would absolutely suggest you guys if someone asked me for anything comparable.',
    imgSrc: '/testimonials/bhoopalm.png',
    relatedHref: '/creative-production/',
    relatedLabel: 'Creative Production & Content',
  },
  {
    id: 'thenmozhi',
    name: 'Thenmozhi',
    designation: 'Journalist',
    association: 'Editorial & Campaign Delivery',
    quote:
      'Prosmack is one of the well recognised companies to ensure your project in the best possible way as you could ever expect. The professional expertise, they have, they execute and complete the project is way beyond description. Reliability is the key word for them.',
    imgSrc: '/testimonials/thenmozhi.png',
    relatedHref: '/work/',
    relatedLabel: 'Explore Selected Work',
  },
];

export default function Testimonials() {
  const [mobileIndex, setMobileIndex] = useState(0);

  const handlePrev = () => {
    setMobileIndex((prev) => (prev - 1 + PROSMACK_TESTIMONIALS.length) % PROSMACK_TESTIMONIALS.length);
  };

  const handleNext = () => {
    setMobileIndex((prev) => (prev + 1) % PROSMACK_TESTIMONIALS.length);
  };

  const activeMobileItem = PROSMACK_TESTIMONIALS[mobileIndex];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative w-full bg-background text-foreground py-16 sm:py-24 md:py-28 px-5 sm:px-8 lg:px-12 border-b border-foreground/10"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-10">
        {/* Heading */}
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
            Client Feedback
          </span>
          <h2
            id="testimonials-heading"
            className="font-satoshi font-black text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight text-foreground"
          >
            What our clients say about working with us.
          </h2>
        </div>

        {/* Desktop: Clean 2-column grid (no autoplay, scannable, strongest first) */}
        <div className="hidden md:grid md:grid-cols-2 gap-6">
          {PROSMACK_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl border border-foreground/10 bg-surface p-7 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <img
                    src={getAssetPath(item.imgSrc)}
                    alt={`Portrait of ${item.name}`}
                    loading="lazy"
                    className="w-14 h-14 rounded-full object-cover border border-foreground/20 shrink-0"
                  />
                  <div>
                    <h3 className="font-satoshi font-bold text-lg text-foreground leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs font-mono text-accent font-semibold">
                      {item.designation}
                    </p>
                    <p className="text-xs text-secondary mt-0.5">{item.association}</p>
                  </div>
                </div>

                <blockquote className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-foreground/10 flex items-center justify-between">
                <Link
                  href={item.relatedHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-accent transition-colors"
                >
                  <span>Related: {item.relatedLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile: Simple User-Controlled Carousel (No Autoplay) */}
        <div className="md:hidden flex flex-col gap-5">
          <article className="rounded-3xl border border-foreground/10 bg-surface p-6 flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <img
                src={getAssetPath(activeMobileItem.imgSrc)}
                alt={`Portrait of ${activeMobileItem.name}`}
                className="w-14 h-14 rounded-full object-cover border border-foreground/20 shrink-0"
              />
              <div>
                <h3 className="font-satoshi font-bold text-lg text-foreground leading-snug">
                  {activeMobileItem.name}
                </h3>
                <p className="text-xs font-mono text-accent font-semibold">
                  {activeMobileItem.designation}
                </p>
                <p className="text-xs text-secondary mt-0.5">{activeMobileItem.association}</p>
              </div>
            </div>

            <blockquote className="text-sm text-foreground/90 leading-relaxed">
              &ldquo;{activeMobileItem.quote}&rdquo;
            </blockquote>

            <div className="pt-4 border-t border-foreground/10">
              <Link
                href={activeMobileItem.relatedHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent"
              >
                <span>Related: {activeMobileItem.relatedLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {PROSMACK_TESTIMONIALS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMobileIndex(index)}
                  aria-label={`View testimonial from ${item.name}`}
                  className={cn(
                    'h-2 rounded-full transition-all cursor-pointer',
                    index === mobileIndex ? 'w-6 bg-accent' : 'w-2 bg-foreground/25'
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-foreground/15 bg-surface flex items-center justify-center text-foreground cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-foreground/15 bg-surface flex items-center justify-center text-foreground cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
