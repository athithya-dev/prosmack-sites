import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import SiteShell from '@/components/SiteShell';
import { BUSINESS_INFO, SITE_URL } from '@/lib/site';

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Branding & Marketing Agency in Chennai | PROSMACK',
  description:
    'PROSMACK is a Chennai-based branding and marketing agency offering brand strategy, identity design, digital marketing, advertising and creative production. Explore our work and discuss a project.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Branding Agency in Chennai',
    'Digital Marketing Agency in Chennai',
    'SEO Services in Chennai',
    'Advertising Agency Chennai',
    'Creative Production Chennai',
    'PROSMACK',
    'Brand Strategy',
    'Personal Branding',
  ],
  authors: [{ name: BUSINESS_INFO.legalName }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: BUSINESS_INFO.name,
    title: 'Branding & Marketing Agency in Chennai | PROSMACK',
    description:
      'PROSMACK is a Chennai-based branding and marketing agency offering brand strategy, identity design, digital marketing, advertising and creative production.',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'PROSMACK — Branding & Marketing Agency in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Branding & Marketing Agency in Chennai | PROSMACK',
    description:
      'PROSMACK is a Chennai-based branding and marketing agency helping businesses build clear identities, communicate with confidence and reach the right audience.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: BUSINESS_INFO.name,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      foundingDate: String(BUSINESS_INFO.foundedYear),
      email: BUSINESS_INFO.email,
      telephone: BUSINESS_INFO.phoneDisplay,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Ashok Nagar',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#localbusiness`,
      name: BUSINESS_INFO.name,
      url: SITE_URL,
      image: `${SITE_URL}/logo.png`,
      telephone: BUSINESS_INFO.phoneDisplay,
      email: BUSINESS_INFO.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Ashok Nagar',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
      },
      areaServed: ['Chennai', 'Tamil Nadu', 'India'],
      description:
        'PROSMACK is a Chennai-based branding and marketing agency offering brand strategy, digital marketing, advertising, creative production and leadership branding.',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col selection:bg-accent selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="prosmack-gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        ) : null}
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
