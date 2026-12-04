import type { Metadata } from 'next';
import { assets } from '@/content/assets';
import { aboutV3 } from '@/content/v3/company';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { NumberedGrid } from '@/components/sections/Grids';
import { AboutBackerV3, AboutStoryV3 } from '@/components/v3/CompanySections';

export const metadata: Metadata = { title: aboutV3.meta.title, description: aboutV3.meta.description };

/** About: story, approach, the team and the Social Matters relationship (brief §4). */
export default function AboutV3Page() {
  return (
    <>
      <PageHeroV2 {...aboutV3.hero} media={assets.models[0]} fit="long" />
      <AboutStoryV3 />
      <NumberedGrid {...aboutV3.approach} tone="dark" />
      <NumberedGrid {...aboutV3.team} />
      <AboutBackerV3 />
    </>
  );
}
