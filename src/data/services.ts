export interface ServiceProcessStep {
  title: string;
  detail: string;
}

export interface ServiceOffering {
  id: string;
  number: string;
  slug: string;
  href: string;
  name: string;
  shortName: string;
  includes: string;
  summary: string;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  problem: string;
  deliverables: string[];
  process: ServiceProcessStep[];
  relatedWorkSlugs: string[];
  enquiryLabel: string;
  isCorePillar: boolean;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'branding',
    number: '01',
    slug: 'branding-agency-chennai',
    href: '/branding-agency-chennai/',
    name: 'Branding & Brand Strategy',
    shortName: 'Branding & Strategy',
    includes: 'Research, positioning, naming, identity, logo, guidelines.',
    summary:
      'We help define what makes your business different, then build a visual identity and brand system people can recognise.',
    image: '/services_branding.jpg',
    imageAlt: 'Brand identity systems, typography and visual design guidelines by PROSMACK',
    metaTitle: 'Branding Agency in Chennai | PROSMACK',
    metaDescription:
      'Chennai-based branding agency offering brand research, positioning, naming, visual identity, logo design and brand guidelines that help businesses stand out.',
    h1: 'Build a brand people can recognise and remember.',
    problem:
      'Many growing businesses look inconsistent across packaging, social channels, sales decks and websites. Without clear positioning and a unified visual system, prospects struggle to understand why they should choose you over a competitor.',
    deliverables: [
      'Brand discovery, audience research & competitive positioning',
      'Brand messaging framework, tone of voice & tagline direction',
      'Naming, logo suite & bespoke typography hierarchy',
      'Colour systems, visual language & packaging or collateral layouts',
      'Comprehensive brand guidelines for internal and vendor teams',
    ],
    process: [
      {
        title: 'Understand',
        detail: 'Audit existing brand assets, leadership goals and customer perceptions.',
      },
      {
        title: 'Position',
        detail: 'Define what differentiates your offer and how your business should sound and look.',
      },
      {
        title: 'Design System',
        detail: 'Build logos, colour, type and layout rules tested across real digital and print touchpoints.',
      },
      {
        title: 'Handover',
        detail: 'Deliver structured brand guidelines and production-ready files your team can actually use.',
      },
    ],
    relatedWorkSlugs: ['tamil-nadu-tourism-ttdc', 'irctc'],
    enquiryLabel: 'Branding & Brand Strategy',
    isCorePillar: true,
  },
  {
    id: 'digital-marketing',
    number: '02',
    slug: 'digital-marketing-agency-chennai',
    href: '/digital-marketing-agency-chennai/',
    name: 'Digital Marketing & Growth',
    shortName: 'Digital Marketing',
    includes: 'SEO, paid media, social media, campaign optimisation.',
    summary:
      'We plan and manage digital marketing around clear goals, useful content and ongoing performance reviews.',
    image: '/services_advertising.jpg',
    imageAlt: 'Digital marketing, paid media and performance reporting workflow',
    metaTitle: 'Digital Marketing Agency in Chennai | PROSMACK',
    metaDescription:
      'Goal-led digital marketing in Chennai covering SEO, paid media, social media management and campaign optimisation with clear performance reporting.',
    h1: 'Digital marketing with clear goals and better measurement.',
    problem:
      'Posting without strategy or running ads without landing-page alignment wastes budget and produces low-intent clicks instead of real business enquiries.',
    deliverables: [
      'Channel strategy aligned to qualified lead or awareness targets',
      'Search engine optimisation (SEO) & search intent content planning',
      'Paid search and social campaign setup, targeting & creative testing',
      'Social media content calendars & consistent community communication',
      'Monthly performance reviews tracking enquiries and conversion quality',
    ],
    process: [
      {
        title: 'Audit & Goal Setting',
        detail: 'Review current channels, website conversion paths and target customer intent.',
      },
      {
        title: 'Channel Architecture',
        detail: 'Select the right mix of organic search, social communication and paid media.',
      },
      {
        title: 'Campaign Execution',
        detail: 'Launch structured campaigns with clear tracking, UTM discipline and landing alignment.',
      },
      {
        title: 'Review & Refine',
        detail: 'Track cost per enquiry, lead quality and organic traction to improve results each month.',
      },
    ],
    relatedWorkSlugs: ['sbi-home-loans', 'irctc'],
    enquiryLabel: 'Digital Marketing & Growth',
    isCorePillar: true,
  },
  {
    id: 'advertising',
    number: '03',
    slug: 'advertising-and-campaigns',
    href: '/advertising-and-campaigns/',
    name: 'Advertising & Strategic Communication',
    shortName: 'Advertising & Campaigns',
    includes: 'Campaign planning, media buying, PR, outdoor and integrated campaigns.',
    summary:
      'We bring the message, media and campaign activity together so every channel works towards the same objective.',
    image: '/services_strategy.jpg',
    imageAlt: 'Integrated advertising and strategic campaign planning session',
    metaTitle: 'Advertising & Campaign Agency | PROSMACK',
    metaDescription:
      'Integrated advertising and strategic communication in Chennai: campaign strategy, media planning, PR coordination, outdoor and digital launch campaigns.',
    h1: 'Campaigns that connect the message, media and audience.',
    problem:
      'Disconnected creative agencies, media buyers and PR teams dilute the core message. Campaigns underperform when outdoor, print, film and digital say different things.',
    deliverables: [
      'Campaign strategy & core creative concept development',
      'Integrated campaign rollouts across digital, print, outdoor and events',
      'Product and brand launch communication planning',
      'Public relations alignment & stakeholder messaging',
      'Media planning support & cross-channel creative adaptation',
    ],
    process: [
      {
        title: 'Brief & Audience Mapping',
        detail: 'Clarify campaign objectives, timing, regional context and buyer mindset.',
      },
      {
        title: 'Campaign Strategy',
        detail: 'Define the central hook and channel sequence before production begins.',
      },
      {
        title: 'Coordinated Production',
        detail: 'Adapt messaging across digital ads, print, outdoor and PR consistently.',
      },
      {
        title: 'Launch & Tracking',
        detail: 'Monitor campaign rollout, audience engagement and enquiry lift.',
      },
    ],
    relatedWorkSlugs: ['tata-motors-hexa', 'irctc', 'sbi-home-loans'],
    enquiryLabel: 'Advertising & Strategic Communication',
    isCorePillar: true,
  },
  {
    id: 'creative-production',
    number: '04',
    slug: 'creative-production',
    href: '/creative-production/',
    name: 'Creative Production & Content',
    shortName: 'Creative Production',
    includes: 'Brand films, photography, video, social content and creative direction.',
    summary:
      'We create the visual and written content your brand needs across campaigns, digital platforms and real-world touchpoints.',
    image: '/services_video.jpg',
    imageAlt: 'Brand film production, photography and creative direction by PROSMACK',
    metaTitle: 'Brand Films & Creative Production | PROSMACK',
    metaDescription:
      'Creative direction, brand films, commercial photography, video production and campaign content crafted to communicate clearly across digital and physical channels.',
    h1: 'Content that gives your brand something worth saying.',
    problem:
      'Stock visuals and generic social posts make real businesses look interchangeable. Buyers trust brands that show real products, real teams and authentic craft.',
    deliverables: [
      'Creative direction, storyboarding & visual treatment',
      'Brand films, product showcases & founder interview videos',
      'Commercial photography, team portraits & behind-the-scenes documentation',
      'Short-form social video edits & multi-format campaign assets',
      'Copywriting and editorial content for web and campaigns',
    ],
    process: [
      {
        title: 'Creative Direction',
        detail: 'Align visual mood, story structure and message with your brand guidelines.',
      },
      {
        title: 'Pre-Production',
        detail: 'Plan scripts, shot lists, locations, casting and schedules cleanly.',
      },
      {
        title: 'Production',
        detail: 'Capture authentic film and photography on location or in studio.',
      },
      {
        title: 'Post & Adaptation',
        detail: 'Edit, grade and format deliverables for web, social, cinema and presentations.',
      },
    ],
    relatedWorkSlugs: ['tamil-nadu-tourism-ttdc', 'tata-motors-hexa'],
    enquiryLabel: 'Creative Production & Content',
    isCorePillar: true,
  },
  {
    id: 'political-branding',
    number: '05',
    slug: 'political-branding',
    href: '/political-branding/',
    name: 'Leadership & Political Branding',
    shortName: 'Leadership & Political',
    includes: 'Personal branding, leadership communication and political campaign branding.',
    summary:
      'We help leaders and organisations communicate a consistent public identity across media and digital channels.',
    image: '/philosophy_portrait.jpg',
    imageAlt: 'Executive personal branding and leadership communication portrait',
    metaTitle: 'Political Branding & Strategic Communication | PROSMACK',
    metaDescription:
      'Dedicated personal branding, executive communication and political campaign branding to help leaders communicate with clarity and public trust.',
    h1: 'Clear, consistent communication for leaders and campaigns.',
    problem:
      'Leaders, founders and public campaigns often suffer from fragmented messaging across press, speeches, social media and constituency outreach.',
    deliverables: [
      'Leadership positioning & public communication narrative',
      'Executive personal branding across social and media channels',
      'Political campaign identity, manifesto visual systems & outreach kits',
      'Speech/statement alignment, video messaging & digital rapid response',
      'Dedicated advisory & confidential campaign workflow',
    ],
    process: [
      {
        title: 'Stakeholder Immersion',
        detail: 'Understand the leader’s track record, public priorities and constituency context.',
      },
      {
        title: 'Narrative & Identity',
        detail: 'Establish a credible voice and recognisable visual identity across platforms.',
      },
      {
        title: 'Content & Outreach',
        detail: 'Produce timely video, visual and written communication for public channels.',
      },
      {
        title: 'Continuity & Review',
        detail: 'Maintain disciplined messaging consistency throughout campaigns and public events.',
      },
    ],
    relatedWorkSlugs: ['irctc'],
    enquiryLabel: 'Leadership & Political Branding',
    isCorePillar: true,
  },
  {
    id: 'seo-services',
    number: '02B',
    slug: 'seo-services-chennai',
    href: '/seo-services-chennai/',
    name: 'SEO Services in Chennai',
    shortName: 'SEO Services',
    includes: 'Technical SEO, on-page structure, local Chennai SEO and search-led content.',
    summary:
      'We structure your website, content and technical foundations so the right customers find your business organically.',
    image: '/services_social.jpg',
    imageAlt: 'Search engine optimisation, technical structure and organic growth strategy',
    metaTitle: 'SEO Services in Chennai | PROSMACK',
    metaDescription:
      'Practical SEO services in Chennai focused on technical site health, service-led content architecture, local visibility and qualified organic enquiries.',
    h1: 'Make it easier for the right customers to find your business.',
    problem:
      'Beautiful websites often remain invisible on search engines when pages lack clear service intent, proper heading hierarchy, metadata, fast mobile loading and internal linking.',
    deliverables: [
      'Technical SEO audit: indexing, XML sitemaps, robots rules, canonicals & schema',
      'Service-led keyword mapping & information architecture',
      'On-page metadata, H1/H2 structure & internal linking optimisation',
      'Local Chennai business visibility & Search Console diagnostics',
      'Core Web Vitals & mobile usability optimisation recommendations',
    ],
    process: [
      {
        title: 'Technical Baseline',
        detail: 'Inspect Search Console, crawlability, Core Web Vitals and index coverage.',
      },
      {
        title: 'Intent Mapping',
        detail: 'Map real customer search queries to dedicated service and insight pages.',
      },
      {
        title: 'On-Page & Schema',
        detail: 'Implement clean titles, descriptions, structured data and internal links.',
      },
      {
        title: 'Ongoing Measurement',
        detail: 'Review organic impressions, non-branded clicks and enquiry attribution monthly.',
      },
    ],
    relatedWorkSlugs: ['sbi-home-loans', 'irctc'],
    enquiryLabel: 'SEO Services',
    isCorePillar: false,
  },
];

export const CORE_FIVE_PILLARS = SERVICE_OFFERINGS.filter((s) => s.isCorePillar);

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return SERVICE_OFFERINGS.find((s) => s.slug === slug);
}
