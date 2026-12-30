'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { BUSINESS_INFO, PRIMARY_NAV_ITEMS } from '@/lib/site';
import { CORE_FIVE_PILLARS } from '@/data/services';
import { getAssetPath } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || typeof window === 'undefined') return;

    const canHover = window.matchMedia('(hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    const pos = { x: -400, y: -400 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = footer.getBoundingClientRect();
      gsap.to(pos, {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        duration: 0.45,
        ease: 'power3.out',
        onUpdate: () => {
          footer.style.setProperty('--footer-mouse-x', `${pos.x}px`);
          footer.style.setProperty('--footer-mouse-y', `${pos.y}px`);
        },
      });
    };

    footer.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => footer.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-background text-foreground border-t border-foreground/10 pt-14 pb-8 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[220px] bg-accent/6 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 flex flex-col gap-4 items-start">
            <Link href="/" aria-label="PROSMACK Home" className="inline-flex items-center">
              <Image
                src={getAssetPath('/logo.png')}
                alt="PROSMACK Logo"
                width={132}
                height={28}
                className="h-6 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-secondary leading-relaxed max-w-sm">
              Chennai-based branding and marketing agency helping businesses build clear identities,
              communicate with confidence and reach the right audience since {BUSINESS_INFO.foundedYear}.
            </p>
            <p className="text-xs font-mono text-secondary">{BUSINESS_INFO.location}</p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-foreground">
              Explore
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-secondary">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-accent transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Pillars */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-foreground">
              Services
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-secondary">
              {CORE_FIVE_PILLARS.map((pillar) => (
                <li key={pillar.href}>
                  <Link href={pillar.href} className="hover:text-accent transition-colors">
                    {pillar.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/seo-services-chennai/" className="hover:text-accent transition-colors">
                  SEO Services in Chennai
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-foreground">
              Get in Touch
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm text-secondary">
              <li>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  onClick={() => trackEvent('contact_click', { method: 'email', location: 'footer' })}
                  className="hover:text-accent transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  onClick={() => trackEvent('contact_click', { method: 'phone', location: 'footer' })}
                  className="hover:text-accent transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('contact_click', { method: 'whatsapp', location: 'footer' })}
                  className="inline-flex items-center gap-1.5 text-accent font-semibold hover:underline"
                >
                  WhatsApp our team
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive Spotlight "PROSMACK" Wordmark (compact height, zero empty gaps) */}
        <div
          aria-hidden="true"
          className="relative w-full flex justify-center items-center overflow-hidden select-none pt-2 pb-1 border-t border-foreground/10"
        >
          <p
            className="font-satoshi font-black text-5xl sm:text-7xl md:text-[11vw] tracking-tighter uppercase leading-none opacity-25 text-center"
            style={{
              WebkitTextStroke: '1.25px var(--color-foreground, currentColor)',
              color: 'transparent',
            }}
          >
            PROSMACK
          </p>
          <div
            className="hidden md:flex absolute inset-0 justify-center items-center pointer-events-none"
            style={{
              clipPath:
                'circle(180px at var(--footer-mouse-x, -400px) var(--footer-mouse-y, -400px))',
            }}
          >
            <p
              className="font-satoshi font-black text-5xl sm:text-7xl md:text-[11vw] tracking-tighter uppercase leading-none text-accent text-center"
              style={{ textShadow: '0 0 48px rgba(234, 13, 35, 0.55)' }}
            >
              PROSMACK
            </p>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-4 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary">
          <span>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. Branding &amp; Marketing Agency, Chennai.
          </span>
          <div className="flex items-center gap-5">
            <Link href="/about/" className="hover:text-foreground transition-colors">
              About PROSMACK
            </Link>
            <Link href="/contact/" className="hover:text-foreground transition-colors">
              Project Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
