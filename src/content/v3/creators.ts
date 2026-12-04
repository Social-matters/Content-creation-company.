/**
 * The creator side: the /v3/for-creators page and the directory at /v3/creators.
 *
 * Directory profiles: phase one is admin-managed. Only approved creators who have agreed to a
 * public profile belong here; follower figures only when verified, with the date checked.
 * Until then every profile below is a SAMPLE built on stock footage (no real person), shown
 * with a visible "Sample profile" tag. Replace them all before launch.
 */
import type { Cta, Headline, MediaSlot } from '../types';
import { assets } from '../assets';
import { anchors, applyHref, enquireFor, v3 } from './site';
import type { creatorCategories, creatorSizes, creatorTypes, languages, platforms } from './taxonomy';

type V<T extends readonly { value: string }[]> = T[number]['value'];

export type Creator = {
  slug: string;
  name: string;
  type: V<typeof creatorTypes>;
  category: V<typeof creatorCategories>;
  city: string;
  languages: V<typeof languages>[];
  platforms: V<typeof platforms>[];
  size: V<typeof creatorSizes>;
  bio: string;
  media: MediaSlot;
  samples: MediaSlot[];
  collabs: string[];
  /** Public handle, shown once the creator approves it. */
  handle?: string;
  /** Public profile links, shown once the creator approves them. */
  links?: { platform: V<typeof platforms>; href: string }[];
  /** Availability, only when the creator has confirmed it. */
  availability?: string;
};

const m = assets.mosaic;

// PLACEHOLDER: sample profiles on stock footage. No real creators; names are invented.
export const creators: Creator[] = [
  { slug: 'aarohi-food', name: 'Aarohi K.', type: 'influencer', category: 'food', city: 'Mumbai', languages: ['hindi', 'english'], platforms: ['instagram', 'youtube'], size: 'micro', bio: 'Breakfast hacks, street food and honest first bites. Short, funny, made in her own kitchen.', media: m[0], samples: [m[0], assets.categories.food], collabs: ['Reels', 'Product reviews', 'Store visits'] },
  { slug: 'meher-model', name: 'Meher S.', type: 'model', category: 'fashion', city: 'Hyderabad', languages: ['hindi', 'telugu', 'english'], platforms: ['instagram'], size: 'nano', bio: 'Ethnic wear and jewellery shoots, studio or location. Comfortable on long lookbook days.', media: m[1], samples: [m[1], m[13]], collabs: ['Lookbooks', 'E-commerce shoots', 'Campaign shoots'] },
  { slug: 'kabir-explains', name: 'Kabir N.', type: 'influencer', category: 'education', city: 'Delhi', languages: ['hindi', 'english'], platforms: ['youtube', 'instagram'], size: 'mid', bio: 'Explains money, careers and exams to camera in under a minute. Straight talk, no jargon.', media: m[2], samples: [m[2], m[14]], collabs: ['Explainers', 'YouTube integrations', 'Shorts'] },
  { slug: 'divya-ugc', name: 'Divya R.', type: 'ugc', category: 'beauty', city: 'Hyderabad', languages: ['telugu', 'english'], platforms: ['instagram'], size: 'micro', bio: 'Skincare routines and get-ready-with-me videos shot for brand pages and paid ads.', media: m[3], samples: [m[3], m[10]], collabs: ['UGC videos', 'Testimonials', 'Ad creatives'] },
  { slug: 'zoya-dance', name: 'Zoya F.', type: 'influencer', category: 'entertainment', city: 'Mumbai', languages: ['hindi', 'english'], platforms: ['instagram'], size: 'mid', bio: 'Dance trends and comedy skits. Knows how to turn a product into a hook.', media: m[4], samples: [m[4], assets.categories.lifestyle], collabs: ['Trend reels', 'Challenges', 'Launch content'] },
  { slug: 'arjun-travels', name: 'Arjun V.', type: 'influencer', category: 'travel', city: 'Bengaluru', languages: ['english', 'kannada'], platforms: ['youtube', 'instagram'], size: 'micro', bio: 'Weekend trips and city walks, filmed handheld. Hotels, cafés and travel gear.', media: m[6], samples: [m[6], assets.categories.travel], collabs: ['Vlogs', 'Stay reviews', 'Reels'] },
  { slug: 'nisha-styles', name: 'Nisha P.', type: 'influencer', category: 'fashion', city: 'Delhi', languages: ['hindi', 'english', 'punjabi'], platforms: ['instagram'], size: 'micro', bio: 'Street style and budget outfit ideas. Try-ons, styling tips and haul videos.', media: m[16], samples: [m[16], assets.categories.fashion], collabs: ['Try-ons', 'Hauls', 'Store visits'] },
  { slug: 'priya-lifestyle', name: 'Priya M.', type: 'influencer', category: 'lifestyle', city: 'Pune', languages: ['marathi', 'hindi', 'english'], platforms: ['instagram', 'youtube'], size: 'nano', bio: 'Day-in-the-life videos, home finds and small-business shout-outs from Pune.', media: m[11], samples: [m[11], m[12]], collabs: ['Day-in-the-life', 'Home finds', 'Local launches'] },
  { slug: 'rhea-skincare', name: 'Rhea D.', type: 'ugc', category: 'beauty', city: 'Chennai', languages: ['tamil', 'english'], platforms: ['instagram'], size: 'nano', bio: 'Clean, well-lit product demos for skincare and haircare brands. Fast turnaround.', media: m[10], samples: [m[10], assets.categories.beauty], collabs: ['Product demos', 'Unboxing', 'Ad creatives'] },
  { slug: 'vikram-fit', name: 'Vikram T.', type: 'influencer', category: 'fitness', city: 'Hyderabad', languages: ['telugu', 'hindi', 'english'], platforms: ['instagram', 'youtube'], size: 'mid', bio: 'Strength training and home workouts. Supplements, gear and gym launches.', media: m[18], samples: [m[18], assets.categories.fitness], collabs: ['Workout reels', 'Gym visits', 'Product reviews'] },
  { slug: 'sana-model', name: 'Sana A.', type: 'model', category: 'beauty', city: 'Pune', languages: ['hindi', 'english'], platforms: ['instagram'], size: 'nano', bio: 'Beauty and make-up campaigns. Close-up work, studio lighting, long shoot days.', media: m[8], samples: [m[8], assets.models[1]], collabs: ['Beauty shoots', 'Campaign shoots'] },
  { slug: 'studio-ishaan', name: 'Ishaan G.', type: 'photographer', category: 'fashion', city: 'Mumbai', languages: ['hindi', 'english'], platforms: ['instagram'], size: 'nano', bio: 'Fashion and product photographer. Studio sets, lookbooks and e-commerce catalogues.', media: assets.models[0], samples: [assets.models[0], assets.models[1]], collabs: ['Product shoots', 'Lookbooks', 'Campaign stills'] },
];

export const creatorBySlug = (slug: string) => creators.find((c) => c.slug === slug);

/** The /v3/creators directory page. */
export const directory = {
  meta: { title: 'Explore creators', description: 'Browse influencers, UGC creators, photographers, videographers, models and actors in the Content Creation Company network.' },
  hero: {
    badge: 'Creator directory',
    headline: ['Explore', { before: 'our ', accent: 'creators.', style: 'block' }] satisfies Headline,
    lead: 'Filter by category, city, platform, size, language and creator type. See someone who fits? Ask for them, or ask us for a shortlist.',
  },
  filters: { category: 'Category', city: 'City', platform: 'Platform', size: 'Size', language: 'Language', type: 'Creator type', all: 'All', clear: 'Clear filters' },
  count: (n: number) => `${n} ${n === 1 ? 'creator' : 'creators'}`,
  empty: { title: 'No one matches all of that yet.', body: 'Loosen a filter, or tell us what you need and we will build the shortlist for you.' },
  view: 'View profile',
  request: 'Request collaboration',
  shortlist: { title: "Can't find the right fit?", body: 'Tell us the brief. Our team shortlists creators by hand, from the network and beyond the directory.', cta: { label: 'Request a shortlist', href: enquireFor({ service: 'influencer' }), track: 'request_collaboration_click' } satisfies Cta },
  note: 'Profiles are published with each creator’s permission. Creators can ask us to correct or remove theirs at any time.',
} as const;

/** The /v3/creators/[slug] profile template. */
export const profile = {
  back: 'All creators',
  more: 'More creators',
  about: 'About',
  location: 'Based in',
  languages: 'Creates in',
  platforms: 'Platforms',
  size: 'Audience size',
  sizeNote: 'Audience figures appear here once verified, with the date they were checked.',
  type: 'Creator type',
  category: 'Category',
  samples: 'Selected work',
  links: 'Social profiles',
  linksPending: 'Links appear here once the creator approves their public profile.',
  availability: 'Availability',
  availabilityPending: 'Confirmed with the creator when you enquire.',
  collabs: 'Open to',
  request: (name: string) => ({ label: `Request ${name}`, track: 'request_collaboration_click' }),
  requestNote: 'We confirm availability, scope and rates with the creator, then come back to you.',
  correction: { label: 'Is this your profile? Request a correction or removal', href: `${v3.contact}?topic=profile` },
} as const;

/** The /v3/for-creators recruitment page. */
export const forCreators = {
  meta: { title: 'For creators: join the network', description: 'Join the Content Creation Company creator network and get considered for brand collaborations, content projects and creator opportunities.' },
  hero: {
    badge: 'For creators',
    headline: ['You create.', { before: 'We ', accent: 'connect.', style: 'block' }] satisfies Headline,
    lead: "Your content has potential. Let's get it in front of the right brands. Join the Content Creation Company creator network and get considered for brand collaborations, content projects and creator opportunities.",
    ctas: [{ label: 'Join the creator network', href: `#${anchors.apply}`, track: 'creator_cta_click' }] satisfies Cta[],
  },
  benefits: {
    label: '// Why join',
    headline: ['What you', { before: 'get ', accent: 'from us.', style: 'orange' }] satisfies Headline,
    items: [
      { icon: 'sparkle', title: 'Brand opportunities', body: 'Access to relevant brand collaboration opportunities, picked for your audience and niche.' },
      { icon: 'bolt', title: 'Paid campaigns', body: 'Consideration for paid campaigns and creator projects, subject to selection and campaign fit.' },
      { icon: 'star', title: 'A growing portfolio', body: 'Opportunities to build a portfolio and work with brands you would actually post about.' },
      { icon: 'heart', title: 'A creator community', body: 'Connection to other creators and to production work: shoots, content days and events.' },
      { icon: 'doc', title: 'Clear briefs', body: 'Clear briefs, deliverables and coordination for every collaboration you are selected for.' },
    ] as const,
  },
  who: {
    label: '// Who can apply',
    headline: ['Big following', { before: 'or ', accent: 'just starting.', style: 'block', wrap: true }] satisfies Headline,
    body: 'If you make things people watch, there is a place for you here.',
    types: ['Nano influencers', 'Micro influencers', 'Mid-tier influencers', 'Macro influencers', 'UGC creators', 'Video creators', 'Photographers', 'Videographers', 'Models', 'Actors', 'Artists', 'Regional-language creators', 'Emerging creators'],
    categoriesLabel: 'Categories we work across',
  },
  process: {
    label: '// What happens after you apply',
    headline: ['Apply in minutes.', { before: 'We ', accent: 'review by hand.', style: 'orange' }] satisfies Headline,
    steps: [
      { n: '01', title: 'Apply', body: 'A short, three-step form: you, your profiles, your work. About five minutes.' },
      { n: '02', title: 'Review', body: 'Our team checks your profile, content and details. If we need more, we ask.' },
      { n: '03', title: 'Approved', body: 'Accepted creators join the network, and the directory if they want a public profile.' },
      { n: '04', title: 'Collaborate', body: 'When a brief fits you, we get in touch with the brief, deliverables and timeline.' },
    ],
    statusesLabel: 'What your application status means',
    statuses: [
      { name: 'New application', meaning: 'Received; not yet reviewed.' },
      { name: 'Under review', meaning: 'The team is checking your profile and details.' },
      { name: 'More information required', meaning: 'We need a clarification or extra links. We will email you.' },
      { name: 'Approved', meaning: 'You are in the network.' },
      { name: 'Not selected', meaning: 'Not accepted at this time. You can apply again later.' },
      { name: 'Inactive', meaning: 'Not available right now, or the profile needs a refresh.' },
    ],
    note: {
      title: 'Straight talk',
      body: 'Joining the network does not guarantee a paid campaign or a set number of opportunities. Selection depends on brand requirements, audience fit, location, content quality, availability and campaign budget.',
    },
  },
  faq: {
    label: '// Creator FAQs',
    headline: ['Questions,', { accent: 'answered.', style: 'orange' }] satisfies Headline,
    // CONFIRM: every answer below with CCC before launch
    items: [
      { q: 'Is there a minimum follower count?', a: 'No fixed minimum. We look at content quality, audience fit and consistency. Emerging creators are welcome to apply.' },
      { q: 'Does it cost anything to join?', a: 'No. Applying and joining the network are free.' },
      { q: 'How long does the review take?', a: 'We review every application by hand. If we need more information, we email you; otherwise you hear back once a decision is made.' },
      { q: 'Will I definitely get paid campaigns?', a: 'Not guaranteed. Selection depends on brand needs, fit, location, availability and budget. Approved creators are considered for every relevant brief.' },
      { q: 'Do you need my account password?', a: 'Never. We will only ever ask for public profile links. Nobody from CCC will ask you to log in or share credentials.' },
      { q: 'Can I update or remove my profile later?', a: 'Yes. Email us or use the contact page and we will correct or remove your details.' },
    ],
  },
  apply: {
    label: '// Apply',
    headline: ['Join the', 'creator', { accent: 'network.', style: 'block' }] satisfies Headline,
    body: 'Three short steps. No passwords, no login: just public links and a little about you.',
  },
  cta: { label: 'Join the creator network', href: applyHref, track: 'creator_cta_click' } satisfies Cta,
} as const;
