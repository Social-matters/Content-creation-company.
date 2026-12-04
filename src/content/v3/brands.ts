/** The /v3/for-brands sales page. No prices anywhere: every package is quoted per brief. */
import type { Cta, Headline, MediaSlot } from '../types';
import { assets } from '../assets';
import { anchors, v3 } from './site';

export const forBrands = {
  meta: { title: 'For brands: start a campaign', description: 'Influencer campaigns, UGC production, content production, celebrity and talent collaborations and brand activations, planned and run by one team.' },
  hero: {
    badge: 'For brands',
    headline: ['Your brand', 'needs more', 'than just', { accent: 'content.', style: 'block' }] satisfies Headline,
    lead: 'It needs the right people to tell its story. We help brands discover creators, execute influencer campaigns, produce UGC and create content that connects with real audiences.',
    ctas: [
      { label: 'Start a campaign', href: `#${anchors.enquire}`, track: 'brand_cta_click' },
      { label: 'Explore our work', href: v3.work, track: 'case_study_view' },
    ] satisfies Cta[],
  },
  solutions: {
    label: '// Brand solutions',
    headline: ['What you', { before: 'can ', accent: 'get from us.', style: 'orange' }] satisfies Headline,
    body: 'Each one can run on its own or as part of one campaign.',
    pricing: 'Contact for pricing',
    more: 'Learn more',
    items: [
      { key: 'influencer', n: '01', title: 'Influencer Campaigns', body: 'Creator discovery, shortlisting, negotiation and coordination, briefing, publishing coordination and reporting.', facts: ['Discovery & shortlisting', 'Briefing', 'Reporting'], media: assets.mosaic[6] },
      { key: 'ugc', n: '02', title: 'UGC Production', body: 'Creator videos, product demonstrations, testimonials, unboxing and ad-creative assets.', facts: ['Product demos', 'Unboxing', 'Ad creatives'], media: assets.mosaic[10] },
      { key: 'production', n: '03', title: 'Content Production', body: 'Reels, photography, scripts, product shoots, editing and production.', facts: ['Scripts', 'Shoots', 'Editing'], media: assets.models[0] },
      { key: 'celebrity', n: '04', title: 'Celebrity & Talent', body: 'Actor and celebrity collaborations, endorsements and appearances, subject to availability and approvals.', facts: ['Endorsements', 'Appearances', 'Collaborations'], media: assets.sets[1] },
      { key: 'activations', n: '05', title: 'Brand Activations', body: 'Creator visits, store activations, events and multi-creator experiences.', facts: ['Creator visits', 'Store activations', 'Events'], media: assets.ctaCreator },
    ] satisfies { key: string; n: string; title: string; body: string; facts: string[]; media: MediaSlot }[],
  },
  packages: {
    label: '// Campaign solutions',
    headline: ['Start small.', { before: 'Or ', accent: 'go big.', style: 'block' }] satisfies Headline,
    body: 'Indicative shapes to start the conversation. Every one is scoped and quoted per brief.',
    quote: 'Quote per brief',
    cta: 'Ask about this',
    note: 'Proposals spell out creator fees, production, travel, usage rights, paid-media licensing, taxes and management fees, so nothing arrives as a surprise.',
    items: [
      { key: 'creator-starter', name: 'Creator Starter', scope: 'A small creator group: discovery, matching, brief, coordination and a campaign summary.', for: 'First campaigns and local launches' },
      { key: 'brand-buzz', name: 'Brand Buzz', scope: 'A multi-creator campaign: reels and stories, content approvals and performance reporting.', for: 'Launches and seasonal pushes' },
      { key: 'creator-takeover', name: 'Creator Takeover', scope: 'A larger or multi-city activation: creator coordination, visits and production support.', for: 'Openings, events and city rollouts' },
      { key: 'content-engine', name: 'Content Engine', scope: 'Recurring UGC, creator content, brand shoots, reels and photography.', for: 'Brands that post and advertise every week' },
    ],
  },
  creators: {
    label: '// Creators for every brief',
    headline: ['Every niche.', { before: 'Every ', accent: 'city.', style: 'block' }] satisfies Headline,
    body: 'Influencers, UGC creators, photographers, videographers, models and actors, across categories and languages. Pick a category to see who is in the network.',
    types: ['Nano to macro influencers', 'UGC creators', 'Photographers', 'Videographers', 'Models', 'Actors', 'Regional-language creators'],
    typesLabel: 'Creator types',
    categoriesLabel: 'Browse by category',
    cta: { label: 'Browse the directory', href: v3.directory, track: 'creator_directory_view' } satisfies Cta,
  },
  faq: {
    label: '// Brand FAQs',
    headline: ['Before you', { accent: 'ask.', style: 'orange' }] satisfies Headline,
    // CONFIRM: every answer below with CCC before launch
    items: [
      { q: 'What does a campaign cost?', a: 'It depends on the creators, the deliverables, production and usage rights. Tell us your budget range in the form and we will scope a plan that fits it, with every cost itemised.' },
      { q: 'How do you choose creators?', a: 'Our team shortlists creators by niche, city, language, audience fit and content quality, then shares the shortlist with you for approval before anything is booked.' },
      { q: 'Do we approve the content before it goes live?', a: 'Yes. Drafts come to you for review against the brief; changes are agreed before publishing.' },
      { q: 'Can we use the content in our ads?', a: 'Usage rights and paid-media licensing are agreed per creator and listed in the proposal, so you know exactly where you can use each piece.' },
      { q: 'Which cities do you cover?', a: 'Creators across India, including regional-language creators. Tell us your target cities and we plan around them.' },
      { q: 'What reporting do we get?', a: 'Links to every agreed piece of content and performance reporting where the platforms make it available.' },
    ],
  },
  enquire: {
    label: '// Start a campaign',
    headline: ['Tell us', 'about', { before: 'the ', accent: 'brief.', style: 'block' }] satisfies Headline,
    body: 'A few details and we come back with creators, formats and a plan. No obligation.',
    next: [
      { title: 'We read every brief', body: 'Someone on the team reviews it and checks fit.' },
      { title: 'We reply within 24 hours', body: 'With questions, or a first set of options.' }, // CONFIRM: response time
      { title: 'You get a proposal', body: 'Creators, deliverables, timeline and an itemised quote.' },
    ],
  },
} as const;
