import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES, getCaseStudyBySlug } from '@/data/work';
import { SERVICE_OFFERINGS } from '@/data/services';
import { getAssetPath } from '@/lib/utils';
import PageViewTracker from '@/components/PageViewTracker';
import Contact from '@/components/Sections/Contact';

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: 'Case Study | PROSMACK' };
  }
  return {
    title: `${study.title} | PROSMACK`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}/` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const relatedServices = SERVICE_OFFERINGS.filter((s) =>
    study.serviceSlugs.includes(s.slug)
  );

  return (
    <main className="flex-1 w-full flex flex-col pt-20 sm:pt-24">
      <PageViewTracker
        event="case_study_view"
        metadata={{ case_study_slug: study.slug, client: study.client }}
      />

      {/* Top Breadcrumb + Hero */}
      <section className="w-full bg-background py-12 sm:py-16 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          <Link
            href="/work/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-secondary hover:text-accent transition-colors self-start"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Case Studies</span>
          </Link>

          <h1 className="font-satoshi font-black text-3xl sm:text-5xl text-foreground leading-[1.1] tracking-tight">
            {study.title}
          </h1>

          {/* 1. Project Snapshot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 rounded-2xl border border-foreground/10 bg-surface p-5 sm:p-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-secondary block">
                Client
              </span>
              <span className="font-satoshi font-bold text-sm text-foreground mt-1 block">
                {study.snapshot.client}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-secondary block">
                Industry
              </span>
              <span className="font-satoshi font-bold text-sm text-foreground mt-1 block">
                {study.snapshot.industry}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-secondary block">
                Period
              </span>
              <span className="font-satoshi font-bold text-sm text-foreground mt-1 block">
                {study.snapshot.period}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-secondary block">
                PROSMACK Role
              </span>
              <span className="font-satoshi font-bold text-sm text-accent mt-1 block">
                {study.snapshot.role}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. The Work Visual */}
      <section className="w-full bg-surface/30 py-10 sm:py-14 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-foreground/15 bg-card shadow-xl">
            <Image
              src={getAssetPath(study.image)}
              alt={study.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </div>
          <p className="text-xs text-secondary font-mono mt-3">
            Scope: {study.snapshot.scope}
          </p>
        </div>
      </section>

      {/* 2–6. Structured Case Study Narrative */}
      <section className="w-full bg-background py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-foreground/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-foreground/10 bg-surface p-6 sm:p-7 flex flex-col gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent">
              The Brief
            </span>
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              {study.brief}
            </p>
          </div>

          <div className="rounded-2xl border border-foreground/10 bg-surface p-6 sm:p-7 flex flex-col gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent">
              The Challenge
            </span>
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              {study.challenge}
            </p>
          </div>

          <div className="rounded-2xl border border-foreground/10 bg-surface p-6 sm:p-7 flex flex-col gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent">
              The Thinking
            </span>
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              {study.thinking}
            </p>
          </div>

          <div className="rounded-2xl border border-foreground/10 bg-surface p-6 sm:p-7 flex flex-col gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent">
              What We Did
            </span>
            <ul className="flex flex-col gap-2.5">
              {study.whatWeDid.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 rounded-2xl border border-accent/25 bg-surface p-6 sm:p-8 flex flex-col gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent">
              The Outcome
            </span>
            <p className="text-sm sm:text-base text-foreground leading-relaxed">
              {study.outcome}
            </p>
          </div>
        </div>

        {/* Related Services Links */}
        {relatedServices.length > 0 && (
          <div className="max-w-5xl mx-auto mt-10 pt-8 border-t border-foreground/10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-secondary">
              Related Capabilities:
            </span>
            <div className="flex flex-wrap gap-3">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={service.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-foreground/15 bg-surface hover:border-accent text-xs font-semibold text-foreground transition-colors"
                >
                  <span>{service.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <Contact showDirectAnchor={false} />
    </main>
  );
}
