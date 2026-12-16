'use client';

import React from 'react';
import { PROCESS_STAGES } from '@/data/process';

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative w-full bg-surface/40 text-foreground py-16 sm:py-24 md:py-28 px-5 sm:px-8 lg:px-12 border-b border-foreground/10"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-12">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
            How We Work
          </span>
          <h2
            id="process-heading"
            className="font-satoshi font-black text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight text-foreground"
          >
            Five practical stages from brief to launch.
          </h2>
          <p className="text-sm sm:text-base text-secondary leading-relaxed">
            A clear, collaborative workflow so you always know what happens after you get in touch.
          </p>
        </div>

        {/* Visually Connected 5-Stage Timeline (no scroll-pin trap) */}
        <ol className="relative grid grid-cols-1 md:grid-cols-5 gap-5">
          {PROCESS_STAGES.map((stage, index) => (
            <li
              key={stage.num}
              className="relative rounded-2xl border border-foreground/10 bg-background p-6 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-accent/15 border border-accent/30 text-accent font-mono text-xs font-bold">
                  {stage.num}
                </span>
                {index < PROCESS_STAGES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden md:block flex-1 h-px bg-foreground/15 ml-2"
                  />
                )}
              </div>

              <h3 className="font-satoshi font-black text-xl text-foreground mt-1">
                {stage.title}
              </h3>

              <p className="text-sm text-secondary leading-relaxed">
                {stage.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
