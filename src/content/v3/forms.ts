/** v3 forms: the brand campaign enquiry and the three-step creator application. */
import { site } from '../site';

/** "Service required" on the brand enquiry. Keys match the home services (servicesV3) for `?service=`. */
export const serviceOptions = [
  { value: 'influencer', label: 'Influencer campaign' },
  { value: 'ugc', label: 'UGC' },
  { value: 'production', label: 'Shoot / production' },
  { value: 'celebrity', label: 'Celebrity / talent' },
  { value: 'meme', label: 'Meme & community' },
  { value: 'activations', label: 'Activation' },
  { value: 'other', label: 'Other' },
] as const;

export const objectives = [
  { value: 'awareness', label: 'Awareness' },
  { value: 'launch', label: 'Product or store launch' },
  { value: 'engagement', label: 'Engagement' },
  { value: 'content', label: 'Content production' },
  { value: 'traffic', label: 'Traffic' },
  { value: 'sales', label: 'Sales' },
  { value: 'other', label: 'Something else' },
] as const;

export const contactMethods = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone call' },
  { value: 'whatsapp', label: 'WhatsApp' },
] as const;

export const collabPreferences = [
  { value: 'paid', label: 'Paid campaigns' },
  { value: 'barter', label: 'Product / barter' },
  { value: 'ugc', label: 'UGC for brand pages' },
  { value: 'shoots', label: 'Shoots' },
  { value: 'events', label: 'Events & visits' },
  { value: 'long-term', label: 'Long-term partnerships' },
] as const;

export const campaignForm = {
  eyebrow: '// Campaign enquiry',
  title: 'Start a campaign.',
  intro: 'The more we know, the better the first proposal. Fields marked optional can wait.',
  groups: { you: 'You and your brand', campaign: 'The campaign', logistics: 'Reach and timing' },
  fields: {
    brand: 'Brand / company',
    name: 'Contact person',
    email: 'Business email',
    phone: 'Phone',
    link: 'Website or social profile',
    industry: 'Industry',
    services: 'Service required',
    objective: 'Campaign objective',
    description: 'Short brief',
    cities: 'Target city / cities',
    audience: 'Target audience',
    budget: 'Indicative budget',
    timeline: 'Campaign start',
    requirements: 'Anything else? (optional)',
  },
  placeholders: {
    brand: 'Brewhaus Coffee',
    name: 'Aditi Sharma',
    email: 'you@brand.in',
    phone: '98765 43210',
    link: 'brand.in or instagram.com/brand',
    description: 'What you sell, what you want to happen, and anything you have tried before.',
    cities: 'Hyderabad, Bengaluru',
    audience: 'Women 22–35 who buy skincare online',
    requirements: 'Usage rights for ads, languages, a creator you have in mind…',
  },
  reference: 'Came from',
  submit: 'Send the brief',
  success: { title: 'Brief received.', body: 'Thanks. Someone on the team will read it and reply within 24 hours with questions or first options.', cta: 'Done' },
} as const;

export const applicationForm = {
  eyebrow: '// Creator application',
  title: 'Join the network.',
  intro: 'Three short steps. We only ever ask for public links: never a password or a login.',
  steps: ['Basic details', 'Social profiles', 'Creator profile'],
  stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
  next: 'Next',
  back: 'Back',
  fields: {
    name: 'Full name',
    email: 'Email',
    phone: 'Phone',
    city: 'City',
    contactMethod: 'Preferred contact method',
    instagram: 'Instagram (handle or URL)',
    youtube: 'YouTube channel URL',
    otherLinks: 'Other platform links',
    category: 'Primary category',
    tier: 'Follower range',
    creatorType: 'I am a',
    portfolio: 'Portfolio link (optional)',
    bio: 'Short bio',
    languages: 'Languages you create in',
    preferences: 'Open to (optional)',
  },
  placeholders: {
    name: 'Rohan Mehta',
    email: 'you@email.com',
    phone: '98765 43210',
    city: 'Hyderabad',
    instagram: '@yourhandle',
    youtube: 'youtube.com/@yourchannel',
    otherLinks: 'Moj, LinkedIn, Behance… one per line',
    portfolio: 'drive.google.com/… or your website',
    bio: 'What you make, who watches, and a piece you are proud of.',
  },
  needOneLink: 'Add at least one profile: Instagram, YouTube or another platform',
  /** Consent wording the brief asks for: store and review the profile, and contact the applicant. */
  consent: { before: 'By submitting, you agree that we may store and review your profile and contact you about opportunities, as set out in our', after: '.' },
  submit: 'Submit application',
  success: { title: 'Application received.', body: 'Thanks. Your application has been received and will be reviewed by our team.', cta: 'Done' },
  error: `Something went wrong. Please try again or email us at ${site.email}`,
} as const;
