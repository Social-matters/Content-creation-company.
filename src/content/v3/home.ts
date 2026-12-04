/**
 * v3 home: a clear introduction that routes each visitor into the right journey.
 * Order follows the brief: hero, two entry cards, what we do, creators, why us, how it works,
 * our work, content wall, final call. Testimonials are left out until approved ones exist.
 */
import type { Cta, Headline, MediaSlot } from '../types';
import { assets } from '../assets';
import { applyHref, enquireFor, joinTheNetwork, startCampaign, v3 } from './site';

export const heroV3 = {
  badge: 'Influence. Content. Community.',
  headline: ['The people', { before: 'behind the ', accent: 'content.', style: 'block' }] satisfies Headline,
  body: 'We connect brands with creators, influencers and storytellers to make content people actually want to watch. From influencer campaigns and UGC to brand shoots and creator collaborations, everything starts with the right people.',
  ctas: [
    { label: "I'm a brand", href: v3.brands, track: 'brand_cta_click' },
    { label: "I'm a creator", href: v3.creators, track: 'creator_cta_click' },
  ] satisfies Cta[],
  /** The collage: three columns that drift past each other. Stock footage for now. */
  collage: [
    [assets.mosaic[0], assets.mosaic[5], assets.mosaic[11], assets.mosaic[3]],
    [assets.mosaic[16], assets.mosaic[2], assets.mosaic[8], assets.mosaic[13]],
    [assets.mosaic[6], assets.mosaic[18], assets.mosaic[1], assets.mosaic[10]],
  ] satisfies MediaSlot[][],
  scroll: 'Scroll',
} as const;

export const audiencesV3 = {
  label: '// Pick your path',
  cards: [
    {
      key: 'brands',
      eyebrow: 'For brands',
      title: 'Your next campaign starts here.',
      body: 'Discover creators, produce content and build campaigns that connect with your audience.',
      cta: { label: 'Explore brand solutions', href: v3.brands, track: 'brand_cta_click' },
      points: ['Influencer campaigns', 'UGC & production', 'Celebrity & talent'],
      media: assets.sets[0],
    },
    {
      key: 'creators',
      eyebrow: 'For creators',
      title: 'Your content deserves opportunities.',
      body: 'Join our creator network, collaborate with brands and grow your journey.',
      cta: { label: 'Join the network', href: applyHref, track: 'creator_cta_click' },
      points: ['Brand collaborations', 'Paid projects', 'Clear briefs'],
      media: assets.mosaic[11],
    },
  ] as const satisfies readonly { key: string; eyebrow: string; title: string; body: string; cta: Cta; points: readonly string[]; media: MediaSlot }[],
} as const;

export type ServiceKey = 'influencer' | 'ugc' | 'production' | 'celebrity' | 'meme' | 'activations';
/** Service page slugs (content/v3/services.ts). */
const serviceSlugs: Record<ServiceKey, string> = {
  influencer: 'influencer-marketing',
  ugc: 'ugc-creator-content',
  production: 'brand-shoots-production',
  celebrity: 'celebrity-talent-collaborations',
  meme: 'meme-community-marketing',
  activations: 'creator-activations-experiences',
};

export const servicesV3 = {
  label: '// What we do',
  headline: ['Six ways', { before: 'to ', accent: 'get seen.', style: 'orange' }] satisfies Headline,
  body: 'Pick one, or combine them under one brief. One team plans and runs it.',
  enquire: 'Learn more',
  items: [
    { key: 'influencer', title: 'Influencer Marketing', body: 'Creator discovery and matching, campaign planning, briefing, coordination, publishing and reporting.', media: assets.mosaic[6] },
    { key: 'ugc', title: 'UGC & Creator Content', body: 'Creator-led videos and photographs for organic social, product storytelling and paid advertising.', media: assets.mosaic[3] },
    { key: 'production', title: 'Brand Shoots & Production', body: 'Concepts, scripts, photography, videography, editing and production coordination.', media: assets.models[0] },
    { key: 'celebrity', title: 'Celebrity & Talent Collaborations', body: 'Celebrity endorsements, actor collaborations, appearances and talent partnerships.', media: assets.sets[1] },
    { key: 'meme', title: 'Meme & Community Marketing', body: 'Culture-led campaigns, meme-page collaborations and community activations.', media: assets.categories.lifestyle },
    { key: 'activations', title: 'Creator Activations & Experiences', body: 'Creator visits, store activations, content days and multi-creator events.', media: assets.ctaCreator },
  ] satisfies { key: ServiceKey; title: string; body: string; media: MediaSlot }[],
  href: (key: ServiceKey) => `${v3.services}/${serviceSlugs[key]}`,
  all: { label: 'All services', href: v3.services } satisfies Cta,
} as const;

export const creatorsPreviewV3 = {
  label: '// Explore our creators',
  headline: ['Faces,', { before: 'not ', accent: 'follower counts.', style: 'block', wrap: true }] satisfies Headline,
  body: 'A preview of the network. Every profile shows what a creator makes, where, and for whom.',
  ctas: [
    { label: 'Browse the directory', href: v3.directory, track: 'creator_directory_view' },
    { label: 'Request a shortlist', href: enquireFor({ service: 'influencer' }), track: 'request_collaboration_click' },
  ] satisfies Cta[],
  drag: 'Drag',
} as const;

export const whyV3 = {
  label: '// Why Content Creation Company',
  statement: 'One network, multiple possibilities.',
  items: [
    { n: '01', title: 'Creators across niches and cities', body: 'Food to finance, metros to regional languages. The right voice for the audience you want.' },
    { n: '02', title: 'Influence and production together', body: 'Influencer campaigns, UGC and brand shoots under one roof, so the content and the reach line up.' },
    { n: '03', title: 'One team, start to finish', body: 'Planning, briefing, approvals, publishing and reporting, coordinated by the same people.' },
    { n: '04', title: 'Any size, same care', body: 'From a single creator to multi-city activations with dozens of moving parts.' },
  ],
} as const;

export const howV3 = {
  id: 'how',
  label: '// How it works',
  headline: ['Four steps.', { before: 'One ', accent: 'team.', style: 'block' }] satisfies Headline,
  steps: [
    { n: '01', title: 'Tell us what you need', body: 'Share your brand, campaign objective, target audience and budget.', media: assets.sets[0] },
    { n: '02', title: 'We find the right creators', body: 'Our team identifies relevant creators, talent and production options. Curated by people, not an algorithm.', media: assets.mosaic[13] },
    { n: '03', title: 'Create and collaborate', body: 'We coordinate briefs, approvals, shoots, content and publishing.', media: assets.models[0] },
    { n: '04', title: 'Measure and grow', body: 'You receive the agreed content links and performance reporting where available.', media: assets.mosaic[14] },
  ] satisfies { n: string; title: string; body: string; media: MediaSlot }[],
  stepOf: 'of',
} as const;

/**
 * Testimonials (brief §5, section 9): only genuine, permission-approved quotes with a real name,
 * role and company. The section stays hidden while this list is empty.
 */
export const testimonialsV3 = {
  label: '// In their words',
  headline: ['Heard from', { accent: 'the people.', style: 'orange' }] satisfies Headline,
  items: [] as { quote: string; name: string; role: string; company: string }[],
} as const;

export const finalV3 = {
  headline: ["Let's make", 'something people', { before: 'want to ', accent: 'watch.', style: 'block' }] satisfies Headline,
  body: 'Have a brand? Need creators? Want to create something different?',
  ctas: [startCampaign, joinTheNetwork] satisfies Cta[],
  marquee: ['Influencer campaigns', 'UGC', 'Brand shoots', 'Celebrity & talent', 'Meme marketing', 'Creator visits', 'Content days', 'Reels'],
} as const;
