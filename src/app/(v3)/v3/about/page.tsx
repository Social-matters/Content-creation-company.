import type { Metadata } from 'next';
import { assets } from '@/content/assets';
import { aboutV3 } from '@/content/v3/company';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { NumberedGrid } from '@/components/sections/Grids';
import { AboutBackerV3, AboutStoryV3 } from '@/components/v3/CompanySections';

export const metadata: Metadata = { title: aboutV3.meta.title, description: aboutV3.meta.description };

/** About: story, approach and the Social Matters relationship. Team profiles wait for real photos and consent. */
export default function AboutV3Page() {
  return (
    <>
      <PageHeroV2 {...aboutV3.hero} media={assets.models[0]} />
      <AboutStoryV3 />
      <NumberedGrid {...aboutV3.approach} tone="dark" />
      <AboutBackerV3 />
    </>
  );
}
