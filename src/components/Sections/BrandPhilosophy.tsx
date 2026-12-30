'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { getAssetPath } from '@/lib/utils';

// Original positions for mobile floating text
const mobilePhilosophyWords = [
  { text: 'Influence', top: '10%', left: '2%' },
  { text: 'Authority', top: '25%', left: '58%' },
  { text: 'Vision', top: '75%', left: '2%' },
  { text: 'Growth', top: '70%', left: '56%' },
  { text: 'Recognition', top: '42%', left: '0%' },
];

// PC Desktop positions for sleek floating glass pills
const pcPhilosophyWords = [
  { text: 'Influence', positionClass: 'top-6 -left-6 md:-left-10' },
  { text: 'Authority', positionClass: 'top-16 -right-6 md:-right-10' },
  { text: 'Vision', positionClass: 'bottom-10 -left-6 md:-left-8' },
  { text: 'Growth', positionClass: 'bottom-14 -right-6 md:-right-8' },
  { text: 'Recognition', positionClass: 'top-1/2 -left-12 md:-left-16 -translate-y-1/2' },
];

export default function BrandPhilosophy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement[]>([]);
  const portraitContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isHoverable = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;
    if (!isHoverable) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;

      // Interactive Word Push Physics (Desktop)
      wordsRef.current.forEach((wordEl) => {
        if (!wordEl) return;

        const rect = wordEl.getBoundingClientRect();
        const wordX = rect.left + rect.width / 2;
        const wordY = rect.top + rect.height / 2;

        const diffX = wordX - clientX;
        const diffY = wordY - clientY;
        const distance = Math.hypot(diffX, diffY);

        const threshold = 160;
        if (distance < threshold) {
          const power = (threshold - distance) / threshold;
          const pushX = (diffX / distance) * power * 45;
          const pushY = (diffY / distance) * power * 45;

          gsap.to(wordEl, {
            x: pushX,
            y: pushY,
            scale: 1.08,
            color: 'var(--accent)',
            textShadow: '0 0 15px rgba(234, 13, 35, 0.4)',
            duration: 0.35,
            ease: 'power2.out',
          });
        } else {
          gsap.to(wordEl, {
            x: 0,
            y: 0,
            scale: 1,
            color: 'var(--foreground)',
            textShadow: 'none',
            duration: 0.7,
            ease: 'power3.out',
          });
        }
      });

      // Parallax effect on Portrait Image
      if (portraitContainerRef.current) {
        const moveX = (clientX - window.innerWidth / 2) * 0.015;
        const moveY = (clientY - window.innerHeight / 2) * 0.015;

        gsap.to(portraitContainerRef.current, {
          x: moveX,
          y: moveY,
          duration: 0.9,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      id="philosophy"
      className="relative w-full bg-background py-16 sm:py-24 md:py-32 flex flex-col justify-center items-center overflow-hidden border-t border-foreground/10"
    >
      {/* Ambient decorative background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[160px] -z-10" />

      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-16 items-center z-10">
        
        {/* Left Side: Portrait & Floating Words Canvas */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-6 flex flex-col items-center justify-center w-full"
        >
          <div className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px] aspect-[3/4] flex items-center justify-center select-none">
            
            {/* Portrait Image Card */}
            <div
              ref={portraitContainerRef}
              className="relative w-[68%] aspect-[2/3] rounded-2xl overflow-hidden border border-foreground/15 shadow-[0_25px_60px_rgba(0,0,0,0.5)] transform-gpu z-10"
            >
              <Image
                src={getAssetPath("/philosophy_portrait.jpg")}
                alt="Brand Philosophy Portrait"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 80vw, 35vw"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Original Mobile Floating Text (< 1024px) */}
            {mobilePhilosophyWords.map((word) => (
              <div
                key={word.text}
                className="lg:hidden absolute font-satoshi font-black text-base sm:text-xl uppercase tracking-tighter text-foreground select-none z-20 whitespace-nowrap drop-shadow-md"
                style={{
                  top: word.top,
                  left: word.left,
                }}
              >
                {word.text}
              </div>
            ))}

            {/* PC Desktop Floating Glass Pills (>= 1024px) */}
            {pcPhilosophyWords.map((word, index) => (
              <div
                key={word.text}
                ref={(el) => {
                  if (el) wordsRef.current[index] = el;
                }}
                className={`hidden lg:block absolute font-satoshi font-black text-sm lg:text-base uppercase tracking-tight text-foreground bg-surface/90 backdrop-blur-xl px-4 py-2 rounded-full border border-foreground/15 cursor-default select-none shadow-xl transform-gpu z-20 whitespace-nowrap ${word.positionClass}`}
              >
                {word.text}
              </div>
            ))}

          </div>
        </motion.div>

        {/* Right Side: Philosophy Statement */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left justify-center gap-4 sm:gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-foreground/10 bg-foreground/[0.03]">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-accent font-satoshi text-xs tracking-[0.25em] uppercase font-bold">
              Our Belief
            </span>
          </div>

          <h2 className="font-satoshi font-black text-3xl xs:text-4xl sm:text-5xl md:text-6xl text-foreground uppercase tracking-tight leading-[1.08]">
            Attention is the <br className="hidden sm:inline" />
            <span className="text-accent">New Currency.</span>
          </h2>

          <div className="w-16 h-[2.5px] bg-accent my-1" />

          <p className="text-secondary text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-normal">
            In an over-saturated digital landscape, noise is abundant but attention is scarce. We don&apos;t just build websites, design brands, or publish content. We build systems that capture attention, validate authority, and scale influence. 
          </p>

          <p className="text-secondary/90 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl font-medium">
            If your brand isn&apos;t commanding attention, you are invisible. We redefine branding from a passive identity to an active force of market gravity.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

