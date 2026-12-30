'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import Magnetic from '../Magnetic';
import { CASE_STUDIES } from '@/data/work';
import { getAssetPath, cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

const marqueeItems = [
  'Branding & Brand Strategy',
  'Digital Marketing & Growth',
  'Advertising & Strategic Communication',
  'Creative Production & Content',
  'Leadership & Political Branding',
  'Chennai Studio • Since 2016',
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const bgText = bgTextRef.current;
    if (!container || !bgText || typeof window === 'undefined') return;

    const canHover = window.matchMedia('(hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    const xTo = gsap.quickTo(bgText, 'x', { duration: 1.0, ease: 'power3.out' });
    const yTo = gsap.quickTo(bgText, 'y', { duration: 1.0, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      xTo((clientX - window.innerWidth / 2) * -0.025);
      yTo((clientY - window.innerHeight / 2) * -0.025);

      const rect = container.getBoundingClientRect();
      container.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
      container.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveProject((prev) => (prev + 1) % CASE_STUDIES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const currentStudy = CASE_STUDIES[activeProject];

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full bg-background text-foreground pt-28 sm:pt-32 md:pt-36 border-b border-foreground/10 overflow-hidden studio-grid"
      style={{
        backgroundImage:
          'radial-gradient(circle 540px at var(--mouse-x, 75%) var(--mouse-y, 32%), var(--hero-gradient), transparent 72%)',
      }}
    >
      {/* Subtle Ambient Background Outlined Wordmark */}
      <div
        ref={bgTextRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex flex-col justify-center items-end pr-6 opacity-40 z-0 overflow-hidden"
      >
        <span className="text-outline font-satoshi font-black text-[18vw] md:text-[13vw] leading-none tracking-tighter uppercase whitespace-nowrap opacity-25">
          PROSMACK
        </span>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Clear Value Proposition & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left gap-5 sm:gap-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-foreground/15 bg-surface/85 backdrop-blur-md text-xs font-mono uppercase tracking-widest text-secondary shadow-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span>Chennai Branding &amp; Marketing Partner</span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
            className="font-satoshi font-black text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] tracking-tight leading-[1.05] text-foreground max-w-2xl"
          >
            Branding and marketing that help businesses{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-red-500 to-orange-400">
              grow.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
            className="text-base sm:text-lg text-secondary leading-relaxed max-w-xl font-normal"
          >
            PROSMACK is a Chennai-based branding and marketing agency helping businesses build clear
            identities, communicate with confidence and reach the right audience.
          </motion.p>

          {/* Two Clear Actionable CTAs (Immediately visible on mobile) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto pt-1"
          >
            <Magnetic range={50}>
              <Link
                href="/contact/"
                onClick={() => trackEvent('contact_click', { method: 'hero_primary_cta', location: 'hero' })}
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-accent hover:bg-accent/90 text-white font-satoshi font-bold text-sm uppercase tracking-wider shadow-[0_12px_32px_rgba(234,13,35,0.38)] transition-all active:scale-[0.97]"
              >
                <span>Discuss a Project</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Magnetic>

            <Magnetic range={50}>
              <Link
                href="/work/"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-foreground/20 bg-surface/85 backdrop-blur-md hover:border-foreground/45 text-foreground font-satoshi font-bold text-sm uppercase tracking-wider transition-all active:scale-[0.97]"
              >
                <span>Explore Our Work</span>
                <ArrowRight
                  className="w-4 h-4 opacity-70 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </Link>
            </Magnetic>
          </motion.div>

          {/* Proof Line */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex items-start sm:items-center gap-2.5 pt-2 text-xs sm:text-sm text-secondary"
          >
            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>
              Branding, digital marketing, advertising and creative production. Serving clients since 2016.
            </span>
          </motion.div>
        </div>

        {/* Right: Interactive Selected Client Work Stage */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="lg:col-span-5 w-full"
        >
          <div className="relative rounded-3xl border border-foreground/15 bg-surface/90 backdrop-blur-xl shadow-[0_28px_70px_rgba(0,0,0,0.45)] overflow-hidden">
            {/* Showcase Image Frame */}
            <Link href={`/work/${currentStudy.slug}/`} className="block relative aspect-[4/3] w-full overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStudy.slug}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={getAssetPath(currentStudy.image)}
                    alt={currentStudy.imageAlt}
                    fill
                    priority={activeProject === 0}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/15 pointer-events-none" />

              {/* Top Overlay Pill */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-widest text-white">
                  {currentStudy.industry}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-accent text-[11px] font-mono font-bold text-white">
                  0{activeProject + 1} / 0{CASE_STUDIES.length}
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-5 right-5 z-10 text-white">
                <span className="text-[11px] font-mono uppercase tracking-widest text-accent font-bold block mb-1">
                  {currentStudy.role}
                </span>
                <p className="font-satoshi font-black text-xl sm:text-2xl text-white leading-tight">
                  {currentStudy.client}
                </p>
                <p className="text-xs sm:text-sm text-white/80 line-clamp-2 mt-1">
                  {currentStudy.summary}
                </p>
              </div>
            </Link>

            {/* Interactive Controls Bar */}
            <div className="px-5 py-3.5 bg-background/85 border-t border-foreground/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {CASE_STUDIES.map((study, idx) => (
                  <button
                    key={study.slug}
                    type="button"
                    onClick={() => setActiveProject(idx)}
                    aria-label={`View ${study.client} project`}
                    className={cn(
                      'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                      idx === activeProject
                        ? 'w-7 bg-accent'
                        : 'w-2 bg-foreground/25 hover:bg-foreground/45'
                    )}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveProject((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length)
                  }
                  aria-label="Previous featured project"
                  className="w-8 h-8 rounded-full border border-foreground/15 bg-surface hover:border-accent hover:text-accent flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveProject((prev) => (prev + 1) % CASE_STUDIES.length)}
                  aria-label="Next featured project"
                  className="w-8 h-8 rounded-full border border-foreground/15 bg-surface hover:border-accent hover:text-accent flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Seamless GPU-Composited Studio Ticker Strip */}
      <div className="relative z-10 w-full border-t border-foreground/10 bg-surface/65 backdrop-blur-md py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-secondary font-semibold whitespace-nowrap">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
