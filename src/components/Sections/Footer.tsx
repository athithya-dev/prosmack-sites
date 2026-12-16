'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BUSINESS_INFO, PRIMARY_NAV_ITEMS } from '@/lib/site';
import { CORE_FIVE_PILLARS } from '@/data/services';
import { getAssetPath } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

export default function Footer() {
  return (
    <footer className="relative w-full bg-background text-foreground border-t border-foreground/10 pt-14 pb-10 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-12">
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

        {/* Brand Wordmark + Copyright */}
        <div className="pt-8 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary">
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
