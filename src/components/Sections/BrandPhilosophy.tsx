'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { getAssetPath } from '@/lib/utils';
import { Reveal } from '@/components/MotionPrimitives';
import Magnetic from '@/components/Magnetic';

const floatingWords = [
  { text: 'Strategy', desktopPos: 'top-8 -left-4 md:-left-10', mobilePos: 'top-4 left-2' },
  { text: 'Clarity', desktopPos: 'top-20 -right-4 md:-right-10', mobilePos: 'top-16 right-2' },
  { text: 'Craft', desktopPos: 'bottom-24 -left-6 md:-left-12', mobilePos: 'bottom-24 left-2' },
  { text: 'Growth', desktopPos: 'bottom-10 -right-4 md:-right-8', mobilePos: 'bottom-10 right-2' },
];

export default function BrandPhilosophy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const canHover = window.matchMedia('(hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    const portrait = portraitRef.current;
    const xPortrait = portrait ? gsap.quickTo(portrait, 'x', { duration: 0.9, ease: 'power3.out' }) : null;
    const yPortrait = portrait ? gsap.quickTo(portrait, 'y', { duration: 0.9, ease: 'power3.out' }) : null;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;

      if (xPortrait && yPortrait) {
        xPortrait((clientX - window.innerWidth / 2) * 0.015);
        yPortrait((clientY - window.innerHeight / 2) * 0.015);
      }

      pillsRef.current.forEach((pillEl) => {
        if (!pillEl) return;
        const rect = pillEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - clientX;
        const dy = cy - clientY;
        const dist = Math.hypot(dx, dy);

        if (dist < 150 && dist > 0) {
          const power = (150 - dist) / 150;
          gsap.to(pillEl, {
            x: (dx / dist) * power * 28,
            y: (dy / dist) * power * 28,
            scale: 1.06,
            borderColor: 'rgba(234, 13, 35, 0.7)',
            duration: 0.3,
            ease: 'power2.out',
          });
        } else {
          gsap.to(pillEl, {
            x: 0,
            y: 0,
            scale: 1,
            borderColor: 'rgba(255, 255, 255, 0.14)',
            duration: 0.55,
            ease: 'power3.out',
          });
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      id="about"
      aria-labelledby="philosophy-heading"
      className="relative w-full bg-background text-foreground py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-foreground/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/3 -translate-y-1/2 w-[520px] h-[520px] bg-accent/6 rounded-full blur-[170px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Portrait with Interactive Studio Floating Pills */}
        <Reveal className="lg:col-span-5 w-full flex justify-center">
          <div className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-[4/5] flex items-center justify-center">
            <div
              ref={portraitRef}
              className="relative w-[82%] h-[88%] rounded-3xl overflow-hidden border border-foreground/15 bg-surface shadow-[0_28px_70px_rgba(0,0,0,0.5)] transform-gpu"
            >
              <Image
                src={getAssetPath('/philosophy_portrait.jpg')}
                alt="PROSMACK branding and creative direction team focus"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[11px] font-mono uppercase tracking-widest text-accent font-bold block mb-1">
                  Chennai Studio • Since 2016
                </span>
                <p className="text-sm text-white/90 font-medium">
                  Strategy, creative production and marketing execution under one roof.
                </p>
              </div>
            </div>

            {/* Interactive Desktop Floating Glass Pills */}
            {floatingWords.map((word, index) => (
              <div
                key={word.text}
                ref={(el) => {
                  if (el) pillsRef.current[index] = el;
                }}
                className={`hidden sm:flex items-center gap-2 absolute px-4 py-2 rounded-full bg-surface/90 backdrop-blur-xl border border-foreground/15 shadow-xl font-satoshi font-bold text-xs uppercase tracking-widest text-foreground select-none z-20 ${word.desktopPos}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>{word.text}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Right: Practical Brand Philosophy & About PROSMACK */}
        <Reveal delay={0.08} className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/25">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              Our Point of View &amp; Story
            </span>
          </div>

          <h2
            id="philosophy-heading"
            className="font-satoshi font-black text-3xl sm:text-4xl md:text-5xl text-foreground tracking-tight leading-[1.1]"
          >
            Good branding starts with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-red-500 to-orange-400">
              understanding the business.
            </span>
          </h2>

          <div className="w-16 h-[2.5px] bg-accent rounded-full" />

          <p className="text-base sm:text-lg text-secondary leading-relaxed">
            Good branding is not just about looking good. It is about knowing what your business stands for,
            communicating it clearly and making sure the right people remember you. At PROSMACK, every
            identity, campaign and piece of communication starts with understanding the business behind it.
          </p>

          {/* Proper About PROSMACK Glass Card */}
          <div className="w-full rounded-3xl border border-foreground/15 bg-surface/90 backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-4 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
            <h3 className="font-satoshi font-black text-xl text-foreground">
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
              <Magnetic range={40}>
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/15 border border-accent/35 hover:bg-accent hover:text-white text-xs font-satoshi font-bold uppercase tracking-wider text-accent transition-colors"
                >
                  <span>Meet Our Approach &amp; Leadership</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
