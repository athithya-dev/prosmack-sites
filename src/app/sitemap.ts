import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { SERVICE_OFFERINGS } from '@/data/services';
import { CASE_STUDIES } from '@/data/work';
import { INSIGHTS_ARTICLES } from '@/data/insights';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/work/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/services/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/about/', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/insights/', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/contact/', priority: 0.9, changeFrequency: 'monthly' as const },
  ];

  const serviceRoutes = SERVICE_OFFERINGS.map((service) => ({
    path: service.href,
    priority: 0.9,
    changeFrequency: 'monthly' as const,
  }));

  const workRoutes = CASE_STUDIES.map((study) => ({
    path: `/work/${study.slug}/`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }));

  const insightRoutes = INSIGHTS_ARTICLES.map((article) => ({
    path: `/insights/${article.slug}/`,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes, ...insightRoutes].map((item) => ({
    url: `${SITE_URL}${item.path}`,
    lastModified: now,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));
}
