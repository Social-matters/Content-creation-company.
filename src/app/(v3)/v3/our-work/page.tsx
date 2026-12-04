import type { Metadata } from 'next';
import { assets } from '@/content/assets';
import { workPage } from '@/content/v3/work';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { WorkGrid } from '@/components/v3/WorkGrid';
import { ContentWall } from '@/components/v3/ContentWall';
import { FinalCtaV3 } from '@/components/v3/FinalCtaV3';

export const metadata: Metadata = { title: workPage.meta.title, description: workPage.meta.description };

/** Portfolio: filterable case studies, then the content wall. */
export default function OurWorkPage() {
  return (
    <>
      <PageHeroV2 {...workPage.hero} media={assets.categories.lifestyle} />
      <WorkGrid filters tone="light" intro={false} />
      <ContentWall under="bg-cream" />
      <FinalCtaV3 />
    </>
  );
}
