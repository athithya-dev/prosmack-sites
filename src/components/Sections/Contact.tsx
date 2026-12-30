'use client';

import React from 'react';
import { Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';
import EnquiryForm from '@/components/EnquiryForm';
import FlowButton from '@/components/FlowButton';
import Magnetic from '@/components/Magnetic';
import { Reveal } from '@/components/MotionPrimitives';

interface ContactProps {
  defaultService?: string;
  showDirectAnchor?: boolean;
}

export default function Contact({ defaultService = '', showDirectAnchor = true }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full bg-surface/40 text-foreground py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-t border-foreground/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/3 left-1/4 w-[520px] h-[380px] bg-accent/8 rounded-full blur-[160px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Clear Invitation & Direct Routes */}
        <Reveal className="lg:col-span-5 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/25">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              Start a Conversation
            </span>
          </div>

          <h2
            id="contact-heading"
            className="font-satoshi font-black text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.08] text-foreground"
          >
            Have a business or brand challenge?{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-red-500 to-orange-400">
              Let&apos;s talk.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-secondary leading-relaxed">
            Tell us what you are planning, where you are stuck or what you want to achieve. We will help you
            work out the right creative and marketing approach.
          </p>

          {showDirectAnchor && (
            <Magnetic range={40}>
              <FlowButton
                text="Tell us about your project"
                href="#project-enquiry-form"
                onClick={() => trackEvent('contact_click', { method: 'cta_scroll_to_form' })}
              />
            </Magnetic>
          )}

          {/* Secondary Contact Routes */}
          <div className="w-full pt-5 border-t border-foreground/10 flex flex-col gap-3.5">
            <span className="text-xs font-mono uppercase tracking-widest text-secondary font-semibold">
              Direct Contact Options
            </span>

            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('contact_click', { method: 'whatsapp' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-foreground/15 bg-background hover:border-accent hover:text-accent text-xs font-semibold text-foreground transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>WhatsApp us</span>
              </a>

              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                onClick={() => trackEvent('contact_click', { method: 'email' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-foreground/15 bg-background hover:border-accent hover:text-accent text-xs font-semibold text-foreground transition-colors"
              >
                <Mail className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Email us</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={() => trackEvent('contact_click', { method: 'phone' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-foreground/15 bg-background hover:border-accent hover:text-accent text-xs font-semibold text-foreground transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Call the team</span>
              </a>
            </div>

            <div className="mt-2 flex flex-col gap-1.5 text-xs sm:text-sm text-secondary">
              <p className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.location}</span>
              </p>
              <p>
                Email: <span className="text-foreground font-medium">{BUSINESS_INFO.email}</span> • Phone:{' '}
                <span className="text-foreground font-medium">{BUSINESS_INFO.phoneDisplay}</span>
              </p>
            </div>
          </div>
        </Reveal>

        {/* Right: Structured Project Enquiry Form */}
        <Reveal delay={0.08} className="lg:col-span-7 w-full">
          <EnquiryForm defaultService={defaultService} />
        </Reveal>
      </div>
    </section>
  );
}
