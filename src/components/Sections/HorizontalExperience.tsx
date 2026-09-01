'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


const slides = [
  {
    num: '01',
    title: 'Brand Identity',
    tag: 'VISUAL SYSTEMS / TYPOGRAPHY / LOGO DESIGN',
    desc: 'Creating distinct visual dialects that translate brand essence into premium design signatures.',
  },
  {
    num: '02',
    title: 'Advertising',
    tag: 'CAMPAIGNS / EDITORIALS / EXPERIENTIAL',
    desc: 'Crafting unforgettable stories that hook user interest and build immediate brand resonance.',
  },
  {
    num: '03',
    title: 'Creative Direction',
    tag: 'ART DIRECTION / VISIONING / STYLING',
    desc: 'Establishing unified aesthetic guidelines that command respect and elevate project luxury.',
  },
  {
    num: '04',
    title: 'Campaign Strategy',
    tag: 'AUDIENCE INSIGHTS / PLATFORM ENGAGEMENT',
    desc: 'Architecting systematic communication flows that build consistent attention channels.',
  },
  {
    num: '05',
    title: 'Personal Branding',
    tag: 'EXECUTIVE PROFILES / INFLUENCE SYSTEMS',
    desc: 'Developing cohesive public personas that establish leaders as undisputed market authorities.',
  },
];

export default function HorizontalExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);

  // GSAP Horizontal Pinning ONLY for desktop (>=1024px)
  useEffect(() => {
    const container = containerRef.current;
    const scrollSection = scrollSectionRef.current;
    if (!container || !scrollSection) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollDistance = () => scrollSection.scrollWidth - window.innerWidth;

      gsap.to(scrollSection, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative w-full bg-background overflow-hidden border-t border-foreground/10"
    >
      {/* ── MOBILE / TABLET VIEW (< 1024px) ─────────────────────────── */}
      <div className="lg:hidden w-full py-16 sm:py-24 px-5 sm:px-8 flex flex-col items-center">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 max-w-xl px-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-accent uppercase">
              Core Capabilities
            </span>
          </div>
          <h2 className="text-3xl xs:text-4xl sm:text-5xl font-black font-satoshi uppercase tracking-tight text-foreground leading-tight text-center">
            Strategic Brand <br />
            <span className="text-accent">Experience</span>
          </h2>
        </div>

        {/* Stacked Mobile Experience Cards with Generous Centered Spacing */}
        <div className="w-full max-w-lg flex flex-col gap-7 sm:gap-8">
          {slides.map((slide) => (
            <div
              key={slide.num}
              className="relative w-full rounded-3xl border border-white/10 bg-surface/90 backdrop-blur-xl p-6 sm:p-8 flex flex-col items-center text-center gap-4 shadow-2xl overflow-hidden"
            >
              {/* Subtle background number watermark */}
              <div className="absolute top-2 right-4 text-7xl font-black text-outline opacity-10 pointer-events-none select-none">
                {slide.num}
              </div>

              {/* Header Badge */}
              <div className="flex items-center justify-center w-full z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent font-mono text-xs font-bold tracking-widest uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span>EXPERIENCE — {slide.num}</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="font-satoshi font-black text-2xl sm:text-3xl text-foreground uppercase tracking-tight leading-tight text-center z-10">
                {slide.title}
              </h3>

              {/* Subtag Badges */}
              <div className="flex flex-wrap items-center justify-center gap-2 z-10">
                {slide.tag.split(' / ').map((subtag) => (
                  <span
                    key={subtag}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-wider text-secondary uppercase bg-foreground/[0.06] px-3 py-1 rounded-full border border-white/10"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent/80" />
                    {subtag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="text-secondary text-sm sm:text-base font-normal leading-relaxed text-center z-10 text-foreground/80">
                {slide.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── DESKTOP VIEW (Pinned Horizontal Canvas >= 1024px) ────────── */}
      <div className="hidden lg:block w-full">
        <div
          ref={scrollSectionRef}
          className="flex h-screen w-[500vw] transform-gpu will-change-transform"
        >
          {slides.map((slide, index) => (
            <div
              key={slide.num}
              className="relative w-screen h-screen flex flex-col justify-between py-16 md:py-20 px-10 md:px-16 border-r border-foreground/10 select-none overflow-hidden"
            >
              {/* Massive Outline Background Number */}
              <div className="absolute top-0 right-0 text-[35vw] font-black text-outline opacity-5 leading-none translate-x-[15%] translate-y-[-10%] pointer-events-none select-none">
                {slide.num}
              </div>

              {/* Top Bar Header */}
              <div className="flex items-center justify-between border-b border-foreground/10 pb-6 w-full z-10">
                <span className="text-accent font-satoshi text-sm tracking-[0.25em] uppercase font-bold">
                  EXPERIENCE — {slide.num}
                </span>
                <span className="text-secondary text-xs tracking-widest uppercase font-mono">
                  PROSMACK STUDIO
                </span>
              </div>

              {/* Main Content Body */}
              <div className="max-w-4xl w-full z-10 my-auto">
                <span className="text-sm tracking-[0.2em] text-secondary uppercase font-semibold block mb-4">
                  {slide.tag}
                </span>
                <h3 className="font-satoshi font-black text-6xl md:text-7xl lg:text-8xl text-foreground uppercase tracking-tight leading-[1.05] mb-6">
                  {slide.title}
                </h3>
                <p className="text-secondary text-base md:text-lg leading-relaxed max-w-xl font-normal">
                  {slide.desc}
                </p>
              </div>

              {/* Bottom Progress details */}
              <div className="flex items-end justify-between w-full z-10">
                <div className="flex gap-4 items-center">
                  {slides.map((s, i) => (
                    <div
                      key={s.num}
                      className={`h-[3px] rounded-full transition-all duration-500 ${
                        i === index ? 'w-12 bg-accent' : 'w-4 bg-foreground/15'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-secondary font-satoshi text-xs uppercase tracking-widest">
                  SCROLL TO NAVIGATE
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


