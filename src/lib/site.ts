export const SITE_URL = 'https://www.prosmack.com';

export const BUSINESS_INFO = {
  name: 'PROSMACK',
  legalName: 'PROSMACK Studio',
  foundedYear: 2016,
  tagline: 'Branding & Marketing Agency in Chennai',
  email: 'hello@prosmack.com',
  phoneDisplay: '+91 87789 08047',
  phoneHref: 'tel:+918778908047',
  whatsappNumber: '918778908047',
  whatsappHref:
    'https://wa.me/918778908047?text=Hi%20PROSMACK%20team%2C%20I%20would%20like%20to%20discuss%20a%20project.',
  location: 'Ashok Nagar, Chennai, Tamil Nadu, India',
  city: 'Chennai',
  region: 'Tamil Nadu',
  country: 'IN',
} as const;

export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  {
    label: 'Work',
    href: '/work/',
    description: 'Case studies and selected projects.',
  },
  {
    label: 'Services',
    href: '/services/',
    description: 'Overview of our five service pillars.',
  },
  {
    label: 'About',
    href: '/about/',
    description: 'Agency story, people and working approach.',
  },
  {
    label: 'Insights',
    href: '/insights/',
    description: 'Practical guides on branding, marketing and growth.',
  },
  {
    label: 'Contact',
    href: '/contact/',
    description: 'Project enquiry form, email, phone and WhatsApp.',
  },
];
