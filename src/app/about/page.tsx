import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getAssetPath } from '@/lib/utils';
import { PROCESS_STAGES } from '@/data/process';
import Contact from '@/components/Sections/Contact';

export const metadata: Metadata = {
  title: 'About PROSMACK — Chennai Branding & Marketing Agency Since 2016',
  description:
    'Learn about PROSMACK, a Chennai-based branding and marketing agency bringing strategy, creative thinking and marketing execution together since 2016.',
  alternates: { canonical: '/about/' },
};

const leadershipRoles = [
  {
    role: 'Founder & Strategy Leadership',
    focus: 'Business positioning, client strategy, brand architecture and final quality oversight.',
    expectation:
      'Direct senior involvement on positioning workshops, campaign direction and key reviews.',
  },
  {
    role: 'Creative Direction & Production',
    focus: 'Visual identity systems, brand films, commercial shoots and campaign art direction.',
    expectation:
      'Consistent design craft across digital platforms, packaging, outdoor and video assets.',
  },
  {
    role: 'Digital Marketing, SEO & Execution',
    focus: 'Search visibility, paid media planning, social channels and enquiry performance tracking.',
    expectation:
      'Structured campaign rollouts tied to clear business objectives and regular review cycles.',
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1 w-full flex flex-col pt-20 sm:pt-24">
      {/* Intro */}
      <section className="w-full bg-background py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              About PROSMACK
            </span>
            <h1 className="font-satoshi font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-foreground">
              Good branding starts with understanding the business.
            </h1>
            <p className="text-base sm:text-lg text-secondary leading-relaxed">
              PROSMACK is a Chennai-based branding and marketing agency working with clients since 2016. We
              bring brand strategy, creative thinking and marketing execution together.
            </p>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              Our work spans brand identity, digital marketing, advertising, content and strategic
              communication. Before we start designing or campaigning, we take time to understand the
              business, its audience and the problem that needs to be solved.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/work/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-wider"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-foreground/20 bg-surface text-foreground text-xs font-bold uppercase tracking-wider"
              >
                <span>View Five Service Pillars</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-foreground/15 bg-surface shadow-xl">
              <Image
                src={getAssetPath('/philosophy_portrait.jpg')}
                alt="PROSMACK Chennai branding and creative leadership"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Team Structure */}
      <section className="w-full bg-surface/40 py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              People &amp; Accountability
            </span>
            <h2 className="font-satoshi font-black text-2xl sm:text-4xl text-foreground">
              Who you work with at PROSMACK
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              Clients work directly with the strategy, creative and execution leads responsible for their
              deliverables—never passed off after a pitch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadershipRoles.map((item) => (
              <div
                key={item.role}
                className="rounded-3xl border border-foreground/10 bg-background p-7 flex flex-col gap-4"
              >
                <h3 className="font-satoshi font-black text-xl text-foreground">
                  {item.role}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">{item.focus}</p>
                <div className="pt-3 border-t border-foreground/10 mt-auto">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-accent font-bold block mb-1">
                    What clients can expect
                  </span>
                  <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                    {item.expectation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Approach */}
      <section className="w-full bg-background py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              Working Approach
            </span>
            <h2 className="font-satoshi font-black text-2xl sm:text-4xl text-foreground">
              Five steps from brief to measurable progress
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {PROCESS_STAGES.map((stage) => (
              <li
                key={stage.num}
                className="rounded-2xl border border-foreground/10 bg-surface p-5 flex flex-col gap-2.5"
              >
                <span className="text-xs font-mono font-bold text-accent">{stage.num}</span>
                <h3 className="font-satoshi font-bold text-lg text-foreground">{stage.title}</h3>
                <p className="text-sm text-secondary leading-relaxed">{stage.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Contact showDirectAnchor={false} />
    </main>
  );
}
