'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { PROCESS_STAGES } from '@/data/process';
import { Reveal, SpotlightCard } from '@/components/MotionPrimitives';

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative w-full bg-surface/40 text-foreground py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-foreground/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[280px] bg-accent/6 rounded-full blur-[160px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-12 sm:gap-14">
        <Reveal className="max-w-2xl flex flex-col gap-3.5">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-accent/10 border border-accent/25">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              How We Work
            </span>
          </div>
          <h2
            id="process-heading"
            className="font-satoshi font-black text-3xl sm:text-5xl tracking-tight leading-tight text-foreground"
          >
            Five practical stages{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-red-500 to-orange-400">
              from brief to launch.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-secondary leading-relaxed">
            A clear, collaborative workflow so you always know what happens after you get in touch.
          </p>
        </Reveal>

        {/* Scroll-linked Progress Line (Desktop) */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-8 left-6 right-6 h-[2px] bg-foreground/10 z-0 overflow-hidden rounded-full"
          >
            {!prefersReducedMotion ? (
              <motion.div
                style={{ scaleX: lineScaleX }}
                className="w-full h-full bg-gradient-to-r from-accent via-red-500 to-orange-400 origin-left"
              />
            ) : (
              <div className="w-full h-full bg-accent" />
            )}
          </div>

          <ol className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-5">
            {PROCESS_STAGES.map((stage, index) => (
              <Reveal key={stage.num} delay={index * 0.06}>
                <li className="h-full list-none">
                  <SpotlightCard className="h-full rounded-3xl border border-foreground/10 bg-background/95 hover:border-accent/50 hover:-translate-y-1 p-6 shadow-lg">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-background border-2 border-accent text-accent font-mono text-xs font-bold shadow-[0_0_20px_rgba(234,13,35,0.25)]">
                          {stage.num}
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-satoshi font-black text-3xl text-outline-accent opacity-30"
                        >
                          {stage.num}
                        </span>
                      </div>

                      <h3 className="font-satoshi font-black text-xl text-foreground mb-2.5">
                        {stage.title}
                      </h3>

                      <p className="text-sm text-secondary leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </SpotlightCard>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
