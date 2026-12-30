'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    num: '01',
    title: 'Discover',
    tagline: 'AUDITING & ALIGNMENT',
    desc: 'We deep dive into your business model, current brand standing, and competitors to locate market gaps and key opportunities.',
  },
  {
    num: '02',
    title: 'Research',
    tagline: 'AUDIENCE & BEHAVIOR INTEL',
    desc: 'We gather quantitative and qualitative data on your target market\'s digital habits, desires, and psychological triggers.',
  },
  {
    num: '03',
    title: 'Strategy',
    tagline: 'BRAND POSITIONING SYSTEM',
    desc: 'We construct your positioning roadmap, content system, and campaign architecture, engineering your unique brand gravity.',
  },
  {
    num: '04',
    title: 'Create',
    tagline: 'PREMIUM ASSET PRODUCTION',
    desc: 'We design and build the digital interfaces, high-end videos, and marketing campaign assets designed to convert attention.',
  },
  {
    num: '05',
    title: 'Scale',
    tagline: 'EXECUTION & DISTRIBUTION',
    desc: 'We launch, distribute, and optimize the campaigns, scaling your brand authority to secure market leadership.',
  },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    const progressBar = progressBarRef.current;
    if (!container || !progressBar) return;

    const totalSteps = processSteps.length;
    const totalDuration = totalSteps - 1;

    // Set initial states via GSAP autoAlpha
    stepsRef.current.forEach((stepEl, index) => {
      if (!stepEl) return;
      if (index === 0) {
        gsap.set(stepEl, { autoAlpha: 1, y: 0 });
      } else {
        gsap.set(stepEl, { autoAlpha: 0, y: 50 });
      }
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Animate vertical red progress line
      tl.to(progressBar, {
        scaleY: 1,
        ease: 'none',
        duration: totalDuration,
      }, 0);

      // Strict sequential step-by-step crossfade transitions across all devices
      for (let i = 0; i < totalSteps - 1; i++) {
        const currentStep = stepsRef.current[i];
        const nextStep = stepsRef.current[i + 1];
        const transitionTime = i + 0.5;

        if (currentStep) {
          tl.to(currentStep, {
            autoAlpha: 0,
            y: -40,
            duration: 0.4,
            ease: 'power2.inOut',
          }, transitionTime);
        }

        if (nextStep) {
          tl.to(nextStep, {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            ease: 'power2.out',
          }, transitionTime);
        }
      }
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="process"
      className="relative w-full h-[320vh] sm:h-[400vh] md:h-[450vh] bg-background border-t border-white/10 my-12 sm:my-20 md:my-28"
    >
      {/* Pinned Scroll View for ALL Devices (Mobile + PC) */}
      <div className="sticky top-0 w-full h-[100dvh] flex overflow-hidden">

        {/* Left Progress Bar Column */}
        <div className="w-16 sm:w-1/5 md:w-1/4 h-full flex flex-col justify-center items-center relative border-r border-white/10 shrink-0">
          <span className="text-secondary text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] uppercase absolute top-12 sm:top-16 font-mono font-bold">
            WORKFLOW
          </span>

          {/* Vertical Track Line */}
          <div className="relative w-[2px] h-[40%] sm:h-[45%] bg-white/10 origin-top">
            {/* Active Red Progress Line */}
            <div
              ref={progressBarRef}
              className="absolute top-0 left-0 w-full h-full bg-accent origin-top scale-y-0"
            />
          </div>

          <span className="text-foreground/40 text-[9px] sm:text-[10px] tracking-[0.2em] uppercase absolute bottom-12 sm:bottom-16 font-mono">
            01 — 05
          </span>
        </div>

        {/* Right Content Column */}
        <div className="flex-1 h-full relative flex items-center justify-center px-6 sm:px-12 md:px-20">
          {/* Subtle watermark background */}
          <div className="absolute right-0 bottom-0 text-[25vw] sm:text-[20vw] font-black text-outline opacity-2 select-none pointer-events-none translate-x-[10%] translate-y-[10%]">
            PROCESS
          </div>

          {processSteps.map((step, index) => (
            <div
              key={step.num}
              ref={(el) => {
                if (el) stepsRef.current[index] = el;
              }}
              className="absolute inset-0 flex flex-col justify-center items-start px-6 sm:px-12 md:px-20"
            >
              {/* Outline Step Number */}
              <div className="process-num font-satoshi font-black text-6xl sm:text-7xl md:text-[10vw] text-outline-accent leading-none mb-3 sm:mb-4">
                {step.num}
              </div>

              <div className="max-w-xl sm:max-w-2xl">
                <span className="process-tagline text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.25em] text-accent uppercase font-bold block mb-2 sm:mb-3 font-mono">
                  {step.tagline}
                </span>

                <h3 className="process-title font-satoshi font-black text-3xl sm:text-5xl md:text-7xl text-foreground uppercase tracking-tight leading-tight mb-3 sm:mb-6">
                  {step.title}
                </h3>

                <p className="process-desc text-secondary text-sm sm:text-lg md:text-xl leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
