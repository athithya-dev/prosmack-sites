import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ServiceOffering } from '@/data/services';
import { CASE_STUDIES } from '@/data/work';
import { getAssetPath } from '@/lib/utils';
import PageViewTracker from '@/components/PageViewTracker';
import Contact from '@/components/Sections/Contact';

export default function ServicePageTemplate({ service }: { service: ServiceOffering }) {
  const relatedWork = CASE_STUDIES.filter((c) => service.relatedWorkSlugs.includes(c.slug));

  return (
    <main className="flex-1 w-full flex flex-col pt-20 sm:pt-24">
      <PageViewTracker
        event="service_page_view"
        metadata={{ service_slug: service.slug, service_name: service.name }}
      />

      {/* Service Hero */}
      <section className="w-full bg-background py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-secondary">
              <Link href="/services/" className="hover:text-accent transition-colors">
                Services
              </Link>
              <span>/</span>
              <span className="text-accent font-bold">{service.shortName}</span>
            </div>

            <h1 className="font-satoshi font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-foreground">
              {service.h1}
            </h1>

            <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-2xl">
              {service.summary}
            </p>

            <p className="text-xs sm:text-sm font-mono text-accent font-semibold">
              Includes: {service.includes}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#project-enquiry-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-accent hover:bg-accent/90 text-white font-satoshi font-bold text-sm uppercase tracking-wider transition-colors"
              >
                <span>Enquire About {service.shortName}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/work/"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-foreground/20 bg-surface hover:border-foreground/40 text-foreground font-satoshi font-bold text-sm uppercase tracking-wider transition-colors"
              >
                <span>See Related Work</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 w-full">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-foreground/15 bg-surface shadow-xl">
              <Image
                src={getAssetPath(service.image)}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Deliverables */}
      <section className="w-full bg-surface/40 py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              The Challenge We Solve
            </span>
            <h2 className="font-satoshi font-black text-2xl sm:text-3xl text-foreground leading-snug">
              Why businesses come to us for {service.shortName.toLowerCase()}
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              {service.problem}
            </p>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-foreground/10 bg-background p-6 sm:p-8 flex flex-col gap-5">
            <h2 className="font-satoshi font-black text-xl sm:text-2xl text-foreground">
              What we deliver
            </h2>
            <ul className="flex flex-col gap-3.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-foreground/90">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="w-full bg-background py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent">
              Delivery Process
            </span>
            <h2 className="font-satoshi font-black text-2xl sm:text-4xl text-foreground">
              How we deliver {service.shortName}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-foreground/10 bg-surface p-6 flex flex-col gap-3"
              >
                <span className="text-xs font-mono font-bold text-accent">
                  0{index + 1}
                </span>
                <h3 className="font-satoshi font-bold text-lg text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedWork.length > 0 && (
        <section className="w-full bg-surface/30 py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent block mb-2">
                  Relevant Work
                </span>
                <h2 className="font-satoshi font-black text-2xl sm:text-3xl text-foreground">
                  Selected projects in this area
                </h2>
              </div>
              <Link
                href="/work/"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent hover:underline"
              >
                <span>View All Work</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedWork.map((study) => (
                <Link
                  key={study.slug}
                  href={`/work/${study.slug}/`}
                  className="group rounded-2xl border border-foreground/10 bg-background p-6 flex flex-col justify-between gap-4 hover:border-accent/50 transition-colors"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-mono text-accent font-semibold">
                      {study.role}
                    </span>
                    <h3 className="font-satoshi font-bold text-xl text-foreground group-hover:text-accent transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed">
                      {study.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent">
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pre-filled Enquiry Section */}
      <Contact defaultService={service.enquiryLabel} showDirectAnchor={false} />
    </main>
  );
}
