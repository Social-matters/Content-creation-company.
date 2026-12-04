/**
 * Service landing pages (/v3/services/[slug]): the "service-specific landing page" a brand can
 * arrive on (brief §3A) and the search themes in brief §13. One entry per home service.
 */
import type { Headline, MediaSlot } from '../types';
import { assets } from '../assets';
import type { ServiceKey } from './home';
import type { WorkFilter } from './work';
import type { creatorCategories } from './taxonomy';

export type Service = {
  key: ServiceKey;
  slug: string;
  title: string;
  /** Short name for links and breadcrumbs. */
  short: string;
  headline: Headline;
  lead: string;
  media: MediaSlot;
  includes: { title: string; body: string }[];
  formats: string[];
  goodFor: string[];
  /** Case studies shown on the page are the ones tagged with any of these. */
  work: WorkFilter[];
  /** Creator categories shown as "who makes it". */
  creatorTypes: string[];
  categories?: (typeof creatorCategories)[number]['value'][];
  faq: { q: string; a: string }[];
};

// CONFIRM: scope and FAQ answers for every service with CCC before launch
export const services: Service[] = [
  {
    key: 'influencer',
    slug: 'influencer-marketing',
    title: 'Influencer Marketing',
    short: 'Influencer marketing',
    headline: ['Influencer', { accent: 'marketing.', style: 'block' }],
    lead: 'Creator discovery and matching, campaign planning, briefing, coordination, publishing and reporting. One team runs it from the first shortlist to the last link.',
    media: assets.mosaic[6],
    includes: [
      { title: 'Discovery & matching', body: 'A shortlist by niche, city, language and audience fit, chosen by people who watch the creators’ work.' },
      { title: 'Planning', body: 'Formats, posting windows and the mix of creator sizes, built around one clear goal.' },
      { title: 'Briefing & coordination', body: 'A brief creators can follow, rates and usage agreed, drafts reviewed against it.' },
      { title: 'Publishing & reporting', body: 'Posts timed to land together, then the links and the numbers the platforms make available.' },
    ],
    formats: ['Reels', 'Stories', 'YouTube integrations', 'Shorts', 'Carousels', 'Live sessions'],
    goodFor: ['Launches', 'Awareness in new cities', 'Regional-language audiences', 'Seasonal pushes'],
    work: ['Influencer Campaigns'],
    creatorTypes: ['Nano to macro influencers', 'Regional-language creators', 'YouTubers'],
    faq: [
      { q: 'How many creators does a campaign need?', a: 'It depends on the goal and the budget. A local launch can work with a handful of creators; a national push usually mixes sizes. We recommend a number in the proposal.' },
      { q: 'Do we approve the creators?', a: 'Yes. You see the shortlist before anything is booked, and drafts before anything is posted.' },
    ],
  },
  {
    key: 'ugc',
    slug: 'ugc-creator-content',
    title: 'UGC & Creator Content',
    short: 'UGC & creator content',
    headline: ['UGC &', { before: 'creator ', accent: 'content.', style: 'block' }],
    lead: 'Creator-led videos and photographs for organic social, product storytelling and paid advertising, made for your channels and your ads.',
    media: assets.mosaic[3],
    includes: [
      { title: 'Creator casting', body: 'Creators matched to your customers: skin type, age, city, language, the way they speak to camera.' },
      { title: 'Talking points, not scripts', body: 'The facts that must land, shaped into hooks and angles each creator says in their own words.' },
      { title: 'Shoot & edit', body: 'Shot at home or on location, with rounds of edits agreed up front.' },
      { title: 'Ad-ready delivery', body: 'Cuts, formats and hooks ready for testing, with usage rights spelt out.' },
    ],
    formats: ['Product demos', 'Testimonials', 'Unboxing', 'Get-ready-with-me', 'Hook variations', 'Photo sets'],
    goodFor: ['Paid social creative', 'Product pages', 'Launch libraries', 'Always-on content'],
    work: ['UGC'],
    creatorTypes: ['UGC creators', 'Video creators', 'Photographers'],
    categories: ['beauty', 'food', 'lifestyle'],
    faq: [
      { q: 'Does UGC get posted on the creator’s account?', a: 'Not by default. UGC is made for your channels and ads. If you also want it posted by the creator, we agree that separately.' },
      { q: 'Can we run it as ads?', a: 'Yes, with the usage rights agreed in the proposal: where, for how long and in which formats.' },
    ],
  },
  {
    key: 'production',
    slug: 'brand-shoots-production',
    title: 'Brand Shoots & Production',
    short: 'Brand shoots & production',
    headline: ['Brand shoots &', { accent: 'production.', style: 'block' }],
    lead: 'Concepts, scripts, photography, videography, editing and production coordination: the content itself, made properly.',
    media: assets.models[0],
    includes: [
      { title: 'Concept & script', body: 'An idea built for the feed first, with a shot list planned around where it will run.' },
      { title: 'Casting', body: 'Models, creators and talent cast to your brand and your customers.' },
      { title: 'The shoot', body: 'Studio or location, crew, styling support and a schedule that respects the budget.' },
      { title: 'Edit & delivery', body: 'Edited stills and reels in the formats you need, delivered on the agreed date.' },
    ],
    formats: ['Product shoots', 'Lookbooks', 'E-commerce catalogues', 'Campaign films', 'Reels', 'Behind the scenes'],
    goodFor: ['New collections', 'Marketplace listings', 'Brand campaigns', 'Website refreshes'],
    work: ['Product Shoots'],
    creatorTypes: ['Models', 'Photographers', 'Videographers', 'Actors'],
    faq: [
      { q: 'Do you provide the models and the studio?', a: 'Yes, if you need them. We cast, book the space and coordinate the crew; you approve each choice.' },
      { q: 'How long does delivery take?', a: 'It depends on the number of looks and formats. We agree the delivery date before the shoot is booked.' },
    ],
  },
  {
    key: 'celebrity',
    slug: 'celebrity-talent-collaborations',
    title: 'Celebrity & Talent Collaborations',
    short: 'Celebrity & talent',
    headline: ['Celebrity &', { before: 'talent ', accent: 'collabs.', style: 'block' }],
    lead: 'Celebrity endorsements, actor collaborations, appearances and talent partnerships, subject to availability and approvals.',
    media: assets.sets[1],
    includes: [
      { title: 'Talent options', body: 'Names that fit the brief and the budget, shared privately with availability.' },
      { title: 'Negotiation', body: 'Fees, deliverables, usage and exclusivity agreed on your behalf.' },
      { title: 'Production', body: 'The shoot, the appearance or the branded content, coordinated end to end.' },
      { title: 'Approvals', body: 'Every piece reviewed by you and the talent’s team before it goes out.' },
    ],
    formats: ['Endorsements', 'Appearances', 'Branded content', 'Store launches', 'Social posts'],
    goodFor: ['Big launches', 'Brand credibility', 'Openings and events', 'Regional reach'],
    work: ['Celebrity/Talent'],
    creatorTypes: ['Film and TV actors', 'Celebrities', 'Public figures'],
    faq: [
      { q: 'Which celebrities can you work with?', a: 'We share options privately, based on your brief, budget and timing. Availability and approvals decide what is possible.' },
      { q: 'Can a celebrity collaboration run with an influencer campaign?', a: 'Yes. Many brands pair one well-known face with a group of creators under the same brief.' },
    ],
  },
  {
    key: 'meme',
    slug: 'meme-community-marketing',
    title: 'Meme & Community Marketing',
    short: 'Meme & community',
    headline: ['Meme &', { before: 'community ', accent: 'marketing.', style: 'block', wrap: true }],
    lead: 'Culture-led campaigns, meme-page collaborations and community activations: your brand in the formats people already share.',
    media: assets.categories.lifestyle,
    includes: [
      { title: 'The angle', body: 'A cultural moment or a joke your audience already makes, with your brand in it naturally.' },
      { title: 'Page collaborations', body: 'Meme pages and community accounts matched to the audience, not just the follower count.' },
      { title: 'Fast turnaround', body: 'Trends move quickly; approvals are set up so content can go out while it still matters.' },
      { title: 'Community activations', body: 'Contests, challenges and moments that get people making content of their own.' },
    ],
    formats: ['Meme posts', 'Relatable reels', 'Trend formats', 'Challenges', 'Community contests'],
    goodFor: ['Younger audiences', 'Moments and festivals', 'Brand personality', 'Cheap, wide reach'],
    work: ['Influencer Campaigns'],
    creatorTypes: ['Meme pages', 'Community accounts', 'Comedy creators'],
    categories: ['entertainment'],
    faq: [
      { q: 'How do you keep it on-brand?', a: 'We agree the guardrails first: topics to avoid, tone, and what must never be said. Everything is reviewed before it goes out.' },
      { q: 'How fast can it go live?', a: 'Trend content works best within days. We set up a quick approval route with you at the start.' },
    ],
  },
  {
    key: 'activations',
    slug: 'creator-activations-experiences',
    title: 'Creator Activations & Experiences',
    short: 'Creator activations',
    headline: ['Creator', { accent: 'activations.', style: 'block' }],
    lead: 'Creator visits, store activations, content days and multi-creator events: people in the room, filming it for their followers.',
    media: assets.ctaCreator,
    includes: [
      { title: 'Creator visits', body: 'A curated group at your café, salon, gym or store, each filming their own take.' },
      { title: 'Content days', body: 'One venue, a line-up of creators, weeks of content from a single day.' },
      { title: 'Launches & events', body: 'Openings and launches with creators on site and posting live.' },
      { title: 'Coordination', body: 'Invites, schedules, briefs, on-the-day running and follow-ups.' },
    ],
    formats: ['Visit reels', 'Live stories', 'Event coverage', 'Raw footage for your page'],
    goodFor: ['Store openings', 'Restaurants and cafés', 'Product launches', 'Multi-city rollouts'],
    work: ['Creator Visits', 'Events/Activations'],
    creatorTypes: ['Local influencers', 'Food & lifestyle creators', 'Videographers'],
    categories: ['food', 'lifestyle', 'fitness'],
    faq: [
      { q: 'Do creators post on the day?', a: 'Usually stories on the day and reels within an agreed window. The plan is in the brief.' },
      { q: 'Can you run it in more than one city?', a: 'Yes. Tell us the cities and we plan the creators and dates around them.' },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const serviceByKey = (key: string) => services.find((s) => s.key === key);

export const servicesIndex = {
  meta: { title: 'Services', description: 'Influencer marketing, UGC, brand shoots, celebrity and talent, meme marketing and creator activations: what Content Creation Company runs for brands.' },
  hero: {
    badge: 'Services',
    headline: ['Everything', 'between brief', { before: 'and ', accent: 'posted.', style: 'block' }] satisfies Headline,
    lead: 'Six ways to work with us. Run one on its own, or combine them under one brief and one team.',
  },
} as const;

export const servicePage = {
  badge: 'Service',
  included: '// What’s included',
  includedTitle: ['What you', { before: 'get, ', accent: 'step by step.', style: 'orange' }] satisfies Headline,
  formats: 'Formats',
  goodFor: 'Good for',
  who: 'Who makes it',
  browse: 'Browse creators',
  workLabel: '// Related work',
  faq: '// Questions',
  faqTitle: ['Good', { accent: 'questions.', style: 'orange' }] satisfies Headline,
  pricing: 'Contact for pricing',
  start: (title: string) => ({ label: `Enquire about ${title.toLowerCase()}`, track: 'brand_cta_click' }),
  other: 'Other services',
  ctaTitle: 'Ready when you are.',
  ctaBody: 'Tell us the brief. We come back with creators, formats and a plan.',
} as const;
