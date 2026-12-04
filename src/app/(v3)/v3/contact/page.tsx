import type { Metadata } from 'next';
import { contactV3 } from '@/content/v3/company';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { ContactRoutes } from '@/components/v3/CompanySections';

export const metadata: Metadata = { title: contactV3.meta.title, description: contactV3.meta.description };

/** Contact: separate routes for brands and creators, and a message form for everything else. */
export default function ContactV3Page() {
  return (
    <>
      <PageHeroV2 {...contactV3.hero} size="d2">
        <div data-in className="flex flex-col gap-3">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-cream/55">{contactV3.email.label}</p>
          <a href={`mailto:${contactV3.email.value}`} style={{ textTransform: 'none' }} className="w-fit break-all font-display text-[clamp(1rem,2.6vw,2.4rem)] leading-none text-orange underline decoration-4 underline-offset-8 transition-colors hover:text-cream sm:break-normal">
            {contactV3.email.value}
          </a>
        </div>
      </PageHeroV2>
      <ContactRoutes />
    </>
  );
}
