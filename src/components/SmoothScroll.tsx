'use client';

import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

    // On touch devices, native mobile touch momentum scrolling provides 120Hz smooth scrolling
    if (isTouch) {
      ScrollTrigger.config({ ignoreMobileResize: true });
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      autoResize: true,
    });

    lenisRef.current = lenis;

    // Bind Lenis scroll to ScrollTrigger updates
    lenis.on('scroll', ScrollTrigger.update);

    // Run Lenis using high-precision performance time
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    // Disable lag smoothing threshold so GSAP never pauses or delays frame interpolation during scroll
    gsap.ticker.lagSmoothing(0);

    // Expose lenis globally for utility scrolling if needed
    (window as any).lenis = lenis;

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateTicker);
      (window as any).lenis = null;
    };
  }, []);

  return <>{children}</>;
}

