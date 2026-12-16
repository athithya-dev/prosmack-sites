export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  timeframe: string;
  role: string;
  scope: string;
  summary: string;
  image: string;
  imageAlt: string;
  serviceSlugs: string[];
  snapshot: {
    client: string;
    industry: string;
    period: string;
    role: string;
    scope: string;
  };
  brief: string;
  challenge: string;
  thinking: string;
  whatWeDid: string[];
  outcome: string;
  approvalNote: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'irctc',
    title: 'IRCTC | Digital promotion and campaign communication',
    client: 'IRCTC',
    industry: 'Travel, Rail & Public Digital Services',
    timeframe: 'Ongoing / Multi-campaign engagement',
    role: 'Digital promotion and campaign communication',
    scope: 'Digital media advertising, promotional campaigns & online brand communication',
    summary:
      'Managing digital media advertising, promotional campaigns and online brand communication to support audience reach and engagement.',
    image: '/IRCTC.jpg',
    imageAlt: 'IRCTC digital promotion and campaign communication visual',
    serviceSlugs: ['digital-marketing-agency-chennai', 'advertising-and-campaigns'],
    snapshot: {
      client: 'IRCTC (Indian Railway Catering and Tourism Corporation)',
      industry: 'Public Sector / Travel & E-Ticketing',
      period: 'Multi-campaign engagement (subject to contract attribution confirmation)',
      role: 'Digital Promotion & Campaign Communication',
      scope: 'Digital media advertising, promotional creatives & audience communication',
    },
    brief:
      'Support digital promotional initiatives and online brand communication across high-reach public audiences, keeping messaging accurate, accessible and aligned with institutional standards.',
    challenge:
      'Communicating travel services and promotional updates to a massive, diverse audience across India requires clear, trustworthy messaging that cuts through clutter without sacrificing institutional credibility.',
    thinking:
      'Prioritised clear campaign framing, channel-ready creative formats and consistent visual hierarchy so promotions remain immediately understandable on both mobile feeds and web placements.',
    whatWeDid: [
      'Digital media advertising creatives and promotional campaign assets',
      'Audience-focused online brand communication across digital touchpoints',
      'Structured campaign rollouts tailored to seasonal travel and service priorities',
    ],
    outcome:
      'Delivered ongoing digital promotional assets and campaign communication support across online platforms. (Specific reach and performance metrics are shared privately during client consultations pending public disclosure approval.)',
    approvalNote:
      'Attribution wording should reflect verified contract scope and client-approved asset usage.',
  },
  {
    slug: 'tamil-nadu-tourism-ttdc',
    title: 'Tamil Nadu Tourism (TTDC) | Digital promotions & social strategy',
    client: 'Tamil Nadu Tourism (TTDC)',
    industry: 'State Tourism & Hospitality',
    timeframe: 'Campaign engagement',
    role: 'Digital Promotions & Social Strategy',
    scope: 'Social media communication, destination storytelling & digital campaign execution',
    summary:
      'Partnered with TTDC to strengthen tourism communication through social media strategy and engaging digital campaigns.',
    image: '/th.jpg',
    imageAlt: 'Tamil Nadu Tourism TTDC digital campaign and destination storytelling',
    serviceSlugs: ['branding-agency-chennai', 'creative-production', 'digital-marketing-agency-chennai'],
    snapshot: {
      client: 'Tamil Nadu Tourism Development Corporation (TTDC)',
      industry: 'Tourism, Culture & Hospitality',
      period: 'Campaign period (confirm dates internally before final attribution)',
      role: 'Digital Promotions & Social Media Strategy',
      scope: 'Destination storytelling, social content systems & digital promotion',
    },
    brief:
      'Strengthen digital presence and tourism communication to highlight destinations, cultural heritage and travel experiences to broader domestic and regional audiences.',
    challenge:
      'Presenting diverse cultural, heritage and leisure destinations in a cohesive visual style while maintaining strong clarity and appeal for modern social media travellers.',
    thinking:
      'Focused on culturally grounded visual storytelling and structured social formats designed to inspire discovery and shareability across platforms.',
    whatWeDid: [
      'Social media communication planning and content calendar structure',
      'Destination-led digital promotional creatives and visual storytelling assets',
      'Audience engagement campaigns designed for wider regional and traveller reach',
    ],
    outcome:
      'Delivered cohesive digital tourism campaign assets and social communication workflows supporting broader destination visibility. (Verified campaign metrics available upon client approval.)',
    approvalNote:
      'Display of campaign visuals and performance statistics subject to TTDC approval.',
  },
  {
    slug: 'tata-motors-hexa',
    title: 'Tata Motors – Tata Hexa Launch | Automotive launch campaign support',
    client: 'Tata Motors – Tata Hexa',
    industry: 'Automotive',
    timeframe: 'Product Launch Window',
    role: 'Digital Promotions & Launch Campaign Support',
    scope: 'Launch promotion assets, audience engagement & visibility support',
    summary:
      'Supported the Tata Hexa launch with digital promotional initiatives and strategic campaign execution to build market visibility.',
    image: '/OIP (1).jpg',
    imageAlt: 'Tata Motors Tata Hexa launch campaign support visual',
    serviceSlugs: ['advertising-and-campaigns', 'creative-production'],
    snapshot: {
      client: 'Tata Motors (Tata Hexa Launch)',
      industry: 'Automotive & Mobility',
      period: 'Tata Hexa Launch Window',
      role: 'Launch Campaign Support & Digital Promotions',
      scope: 'Digital promotional assets and launch visibility initiatives',
    },
    brief:
      'Support digital awareness and audience engagement around the Tata Hexa launch so prospective buyers connect with the vehicle’s positioning and features.',
    challenge:
      'Breaking through a crowded SUV and crossover segment during a high-stakes vehicle launch window requires sharp product framing and consistent digital momentum.',
    thinking:
      'Aligned launch campaign visuals and audience touchpoints around lifestyle versatility, road presence and clear product proof points.',
    whatWeDid: [
      'Digital promotional campaign creatives tailored to the launch timeline',
      'Strategic social and digital engagement initiatives to sustain launch interest',
      'Coordinated rollout assets supporting regional and digital visibility',
    ],
    outcome:
      'Executed launch-phase digital promotional support and campaign deliverables on schedule. (Verified performance numbers excluded until officially approved for public case study use.)',
    approvalNote:
      'Exact project attribution and approved campaign imagery to be confirmed with project stakeholders.',
  },
  {
    slug: 'sbi-home-loans',
    title: 'SBI Home Loans | Multi-year digital promotional campaigns',
    client: 'SBI Home Loans',
    industry: 'Banking & Financial Services',
    timeframe: '2019, 2021 & 2022',
    role: 'Digital Promotional Campaign Management',
    scope: 'Multi-year digital outreach, financial product communication & campaign assets',
    summary:
      'Managed digital promotional campaigns for SBI Home Loans across 2019, 2021 and 2022 to support digital outreach.',
    image: '/sbi-1518665988.jpg',
    imageAlt: 'SBI Home Loans multi-year digital campaign visual',
    serviceSlugs: ['digital-marketing-agency-chennai', 'advertising-and-campaigns', 'seo-services-chennai'],
    snapshot: {
      client: 'SBI Home Loans',
      industry: 'Banking & Financial Services',
      period: '2019, 2021 & 2022',
      role: 'Digital Promotional Campaign Management',
      scope: 'Digital outreach creatives and campaign communication',
    },
    brief:
      'Deliver clear, compliant digital campaign assets across multiple annual cycles to communicate home loan offerings and drive prospective borrower awareness.',
    challenge:
      'Financial communication demands strict clarity, institutional trust and fast turnaround across multiple campaign phases without confusing terms or cluttered layouts.',
    thinking:
      'Built clean, benefit-first campaign messaging that translates financial offers into accessible, action-oriented digital formats.',
    whatWeDid: [
      'Multi-year digital promotional campaign assets across 2019, 2021 and 2022',
      'Structured campaign communication aligned to seasonal housing demand',
      'Consistent visual compliance with institutional brand standards',
    ],
    outcome:
      'Delivered repeat multi-year digital outreach campaigns across three engagement cycles. (Specific lead or impression metrics are kept confidential unless approved for publication.)',
    approvalNote:
      'Ensure final published numbers and visuals hold verified client sign-off.',
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
