/** Insights: practical guides on influencer marketing, UGC and the creator economy. */
import type { Headline, MediaSlot } from '../types';
import { assets } from '../assets';

export type Article = {
  slug: string;
  title: string;
  dek: string;
  topic: 'Influencer marketing' | 'UGC' | 'Creators';
  minutes: number;
  date: string;
  cover: MediaSlot;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
};

// CONFIRM: CCC to review and approve each article before launch
export const articles: Article[] = [
  {
    slug: 'how-to-brief-an-influencer',
    title: 'How to brief an influencer (without killing what makes them good)',
    dek: 'A one-page brief that gives creators room to be themselves and still gets you the content you need.',
    topic: 'Influencer marketing',
    minutes: 5,
    date: '2026-12-04',
    cover: assets.sets[0],
    sections: [
      {
        heading: 'Start with one goal',
        paragraphs: [
          'Awareness, a launch, sign-ups, store visits: pick the one that matters most for this campaign. A brief that asks a 30-second reel to do everything ends up doing nothing well.',
          'Write the goal as a sentence a creator can repeat back to you, such as "people in Pune should know our café exists and want to try the cold coffee".',
        ],
      },
      {
        heading: 'Say what must be true, not what to say',
        paragraphs: ['Creators know their audience better than any script. Give them the facts that cannot change and let them find the words.'],
        list: ['The product, the price point and where to buy it', 'Two or three points that must come across', 'Anything that must not be said or shown', 'The disclosure the platform and the law require'],
      },
      {
        heading: 'Agree the deliverables up front',
        paragraphs: [
          'Formats, number of pieces, posting window, whether stories or links are included, how many rounds of changes, and where else you want to use the content. Usage rights for ads are a separate line item; agree them now, not after the reel does well.',
        ],
      },
      {
        heading: 'Show, then trust',
        paragraphs: [
          'Share two or three examples of content you like, ideally from the creator’s own feed. Then review drafts against the brief, not against your personal taste. If the brief was clear, most drafts need small changes, not reshoots.',
        ],
      },
    ],
  },
  {
    slug: 'ugc-or-influencer-content',
    title: 'UGC or influencer content: which one do you actually need?',
    dek: 'They look similar on a phone screen. They do different jobs.',
    topic: 'UGC',
    minutes: 4,
    date: '2026-12-04',
    cover: assets.mosaic[3],
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'Influencer content is posted on the creator’s own account, to their own followers: you are buying reach and trust. UGC is made by a creator for your channels and your ads: you are buying the content itself.',
        ],
      },
      {
        heading: 'Choose influencer content when',
        paragraphs: [],
        list: ['You need people to hear about you for the first time', 'A specific community or city matters more than raw numbers', 'A recommendation from a familiar face will move people'],
      },
      {
        heading: 'Choose UGC when',
        paragraphs: [],
        list: ['Your ads need fresh creative every week', 'Polished studio videos are not converting', 'You want product demos, reviews and unboxing for your own page'],
      },
      {
        heading: 'Or do both',
        paragraphs: [
          'Many brands run an influencer campaign for reach and license the best-performing posts as ads. If that is the plan, agree usage rights in the original deal; it is cheaper and simpler than negotiating later.',
        ],
      },
    ],
  },
  {
    slug: 'nano-micro-or-macro',
    title: 'Nano, micro or macro: picking the right creator size',
    dek: 'Bigger is not always better. Match the creator to the job.',
    topic: 'Creators',
    minutes: 4,
    date: '2026-12-04',
    cover: assets.mosaic[16],
    sections: [
      {
        heading: 'What the tiers mean',
        paragraphs: ['Rough guides, not rules: nano is under 10K followers, micro is 10K to 100K, mid-tier is 100K to 500K and macro is above that. Platforms and niches vary, so treat the lines as soft.'],
      },
      {
        heading: 'Smaller creators: depth',
        paragraphs: [
          'Nano and micro creators often know a large share of their audience, live in the same city and reply to comments. They suit local launches, store visits, regional languages and products that need a personal recommendation. Several smaller creators also give you more content to reuse.',
        ],
      },
      {
        heading: 'Bigger creators: breadth',
        paragraphs: ['Mid-tier and macro creators bring reach and recognition in one go. They suit national launches and moments where being seen widely, quickly, matters more than a close community.'],
      },
      {
        heading: 'Look past the follower count',
        paragraphs: ['Whatever the size, check what actually matters for your brief:'],
        list: ['Who the audience is, and where they live', 'Whether people comment and save, not just like', 'How the creator handles brand work they have already done', 'Whether their content looks like something your customers watch'],
      },
    ],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

export const insightsPage = {
  meta: { title: 'Insights', description: 'Practical guides on influencer marketing, UGC and working with creators in India.' },
  hero: {
    badge: 'Insights',
    headline: ['Notes from', { accent: 'the set.', style: 'block' }] satisfies Headline,
    lead: 'Practical guides on influencer marketing, UGC and working with creators. Short, specific, no fluff.',
  },
  read: 'Read',
  minutes: (n: number) => `${n} min read`,
  back: 'All insights',
  more: 'Keep reading',
} as const;
