/**
 * Our Work: portfolio, case studies and the content wall.
 *
 * Case studies must be real campaigns, shown with the brand's permission, with results that
 * were actually measured (period and source). Until CCC supplies them, the entries below are
 * SAMPLES that show the template: no brand names, no creator counts, no metrics. They carry
 * a visible "Sample case study" tag and must all be replaced before launch.
 */
import type { Cta, Headline, MediaSlot } from '../types';
import { assets } from '../assets';
import { enquireFor } from './site';

export const workFilters = ['Influencer Campaigns', 'UGC', 'Product Shoots', 'Brand Launches', 'Creator Visits', 'Celebrity/Talent', 'Events/Activations'] as const;
export type WorkFilter = (typeof workFilters)[number];

export type CaseStudy = {
  slug: string;
  title: string;
  brand: string;
  industry: string;
  tags: WorkFilter[];
  platforms: string[];
  objective: string;
  challenge: string;
  strategy: string;
  execution: string;
  deliverables: string[];
  results: string | null;
  cover: MediaSlot;
  content: MediaSlot[];
};

// PLACEHOLDER: sample case studies (template only). No real brands, counts or results.
export const caseStudies: CaseStudy[] = [
  {
    slug: 'cafe-opening-weekend',
    title: 'A café opening, filmed by the people who eat there',
    brand: 'Neighbourhood café (sample)',
    industry: 'Food & Beverage',
    tags: ['Creator Visits', 'Brand Launches', 'Influencer Campaigns'],
    platforms: ['Instagram'],
    objective: 'Awareness for a new café in its first month, with content the café could reuse on its own page.',
    challenge: 'A new name on a busy street, no following of its own, and a short window before the opening buzz fades.',
    strategy: 'Local food creators whose followers live within a short drive, invited over the opening weekend with a simple brief: show the room, the first bite and the reason to come back.',
    execution: 'Creator visits across the opening weekend; reels and stories from each creator, plus raw footage handed to the café.',
    deliverables: ['Reels', 'Stories', 'Raw footage for the café'],
    results: null,
    cover: assets.categories.food,
    content: [assets.categories.food, assets.mosaic[0], assets.categories.lifestyle],
  },
  {
    slug: 'skincare-ugc-library',
    title: 'Ad creatives for a skincare launch, made by people who use it',
    brand: 'D2C skincare brand (sample)',
    industry: 'Beauty & Personal care',
    tags: ['UGC', 'Brand Launches'],
    platforms: ['Instagram', 'Paid social'],
    objective: 'A library of creator-led videos to test as paid ads in the launch month.',
    challenge: 'Polished studio ads were not converting; the brand needed content that felt like a recommendation.',
    strategy: 'UGC creators matched on skin type and language, each filming routines, demos and honest first impressions in their own homes.',
    execution: 'Product shipped to each creator, scripts agreed as talking points rather than lines, two rounds of edits on every video.',
    deliverables: ['UGC videos', 'Product demos', 'Testimonial cuts', 'Hooks for ad testing'],
    results: null,
    cover: assets.categories.beauty,
    content: [assets.categories.beauty, assets.mosaic[3], assets.mosaic[10]],
  },
  {
    slug: 'festive-lookbook',
    title: 'A festive lookbook in a single studio day',
    brand: 'Ethnic-wear label (sample)',
    industry: 'Fashion & Apparel',
    tags: ['Product Shoots'],
    platforms: ['Instagram', 'Website'],
    objective: 'A festive collection shot for the website, marketplaces and social, in time for the season.',
    challenge: 'Many looks, a fixed launch date, and one budget for models, studio and edit.',
    strategy: 'One studio, two sets, models cast to the label’s customers, and a shot list planned around the marketplace formats first.',
    execution: 'Casting, styling support, photography and short reels on the same day; edit and delivery in agreed formats.',
    deliverables: ['Catalogue stills', 'Lookbook images', 'Short reels'],
    results: null,
    cover: assets.models[0],
    content: [assets.models[0], assets.mosaic[13], assets.models[1]],
  },
  {
    slug: 'gym-launch-city-creators',
    title: 'A gym launch told by the city’s fitness creators',
    brand: 'Fitness studio (sample)',
    industry: 'Health & Fitness',
    tags: ['Influencer Campaigns', 'Events/Activations'],
    platforms: ['Instagram', 'YouTube'],
    objective: 'Trial sign-ups for a new studio, from people within reach of it.',
    challenge: 'Every gym promises the same thing. The studio needed proof from people the city already follows.',
    strategy: 'Fitness creators trained at the studio before launch and posted their honest take, then hosted an open session on launch day.',
    execution: 'Pre-launch visits, a launch-day session with creators on site, and reels and stories across the launch fortnight.',
    deliverables: ['Workout reels', 'Stories', 'Launch-day session'],
    results: null,
    cover: assets.categories.fitness,
    content: [assets.categories.fitness, assets.mosaic[18], assets.sets[1]],
  },
];

export const caseBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);

/** The content wall: actual reels, UGC, shoots and visits (sample footage for now). */
// PLACEHOLDER: stock footage stands in for CCC's own campaign content
export const contentWall: { media: MediaSlot; caption: string; kind: string }[] = [
  { media: assets.mosaic[0], caption: 'Food reel', kind: 'Reel' },
  { media: assets.models[1], caption: 'Studio shoot', kind: 'Product shoot' },
  { media: assets.mosaic[3], caption: 'Skincare demo', kind: 'UGC' },
  { media: assets.categories.lifestyle, caption: 'Diner content day', kind: 'Creator visit' },
  { media: assets.mosaic[16], caption: 'Street style', kind: 'Reel' },
  { media: assets.mosaic[1], caption: 'Jewellery lookbook', kind: 'Product shoot' },
  { media: assets.categories.travel, caption: 'Weekend trip', kind: 'Campaign' },
  { media: assets.mosaic[10], caption: 'Unboxing', kind: 'UGC' },
  { media: assets.mosaic[18], caption: 'Gym launch', kind: 'Campaign' },
  { media: assets.sets[0], caption: 'Behind the shoot', kind: 'Production' },
];

export const workPage = {
  meta: { title: 'Our work', description: 'Influencer campaigns, UGC, product shoots, creator visits and activations: what we made, for whom, and how it went.' },
  hero: {
    badge: 'Our work',
    headline: ['Work that', { before: 'people ', accent: 'watched.', style: 'block' }] satisfies Headline,
    lead: 'Campaigns, shoots and creator days. Each one shows the brief, who made it, what went out, and what it did.',
  },
  filterLabel: 'Filter by',
  objective: 'Objective',
  all: 'All work',
  view: 'Read the case study',
  empty: 'No case studies in this category yet.',
} as const;

/** The shared "our work" teaser (home and brand page). */
export const workTeaser = {
  label: '// Our work',
  headline: ['Real briefs.', { before: 'Real ', accent: 'content.', style: 'orange' }] satisfies Headline,
  body: 'Not a logo strip: what the brand needed, who made it, what went out and what it did.',
  cta: { label: 'See all work', href: '/v3/our-work', track: 'case_study_view' } satisfies Cta,
  logosTitle: "Brands we've worked with", // CONFIRM: each brand's permission to show its logo
} as const;

export const wall = {
  label: '// Content wall',
  headline: ['Made by', { accent: 'our creators.', style: 'block' }] satisfies Headline,
  body: 'Reels, UGC, product shoots and creator visits. Tap any tile to watch.',
  open: 'Watch',
  close: 'Close',
  playerLabel: (caption: string) => `${caption}: video`,
} as const;

/** The /v3/our-work/[slug] case study template. */
export const caseTemplate = {
  back: 'All work',
  fields: { brand: 'Brand', industry: 'Industry', objective: 'Objective', challenge: 'Challenge', strategy: 'Strategy', execution: 'Execution', deliverables: 'Deliverables', platforms: 'Platforms', content: 'The content', results: 'Results' },
  noResults: 'Verified results (with period and source) will be added here once the brand approves them.',
  next: 'Next case study',
  cta: {
    title: 'Want something like this?',
    body: 'Tell us the brief and we will come back with creators, formats and a plan.',
    button: (slug: string) => ({ label: 'Discuss a similar campaign', href: enquireFor({ ref: slug }), track: 'brand_cta_click' }) satisfies Cta,
  },
} as const;
