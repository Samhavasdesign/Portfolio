export type CaseStudy = {
  slug: string;
  company: string;
  role: string;
  year: string;
  tags: string[];
  metric: string;
  metricLabel: string;
  summary: string;
  thumbnail: string;
  readTime: string;
  /** Opening line on the case study page, when it differs from the card's `summary` */
  intro?: string;
  /** Title above the row of results; none is shown if left out */
  resultsLabel?: string;
  protected: boolean;
  sections: { id: string; label: string }[];
  // Optional hero overrides — fall back to summary / company+role+year if omitted
  headline?: string;
  heroImage?: string;
  heroAlt?: string;
  /** AI lab pages: a looping recording in place of the hero image. `start` is its opening frame; `done` is the still for reduced motion. */
  heroVideo?: { src: string; start: string; done: string; alt: string };
  /** Which part of the hero image to keep when it is cropped, like "30% center". */
  heroPosition?: string;
  heroEyebrow?: string;
  heroInProgress?: boolean;
  metaItems?: { label: string; value: string }[];
  externalUrl?: string;
  hidden?: boolean;
  /** Case study page: a shorter hero, tighter sections, narrower paragraphs, and results that don't count up. */
  compact?: boolean;
  /** Homepage card: the project's name, where `company` alone isn't one. */
  cardTitle?: string;
  /** Homepage card: client logo, sized by width. */
  logo?: { src: string; alt: string; width: number };
  /** Homepage card: keep the top of a tall screenshot in view. */
  thumbnailTop?: boolean;
  /** Result cards under the case study hero. Setting these switches the page to the new layout. */
  results?: { value: string; label: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'sesame',
    compact: true,
    logo: { src: '/clientlogos/sesame_street_white.svg', alt: 'Sesame Street', width: 60 },
    company: 'Learn with Sesame Street',
    role: 'Lead Product Designer',
    year: '2022',
    tags: ['EdTech', 'Design System', 'App', 'Kids', 'UXR', 'Positioning', 'Growth'],
    metric: '500,000+',
    metricLabel: 'downloads on Android alone',
    summary: 'Designed a zero-to-one social-emotional learning app for kids.',
    thumbnail: '/images/work/sesame-thumb.png',
    readTime: '4 min read',
    protected: false,
    headline: 'Building a learning app kids could explore before they could read.',
    intro: 'Led the zero-to-one design of a social-emotional learning app for children ages 2–\u20606, in partnership with Sesame Workshop.',
    heroImage: '/images/work/sesame-hero.jpg',
    heroAlt: 'Parent and child using tablet for learning',
    heroEyebrow: 'Case study · iOS & Android App',
    metaItems: [
      { label: 'Company', value: 'Homer × Sesame Workshop' },
      { label: 'Role', value: 'Lead Product Designer' },
      { label: 'Timeline', value: '6 months · 2021' },
      { label: 'Platform', value: 'iOS · Android · Web' },
    ],
    heroPosition: '30% center',
    resultsLabel: 'At a glance',
    results: [
      { value: '0→1', label: 'new product development' },
      { value: '6 months', label: 'from kickoff to final design' },
      { value: '500K+', label: 'Android downloads' },
    ],
    sections: [
      { id: 'challenge', label: 'The challenge' },
      { id: 'defining-the-product', label: 'Defining the product' },
      { id: 'youngest-users', label: 'Our youngest users' },
      { id: 'design', label: 'The design' },
      { id: 'leadership', label: 'Design leadership' },
      { id: 'outcome', label: 'The outcome' },
      { id: 'reflection', label: 'Reflection' },
      { id: 'see-it-in-action', label: 'See it in action' },
    ],
  },
  {
    slug: 'angisem',
    cardTitle: 'SEM Landing Page Optimization',
    logo: { src: '/clientlogos/angi.svg', alt: 'Angi', width: 36 },
    thumbnailTop: true,
    company: 'Angi',
    role: 'Senior Product Designer',
    year: '2022–2023',
    tags: ['Web', 'CRO', 'A/B Testing', 'UXR', 'Growth'],
    metric: '26.9%',
    metricLabel: 'bounce rate reduction',
    summary: 'Two years of experiments that turned a landing page problem into a new product direction.',
    thumbnail: '/images/work/angisem-card-yard.jpg',
    intro: 'Two years of research and experimentation uncovered a mismatch between Angi’s paid search experience and what homeowners actually needed, informing a new product direction.',
    readTime: '5 min read',
    protected: false,
    headline:
      'When optimizing the funnel meant rethinking the product.',
    heroImage: '/images/work/SEM-hero.png',
    heroAlt: 'Angi SEM landing page mockup showing the search experience on mobile and desktop',
    heroEyebrow: 'Case study · Web · CRO',
    metaItems: [
      { label: 'Company', value: 'Angi' },
      { label: 'Role', value: 'Senior Product Designer / Project Design Lead' },
      { label: 'Timeline', value: '2022–2023' },
      { label: 'Platform', value: 'Web, mobile-first' },
    ],
    resultsLabel: 'At a glance',
    results: [
      { value: '5M+', label: 'annual paid search visitors' },
      { value: '2 years', label: 'of design and experimentation' },
      { value: '50', label: 'participants in dedicated user research' },
    ],
    sections: [
      { id: 'overview', label: 'Overview' },
      { id: 'assumptions', label: 'Assumptions' },
      { id: 'deeper-problem', label: 'Deeper problem' },
      { id: 'rethinking', label: 'Rethinking' },
      { id: 'results', label: 'Results' },
      { id: 'new-direction', label: 'New direction' },
      { id: 'reflection', label: 'Reflection' },
    ],
  },
  {
    slug: 'angislab',
    cardTitle: 'Growth Platform & Design Systems',
    compact: true,
    logo: { src: '/clientlogos/angi.svg', alt: 'Angi', width: 36 },
    thumbnailTop: true,
    company: 'Angi',
    role: 'Senior Product Designer',
    year: '2025-2026',
    tags: ['Web', 'Design system', 'Growth', 'CRO', 'Tokens'],
    metric: '37%',
    metricLabel: 'conversion lift',
    summary: 'Built a scalable design system that accelerated growth experimentation.',
    thumbnail: '/images/work/angislab-card.png',
    readTime: '3 min read',
    protected: false,
    headline:
      "Building the platform that let Angi’s growth team ship without waiting.",
    intro: 'Unifying multiple brands under one component architecture and giving growth teams the tools to build, publish, and experiment independently.',
    heroImage: '/images/work/SLAB-hero-light.webp',
    heroAlt:
      'Angi Solution Center Home Exteriors page mockup with hero, article grid, and design system components',
    heroEyebrow: 'Case study · Web · Design systems',
    metaItems: [
      { label: 'Company', value: 'Angi' },
      { label: 'Role', value: 'Senior Product Designer / Design Lead' },
      { label: 'Timeline', value: '2022–2024' },
      { label: 'Platform', value: 'Mobile-first web' },
    ],
    resultsLabel: 'At a glance',
    results: [
      { value: '20%', label: 'reduction in design-to-development handoff time' },
      { value: '37%', label: 'increase in conversion on key SEO pages' },
      { value: '36%', label: 'increase in funnel entry on key SEO pages' },
      { value: '17.5%', label: 'decrease in bounce rate on key SEO pages' },
    ],
    sections: [
      { id: 'challenge', label: 'The challenge' },
      { id: 'strategy', label: 'The strategy' },
      { id: 'audit', label: 'The audit' },
      { id: 'architecture', label: 'The architecture' },
      { id: 'scale', label: 'Designing for scale' },
      { id: 'growth-team', label: 'The growth team' },
      { id: 'impact', label: 'The impact' },
      { id: 'reflection', label: 'Reflection' },
    ],
  },
  {
    slug: 'angiugc',
    cardTitle: 'UGC & Organic Growth',
    compact: true,
    logo: { src: '/clientlogos/angi.svg', alt: 'Angi', width: 36 },
    company: 'Angi',
    role: 'Senior Product Designer',
    year: '2025-2026',
    tags: ['Web', 'SEO', 'Content', 'Growth', 'CRO'],
    metric: '63%',
    metricLabel: 'engagement increase',
    summary: 'Turned expert-generated content into an SEO and engagement opportunity.',
    thumbnail: '/images/work/angi-ask-a-pro-card.jpg',
    intro: 'Leveraging real homeowner experiences and professional expertise to build trust, improve engagement, and support organic acquisition.',
    readTime: '4 min read',
    protected: false,
    headline:
      'Turning marketplace expertise into an organic growth opportunity.',
    heroImage: '/images/work/angi-ask-a-pro-hero.jpg',
    heroAlt:
      'Professional service worker in a kitchen reviewing his phone',
    heroEyebrow: 'Case study · Web · Content',
    heroInProgress: true,
    metaItems: [
      { label: 'Company', value: 'Angi' },
      { label: 'Role', value: 'Design Lead, Growth' },
      { label: 'Platform', value: 'Web, mobile-first' },
      { label: 'Focus', value: 'Marketplace strategy, SEO, experimentation' },
    ],
    resultsLabel: 'At a glance',
    results: [
      { value: '63%', label: 'increase in engagement (Ask a Pro Q&A)' },
      { value: 'Improved', label: 'SEO stability vs. control' },
      { value: 'Reduced', label: 'bounce rates across article and cost guide pages' },
    ],
    sections: [
      { id: 'challenge', label: 'The challenge' },
      { id: 'opportunity', label: 'The opportunity' },
      { id: 'strategy', label: 'The strategy' },
      { id: 'ask-a-pro', label: 'Ask a Pro' },
      { id: 'project-stories', label: 'Project Stories' },
      { id: 'pro-galleries', label: 'Pro Galleries' },
      { id: 'impact', label: 'Impact' },
      { id: 'reflection', label: 'Reflection' },
    ],
  },
  {
    slug: 'homer',
    cardTitle: 'HOMER App Redesign',
    compact: true,
    logo: { src: '/clientlogos/homer_cropped.svg', alt: 'HOMER', width: 60 },
    company: 'Homer Learning',
    role: 'Product Designer',
    year: '2020',
    tags: ['EdTech', 'Design System', 'App', 'UXR', 'Product Concept', 'Rebrand'],
    metric: '25%',
    metricLabel: 'child engagement lift',
    summary: 'Redesigned an early childhood learning experience for kids ages 2–8.',
    thumbnail: '/images/work/homer-thumb.png',
    readTime: '4 min read',
    protected: false,
    headline: 'Turning two learning apps into one experience kids could navigate independently.',
    intro: 'Bringing five subject areas into one personalized early learning platform for children ages 2–8.',
    heroImage: '/images/HOMER_Learn_%26_Grow_Lifestyle_Photo_1-light.webp',
    heroAlt: 'Child holding a tablet showing the HOMER Learn and Grow home screen in a bright playroom',
    heroEyebrow: 'Case study · iOS & Android App',
    metaItems: [
      { label: 'Company', value: 'HOMER Learning' },
      { label: 'Role', value: 'Product Designer' },
      { label: 'Timeline', value: '2020 · Approximately 1 year' },
      { label: 'Platform', value: 'iOS, Android, Tablet' },
    ],
    heroPosition: '30% center',
    resultsLabel: 'At a glance',
    results: [
      { value: '25%', label: 'increase in child engagement, ages 2–6' },
      { value: '2 → 1', label: 'apps consolidated' },
      { value: '5', label: 'subject areas' },
    ],
    sections: [
      { id: 'challenge', label: 'The challenge' },
      { id: 'constraints', label: 'The constraints' },
      { id: 'architecture', label: 'The architecture' },
      { id: 'scale', label: 'Building for scale' },
      { id: 'outcome', label: 'The outcome' },
      { id: 'website', label: 'Beyond the app' },
      { id: 'reflection', label: 'Reflection' },
      { id: 'see-it-in-action', label: 'See it in action' },
    ],
  },
  {
    slug: 'homerwebsite',
    // Off the homepage: the HOMER app page has a short version. Old links still open this page.
    hidden: true,
    cardTitle: 'HOMER Marketing Site',
    logo: { src: '/clientlogos/homer_cropped.svg', alt: 'HOMER', width: 60 },
    company: 'Homer Learning',
    role: 'Product Designer',
    year: '2020–2021',
    tags: ['Web', 'Design system', 'Marketing', 'Rebrand'],
    metric: '2M+',
    metricLabel: 'families reached',
    summary: 'Translated a brand overhaul into a scalable, component-driven website.',
    thumbnail: '/images/work/homerwebsite-cardimage.png',
    readTime: '4 min read',
    protected: false,
    headline:
      "Rebuilding HOMER’s digital front door — from a fragmented site to a conversion-driven platform built for millions of families.",
    heroImage: '/images/work/homer-website-hero-5x-light.webp',
    heroAlt:
      'HOMER marketing site redesign mockups on a dark background showing learning areas, blog hero, and Explore Kits pages',
    heroEyebrow: 'Case study · Web · Marketing',
    metaItems: [
      { label: 'Company', value: 'Homer Learning' },
      { label: 'Role', value: 'Product Designer' },
      { label: 'Timeline', value: '2020–2021' },
      { label: 'Platform', value: 'Web · Mobile · Tablet' },
    ],
    results: [
      { value: '2M+', label: 'families reached' },
      { value: '3', label: 'screen sizes on one grid: mobile, tablet and desktop' },
      { value: '1', label: 'component system behind every page' },
    ],
    sections: [
      { id: 'overview', label: 'Overview' },
      { id: 'design-system', label: 'Design system' },
      { id: 'key-pages', label: 'Key pages' },
      { id: 'outcome', label: 'Outcome' },
      { id: 'reflection', label: 'Reflection' },
    ],
  },
];

export const visibleCaseStudies = caseStudies.filter((study) => !study.hidden);
