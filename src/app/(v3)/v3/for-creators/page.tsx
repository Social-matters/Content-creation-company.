import type { Metadata } from 'next';
import { assets } from '@/content/assets';
import { forCreators } from '@/content/v3/creators';
import { anchors } from '@/content/v3/site';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { ApplyProcess, ApplySectionV3, BenefitsV3, WhoCanApply } from '@/components/v3/CreatorSections';
import { FaqV3 } from '@/components/v3/FaqV3';

export const metadata: Metadata = { title: forCreators.meta.title, description: forCreators.meta.description };

/**
 * Creator recruitment page. Short and to the point: creators shouldn't wade through brand sales
 * copy to apply. The form comes before the FAQ so the main action is never far away.
 */
export default function ForCreatorsPage() {
  return (
    <>
      <PageHeroV2 {...forCreators.hero} media={assets.mosaic[11]} />
      <BenefitsV3 />
      <WhoCanApply />
      <ApplyProcess />
      <ApplySectionV3 />
      <FaqV3 id={anchors.faq} {...forCreators.faq} />
    </>
  );
}
