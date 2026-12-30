'use client';

import React, { useEffect } from 'react';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Sections/Footer';
import { ScrollProgressBar } from '@/components/MotionPrimitives';
import { captureAttribution } from '@/lib/analytics';

export default function SiteShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    captureAttribution();
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollProgressBar />
      <SmoothScroll>
        <div
          id="page-wrapper"
          className="relative w-full min-h-screen bg-background text-foreground flex flex-col"
        >
          <div className="noise-overlay" aria-hidden="true" />
          <div className="soft-vignette" aria-hidden="true" />
          <Navbar />
          <div className="flex-1 w-full flex flex-col">{children}</div>
          <Footer />
        </div>
      </SmoothScroll>
    </>
  );
}
