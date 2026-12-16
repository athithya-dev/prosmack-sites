import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import ContactPageClient from '@/components/ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact PROSMACK — Discuss Your Brand or Marketing Project',
  description:
    'Share your project brief with PROSMACK in Chennai or reach our team directly by WhatsApp, email or phone.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <Suspense fallback={<main className="flex-1 w-full pt-28 pb-20 px-6 text-center text-secondary">Loading enquiry form...</main>}>
      <ContactPageClient />
    </Suspense>
  );
}
