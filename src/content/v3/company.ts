/** v3 About and Contact pages. */
import type { Cta, Headline } from '../types';
import { site } from '../site';
import { applyHref, enquireHref, joinTheNetwork, startCampaign } from './site';

export const aboutV3 = {
  meta: { title: 'About us', description: 'Content Creation Company is a creator-powered content and influencer marketing network, an initiative by Social Matters.' },
  hero: {
    badge: 'About us',
    headline: ['Good content', 'starts with the', { accent: 'right people.', style: 'block', wrap: true }] satisfies Headline,
    lead: 'Content Creation Company is a creator-powered content and influencer marketing network. We bring brands, creators and production together, and make the work between them simple.',
  },
  story: {
    label: '// Our story',
    headline: ['Brands have stories.', { before: 'Creators make ', accent: 'them travel.', style: 'orange' }] satisfies Headline,
    // CONFIRM: company story with CCC before launch
    paragraphs: [
      'Brands need content people actually want to watch, and more of it than ever. Creators have the ideas, the audiences and the craft, but finding the right brand work is slow and uncertain.',
      'We sit between the two. We find the creators, shape the brief, run the shoot or the campaign, and hand back content that works on the feed and in the ads.',
      'Influencer marketing and content production under one roof, coordinated by one team.',
    ],
  },
  approach: {
    label: '// How we work',
    headline: ['Four things', "we don't", { accent: 'bend on.', style: 'block' }] satisfies Headline,
    items: [
      { n: '01', title: 'People first', body: 'Creators are matched by people who watch their work, not by follower count alone.' },
      { n: '02', title: 'Clear briefs', body: 'Creators know what is expected, brands know what is coming, before anyone starts.' },
      { n: '03', title: 'Honest numbers', body: 'We report what we can verify, with the period and the source. Nothing invented.' },
      { n: '04', title: 'Made for India', body: 'Cities, languages and audiences across the country, not just the metros.' },
    ],
  },
  team: {
    label: '// The team',
    headline: ['Who you', { before: 'work ', accent: 'with.', style: 'block' }] satisfies Headline,
    body: 'One team covers the whole job. Profiles with names and photos are added once each person approves them.',
    // CONFIRM: team structure with CCC; add names and photos only with each person's consent
    items: [
      { n: '01', title: 'Brand partnerships', body: 'Your first contact: reads the brief, scopes the plan and the proposal.' },
      { n: '02', title: 'Creator network', body: 'Reviews applications, knows the creators, builds every shortlist.' },
      { n: '03', title: 'Campaign management', body: 'Briefs, approvals, posting schedules and reporting, day to day.' },
      { n: '04', title: 'Production', body: 'Shoots, crews, casting and the edit, from concept to delivery.' },
    ],
  },
  backer: {
    label: '// The team behind it',
    title: 'An initiative by Social Matters.',
    body: 'Content Creation Company is backed by Social Matters, bringing years of hands-on social media and content work for Indian brands.', // CONFIRM: wording and the relationship with Social Matters
  },
  ctas: { title: 'Which side are you on?', items: [startCampaign, joinTheNetwork] satisfies Cta[] },
} as const;

export const contactV3 = {
  meta: { title: 'Contact', description: 'Start a campaign, apply to the creator network, or send us a message. Separate routes for brands and creators.' },
  hero: {
    badge: site.replyNote,
    headline: ['Say', { accent: 'hello.', style: 'block' }] satisfies Headline,
    lead: 'Brands and creators each have their own route, so your message lands with the right person.',
  },
  routes: [
    { key: 'brand', eyebrow: 'For brands', title: 'Start a campaign', body: 'Tell us the brief: service, budget, cities and timeline. We reply with a plan.', cta: { label: 'Open the brand form', href: enquireHref, track: 'brand_cta_click' } },
    { key: 'creator', eyebrow: 'For creators', title: 'Join the network', body: 'Apply in three short steps. We review every application by hand.', cta: { label: 'Open the application', href: applyHref, track: 'creator_cta_click' } },
  ] satisfies { key: string; eyebrow: string; title: string; body: string; cta: Cta }[],
  general: {
    label: '// Everything else',
    title: 'Press, partners, venues or a profile change?',
    body: 'Send a message and we will route it. Creators asking for a profile correction or removal: say which profile.',
  },
  email: { label: 'Or email', value: site.email },
} as const;
