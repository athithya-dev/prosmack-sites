export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: 'why-clear-positioning-beats-jargon-for-growing-brands',
    title: 'Why Clear Positioning Beats Agency Jargon for Growing Businesses',
    category: 'Branding & Strategy',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    excerpt:
      'Before spending on ads or redesigns, buyers need to understand what you do, who you help and why you are credible within seconds.',
    relatedServiceHref: '/branding-agency-chennai/',
    relatedServiceLabel: 'Branding & Brand Strategy',
    sections: [
      {
        heading: 'The hidden cost of vague messaging',
        body: [
          'Many businesses invest in polished visuals only to find that prospects still hesitate to enquire. Most of the time, the problem is not visual quality—it is unclear positioning.',
          'When headlines rely on abstract marketing slogans instead of plain business outcomes, first-time visitors are forced to decode what the company actually sells.',
        ],
      },
      {
        heading: 'Start with three direct answers',
        body: [
          'At PROSMACK, we start every brand and digital project by answering three questions in plain language: what does the business offer, who is it built for, and what proof backs up the promise?',
          'Once the positioning is unmistakable, visual identity, content and advertising amplify a clear signal rather than disguising confusion.',
        ],
      },
    ],
  },
  {
    slug: 'building-service-led-seo-foundations-for-chennai-businesses',
    title: 'How Service-Led SEO Helps Prospects Find the Right Offer Faster',
    category: 'Digital Marketing & SEO',
    readTime: '5 min read',
    publishedDate: 'December 2026',
    excerpt:
      'Why separating core services onto dedicated, useful landing pages improves both Google search relevance and enquiry quality.',
    relatedServiceHref: '/seo-services-chennai/',
    relatedServiceLabel: 'SEO Services in Chennai',
    sections: [
      {
        heading: 'One homepage cannot rank for every service',
        body: [
          'When an agency or B2B company puts every capability inside a single scrolling homepage, search engines struggle to match specific queries—like branding, SEO or film production—to a focused page.',
          'Dedicated service pages allow each offer to address a specific customer problem, list real deliverables, link relevant work and provide a clear next step.',
        ],
      },
      {
        heading: 'Avoid thin keyword repetition',
        body: [
          'Effective SEO pages are never copy-paste templates with swapped city names. Each page should explain how the work is actually delivered, what questions buyers ask and how performance is measured.',
        ],
      },
    ],
  },
  {
    slug: 'connecting-creative-production-to-real-campaign-goals',
    title: 'Connecting Brand Films and Photography to Commercial Outcomes',
    category: 'Creative Production',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    excerpt:
      'Why authentic team, product and campaign visuals build more buyer confidence than generic stock templates.',
    relatedServiceHref: '/creative-production/',
    relatedServiceLabel: 'Creative Production & Content',
    sections: [
      {
        heading: 'Real proof over decorative stock',
        body: [
          'Prospective clients evaluating a partner want to see the actual craft, real production setups and authentic people behind the work. Generic stock boardrooms create scepticism rather than trust.',
          'Planning photography and video around real customer questions—such as how a product works or how a team collaborates—gives your sales and marketing channels assets that keep working long after launch.',
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS_ARTICLES.find((a) => a.slug === slug);
}
