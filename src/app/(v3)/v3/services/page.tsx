import type { Metadata } from 'next';
import { servicesIndex } from '@/content/v3/services';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { ServicesListV3 } from '@/components/v3/ServicesListV3';
import { HowV3 } from '@/components/v3/HowV3';
import { FinalCtaV3 } from '@/components/v3/FinalCtaV3';

export const metadata: Metadata = { title: servicesIndex.meta.title, description: servicesIndex.meta.description };

/** All services: the index, how a campaign runs, and the closing call. */
export default function ServicesIndexPage() {
  return (
    <>
      <PageHeroV2 {...servicesIndex.hero} size="d2" />
      <ServicesListV3 intro={false} />
      <HowV3 />
      <FinalCtaV3 />
    </>
  );
}
