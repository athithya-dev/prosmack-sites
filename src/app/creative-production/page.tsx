import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import ServicePageTemplate from '@/components/ServicePageTemplate';

const service = getServiceBySlug('creative-production')!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: service.href },
};

export default function CreativeProductionPage() {
  return <ServicePageTemplate service={service} />;
}
