import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import ServicePageTemplate from '@/components/ServicePageTemplate';

const service = getServiceBySlug('seo-services-chennai')!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: service.href },
};

export default function SeoServicesPage() {
  return <ServicePageTemplate service={service} />;
}
