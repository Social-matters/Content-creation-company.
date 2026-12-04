/**
 * v3 chrome and routes. v3 follows the redesign brief (docs/v3-brief.md): two audiences,
 * two journeys. Brands start campaigns; creators join the network. It lives at /v3 next to
 * the live site and is kept out of search until it replaces it.
 */
import type { Cta, FooterContent, LinkItem, NavContent } from '../types';
import { site } from '../site';

export const v3 = {
  home: '/v3',
  brands: '/v3/for-brands',
  creators: '/v3/for-creators',
  directory: '/v3/creators',
  work: '/v3/our-work',
  about: '/v3/about',
  contact: '/v3/contact',
  insights: '/v3/insights',
  services: '/v3/services',
} as const;

/** Section ids that other pages link to. */
export const anchors = { enquire: 'enquire', apply: 'apply', solutions: 'solutions', faq: 'faq' } as const;

export const enquireHref = `${v3.brands}#${anchors.enquire}`;
export const applyHref = `${v3.creators}#${anchors.apply}`;
/** The brand form with a service (or a creator) pre-filled. */
export const enquireFor = (params: Record<string, string>) => `${v3.brands}?${new URLSearchParams(params)}#${anchors.enquire}`;

export const startCampaign = { label: 'Start a campaign', href: enquireHref, track: 'brand_cta_click' } satisfies Cta;
export const joinTheNetwork = { label: 'Join the network', href: applyHref, track: 'creator_cta_click' } satisfies Cta;

export const navV3 = {
  home: v3.home,
  links: [
    { label: 'For Brands', href: v3.brands },
    { label: 'For Creators', href: v3.creators },
    { label: 'Creators', href: v3.directory },
    { label: 'Our Work', href: v3.work },
    { label: 'About', href: v3.about },
  ] satisfies LinkItem[],
  cta: startCampaign,
  secondary: joinTheNetwork,
  menu: 'Menu',
  close: 'Close',
  skip: 'Skip to content',
} as const satisfies NavContent;

export const footerV3 = {
  home: v3.home,
  tagline: 'The people behind the content. Creators, influencers and storytellers, matched to brands that need them.',
  columns: [
    {
      title: 'For brands',
      links: [
        { label: 'Start a campaign', href: enquireHref },
        { label: 'Brand solutions', href: `${v3.brands}#${anchors.solutions}` },
        { label: 'Explore creators', href: v3.directory },
        { label: 'Our work', href: v3.work },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'Influencers', href: '/v3/services/influencer-marketing' },
        { label: 'UGC', href: '/v3/services/ugc-creator-content' },
        { label: 'Brand shoots', href: '/v3/services/brand-shoots-production' },
        { label: 'Celebrities', href: '/v3/services/celebrity-talent-collaborations' },
        { label: 'Memes', href: '/v3/services/meme-community-marketing' },
        { label: 'Activations', href: '/v3/services/creator-activations-experiences' },
      ],
    },
    {
      title: 'For creators',
      links: [
        { label: 'Join the network', href: applyHref },
        { label: 'Why join', href: v3.creators },
        { label: 'Creator FAQs', href: `${v3.creators}#${anchors.faq}` },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: v3.about },
        { label: 'Insights', href: v3.insights },
        { label: 'Contact', href: v3.contact },
      ],
    },
  ],
  join: { label: 'Join the creator network', href: applyHref, track: 'creator_cta_click' },
  socialTitle: 'Social',
  contactTitle: 'Say hello',
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
  copyright: '© 2026 Content Creation Company.',
  credit: 'An initiative by Social Matters', // CONFIRM: wording and permission to show the relationship
  wordmark: 'CCC.',
} as const satisfies FooterContent;

export const metaV3 = {
  title: `${site.name}: The people behind the content`,
  description: 'We connect brands with creators, influencers and storytellers to make content people actually want to watch. Influencer campaigns, UGC, brand shoots and creator collaborations across India.',
} as const;

/** Small visible tag on sample profiles, case studies and footage while PLACEHOLDER_CONTENT is on. */
export const sampleTags = {
  profile: 'Sample profile',
  caseStudy: 'Sample case study',
  footage: 'Sample footage',
} as const;
