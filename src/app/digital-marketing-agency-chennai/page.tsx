import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import ServicePageTemplate from '@/components/ServicePageTemplate';

const service = getServiceBySlug('digital-marketing-agency-chennai')!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: service.href },
};

export default function DigitalMarketingAgencyPage() {
  return <ServicePageTemplate service={service} />;
}
