import { HeroV3 } from '@/components/v3/HeroV3';
import { AudienceCards } from '@/components/v3/AudienceCards';
import { ServicesListV3 } from '@/components/v3/ServicesListV3';
import { CreatorsRail } from '@/components/v3/CreatorsRail';
import { WhyV3 } from '@/components/v3/WhyV3';
import { HowV3 } from '@/components/v3/HowV3';
import { WorkGrid } from '@/components/v3/WorkGrid';
import { ContentWall } from '@/components/v3/ContentWall';
import { FinalCtaV3 } from '@/components/v3/FinalCtaV3';

/**
 * v3 home, in the brief's order. Section 9 (testimonials) is left out on purpose: the brief says
 * to omit it until genuine, permission-approved testimonials exist.
 */
export default function HomeV3() {
  return (
    <>
      <HeroV3 />
      <AudienceCards />
      <ServicesListV3 />
      <CreatorsRail />
      <WhyV3 />
      <HowV3 />
      <WorkGrid limit={4} />
      <ContentWall />
      <FinalCtaV3 />
    </>
  );
}
