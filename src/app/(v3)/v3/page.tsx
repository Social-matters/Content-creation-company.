import { HeroV3 } from '@/components/v3/HeroV3';
import { AudienceCards } from '@/components/v3/AudienceCards';
import { ServicesListV3 } from '@/components/v3/ServicesListV3';
import { CreatorsRail } from '@/components/v3/CreatorsRail';
import { WhyV3 } from '@/components/v3/WhyV3';
import { HowV3 } from '@/components/v3/HowV3';
import { WorkGrid } from '@/components/v3/WorkGrid';
import { ClientGrid } from '@/components/v2/Clients';
import { enquireHref } from '@/content/v3/site';
import { ContentWall } from '@/components/v3/ContentWall';
import { TestimonialsV3 } from '@/components/v3/TestimonialsV3';
import { FinalCtaV3 } from '@/components/v3/FinalCtaV3';

/**
 * v3 home, in the brief's order. Section 9 (testimonials) renders only once genuine,
 * permission-approved quotes are added to `testimonialsV3`.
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
      <ClientGrid slotHref={enquireHref} spacious />
      <ContentWall />
      <TestimonialsV3 />
      <FinalCtaV3 />
    </>
  );
}
