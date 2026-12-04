/**
 * Every form's shape, used twice: by the browser (react-hook-form) and again by the server
 * action. Each form has its own `kind`, so both sides run exactly the same schema.
 */
import { z } from 'zod';
import { UTM_KEYS } from '@/lib/lead-context';
import { categories, followerTiers, formCopy } from '@/content/forms';
import { brandNeeds, budgets, priceUnits, talentTypes, timelines } from '@/content/v2/forms';
import { applicationForm, collabPreferences, contactMethods, objectives, serviceOptions } from '@/content/v3/forms';
import { creatorCategories, creatorTypes, industries, languages } from '@/content/v3/taxonomy';

const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit Indian mobile number'));

const name = z.string().trim().min(2, 'Enter your name').max(80);
const email = z.string().trim().toLowerCase().max(160).pipe(z.email('Enter a valid email'));
const city = z.string().trim().min(2, 'Enter your city').max(60);
const values = <T extends readonly { value: string }[]>(list: T) => list.map((o) => o.value) as [T[number]['value'], ...T[number]['value'][]];
/** react-hook-form gives `false` for an untouched checkbox group and a string for a single tick. */
const asArray = (v: unknown) => (v === false || v == null || v === '' ? [] : Array.isArray(v) ? v : [v]);

const consent = z.boolean(formCopy.consent.required).refine((v) => v, formCopy.consent.required);
/** Honeypot: real users never see or fill it. */
const website = z.string().max(0).optional();
const always = { consent, website };

const brandBase = {
  name,
  brand: z.string().trim().min(2, 'Enter your brand name').max(80),
  email,
  phone,
  category: z.enum(categories, 'Pick a category'),
  city,
  description: z.string().trim().min(10, 'A line or two helps us prepare').max(1200),
  ...always,
};
const brandDetail = {
  ...brandBase,
  needs: z.preprocess(asArray, z.array(z.enum(values(brandNeeds))).min(1, 'Pick at least one')),
  budget: z.enum(values(budgets), 'Pick a budget range'),
  timeline: z.enum(values(timelines), 'Pick a timeline'),
};

/** Brand application, and the two enquiry forms on the Celebrities and Model Shoots pages. */
export const brandSchema = z.object({ kind: z.literal('brand'), ...brandDetail });
export const celebritySchema = z.object({ kind: z.literal('celebrity'), ...brandDetail });
export const modelShootSchema = z.object({ kind: z.literal('model-shoot'), ...brandDetail });

const creatorBase = {
  name,
  instagram: z
    .string()
    .trim()
    .transform((v) => v.replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace(/\/$/, ''))
    .pipe(z.string().regex(/^[A-Za-z0-9._]{1,30}$/, 'Enter a valid Instagram handle')),
  email,
  phone,
  niche: z.enum(categories, 'Pick your niche'),
  tier: z.enum(followerTiers.map((t) => t.value) as [string, ...string[]], 'Pick your follower range'),
  city,
  languages: z.string().trim().min(2, 'Which languages do you create in?').max(120),
  description: z.string().trim().min(10, 'A line or two helps us review you').max(1200),
  ...always,
};

/** Rupees, typed as text so "5,000" and "₹5000" are accepted. Stays internal to CCC. */
const basePrice = z
  .string()
  .transform((v) => v.replace(/[₹,\s]/g, ''))
  .pipe(z.string().regex(/^\d{3,8}$/, 'Enter your rate in rupees (at least ₹100), numbers only'));

/** Influencer-network application. */
export const creatorSchema = z.object({
  kind: z.literal('creator'),
  ...creatorBase,
  type: z.enum(values(talentTypes), 'Tell us what you do'),
  basePrice,
  priceUnit: z.enum(values(priceUnits), 'Pick what the rate covers'),
});

export const contactSchema = z.object({
  kind: z.literal('contact'),
  name,
  email,
  message: z.string().trim().min(10, 'A line or two helps us reply').max(2000),
  ...always,
});

export const earlyAccessSchema = z.object({ kind: z.literal('early-access'), email, ...always });

/** Optional free text: blank becomes undefined so it is left out of the email. */
const optionalText = (max: number) => z.string().trim().max(max).optional().transform((v) => v || undefined);
/** Optional link. Accepts "brand.in" as well as "https://brand.in". */
const optionalUrl = (message: string) =>
  z
    .string()
    .trim()
    .max(300)
    .optional()
    .transform((v) => v || undefined)
    .pipe(z.string().regex(/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i, message).optional());
const handle = z
  .string()
  .trim()
  .max(120)
  .optional()
  .transform((v) => v?.replace(/^@/, '').replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, '').replace(/[/?].*$/, '') || undefined)
  .pipe(z.string().regex(/^[A-Za-z0-9._]{1,30}$/, 'Enter a valid Instagram handle or profile URL').optional());
const youtube = optionalUrl('Enter a YouTube channel URL').pipe(z.string().regex(/youtu\.?be/i, 'Enter a YouTube channel URL').optional());

/** v3 brand enquiry (/v3/for-brands). */
export const campaignEnquirySchema = z.object({
  kind: z.literal('campaign-enquiry'),
  brand: z.string().trim().min(2, 'Enter your brand or company name').max(80),
  name,
  email,
  phone,
  link: z.string().trim().min(4, 'Add your website or a social profile').max(300),
  industry: z.enum(values(industries), 'Pick an industry'),
  services: z.preprocess(asArray, z.array(z.enum(values(serviceOptions))).min(1, 'Pick at least one')),
  objective: z.enum(values(objectives), 'Pick an objective'),
  description: z.string().trim().min(10, 'A line or two helps us prepare').max(1500),
  cities: z.string().trim().min(2, 'Which cities should this reach?').max(160),
  audience: z.string().trim().min(2, 'Who should see it?').max(200),
  budget: z.enum(values(budgets), 'Pick a budget range'),
  timeline: z.enum(values(timelines), 'Pick a timeline'),
  requirements: optionalText(1200),
  /** Set by the link that opened the form (a creator, a case study or a package). */
  reference: optionalText(120),
  ...always,
});

/** v3 creator application (/v3/for-creators): three steps, one schema. */
export const creatorApplicationSchema = z
  .object({
    kind: z.literal('creator-application'),
    name,
    email,
    phone,
    city,
    contactMethod: z.enum(values(contactMethods), 'How should we reach you?'),
    instagram: handle,
    youtube,
    otherLinks: optionalText(600),
    primaryCategory: z.enum(values(creatorCategories), 'Pick your main category'),
    tier: z.enum(followerTiers.map((t) => t.value) as [string, ...string[]], 'Pick your follower range'),
    creatorType: z.enum(values(creatorTypes), 'Tell us what you do'),
    portfolio: optionalUrl('Enter a valid link'),
    description: z.string().trim().min(10, 'A line or two helps us review you').max(1200),
    languages: z.preprocess(asArray, z.array(z.enum(values(languages))).min(1, 'Pick at least one')),
    preferences: z.preprocess(asArray, z.array(z.enum(values(collabPreferences)))),
    ...always,
  })
  .refine((v) => v.instagram || v.youtube || v.otherLinks, { message: applicationForm.needOneLink, path: ['instagram'] });

export const leadSchema = z.discriminatedUnion('kind', [brandSchema, celebritySchema, modelShootSchema, creatorSchema, contactSchema, earlyAccessSchema, campaignEnquirySchema, creatorApplicationSchema]);

/** Where a submission came from. Informational only, so bad values are dropped rather than rejected. */
export const leadContextSchema = z
  .object({
    page: z.string().max(300).startsWith('/').catch('/'),
    utm: z.partialRecord(z.enum(UTM_KEYS), z.string().max(200)).catch({}),
  })
  .catch({ page: '/', utm: {} });

export type Lead = z.output<typeof leadSchema>;
export type LeadContext = z.output<typeof leadContextSchema>;
/** Field sets for the forms (the widest variant of each; `kind` picks the schema). */
export type BrandFormInput = Omit<z.input<typeof brandSchema>, 'kind'> & { kind: 'brand' | 'celebrity' | 'model-shoot' };
export type CreatorFormInput = z.input<typeof creatorSchema>;
export type ContactFormInput = z.input<typeof contactSchema>;
export type EarlyAccessFormInput = z.input<typeof earlyAccessSchema>;
export type CampaignEnquiryInput = z.input<typeof campaignEnquirySchema>;
export type CreatorApplicationInput = z.input<typeof creatorApplicationSchema>;
