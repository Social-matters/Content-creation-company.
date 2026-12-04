import type { Metadata } from 'next';
import { assets } from '@/content/assets';
import { forBrands } from '@/content/v3/brands';
import { anchors } from '@/content/v3/site';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { SolutionsStack } from '@/components/v3/SolutionsStack';
import { PackagesV3 } from '@/components/v3/PackagesV3';
import { HowV3 } from '@/components/v3/HowV3';
import { WorkGrid } from '@/components/v3/WorkGrid';
import { FaqV3 } from '@/components/v3/FaqV3';
import { EnquireSection } from '@/components/v3/EnquireSection';

export const metadata: Metadata = { title: forBrands.meta.title, description: forBrands.meta.description };

/** Brand sales page: solutions, campaign shapes, process, proof, FAQs and the enquiry. */
export default function ForBrandsPage() {
  return (
    <>
      <PageHeroV2 {...forBrands.hero} media={assets.sets[0]} size="d2" />
      <SolutionsStack id={anchors.solutions} />
      <PackagesV3 />
      <HowV3 tone="white" under="bg-cream" />
      <WorkGrid limit={2} />
      <FaqV3 id={anchors.faq} {...forBrands.faq} />
      <EnquireSection />
    </>
  );
}
