'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import Contact from '@/components/Sections/Contact';

export default function ContactPageClient() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <main className="flex-1 w-full flex flex-col pt-20 sm:pt-24">
      <section className="w-full bg-background py-12 sm:py-16 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
            Contact &amp; Project Brief
          </span>
          <h1 className="font-satoshi font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-foreground max-w-3xl">
            Have a business or brand challenge? Let&apos;s talk.
          </h1>
          <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-2xl">
            Tell us what you are planning, where you are stuck or what you want to achieve. We will help
            you work out the right creative and marketing approach.
          </p>
        </div>
      </section>

      <Contact defaultService={initialService} showDirectAnchor={false} />
    </main>
  );
}
