/**
 * Shared vocabularies: the directory filters, the creator application and the brand enquiry
 * all use these, so a creator's answers map straight onto the filters brands see.
 */
import { followerTiers } from '../forms';

const opts = <const T extends readonly string[]>(labels: T) => labels.map((label) => ({ value: label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''), label }));

export const creatorCategories = opts(['Fashion', 'Food', 'Beauty', 'Fitness', 'Travel', 'Lifestyle', 'Technology', 'Education', 'Parenting', 'Entertainment', 'Finance', 'Gaming', 'Other'] as const);

export const creatorTypes = [
  { value: 'influencer', label: 'Influencer' },
  { value: 'ugc', label: 'UGC creator' },
  { value: 'photographer', label: 'Photographer' },
  { value: 'videographer', label: 'Videographer' },
  { value: 'model', label: 'Model' },
  { value: 'actor', label: 'Actor' },
  { value: 'other', label: 'Other' },
] as const;

export const platforms = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'other', label: 'Other' },
] as const;

export const creatorSizes = followerTiers;

export const languages = opts(['Hindi', 'English', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Marathi', 'Bengali', 'Gujarati', 'Punjabi'] as const);

/** Brand-side industries (the creator categories, phrased for a business). */
export const industries = opts([
  'Food & Beverage',
  'Fashion & Apparel',
  'Beauty & Personal care',
  'Health & Fitness',
  'Travel & Hospitality',
  'Consumer tech',
  'Education',
  'Finance',
  'Real estate',
  'Retail & D2C',
  'Entertainment & Media',
  'Other',
] as const);

export const labelOf = (list: readonly { value: string; label: string }[], value: string) => list.find((o) => o.value === value)?.label ?? value;
