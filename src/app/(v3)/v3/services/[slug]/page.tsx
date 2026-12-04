import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/content/site';
import { serviceBySlug, servicePage, services } from '@/content/v3/services';
import { enquireFor, v3 } from '@/content/v3/site';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { NumberedGrid } from '@/components/sections/Grids';
import { ServiceCta, ServiceFacts } from '@/components/v3/ServiceSections';
import { WorkGrid } from '@/components/v3/WorkGrid';
import { FaqV3 } from '@/components/v3/FaqV3';
import { caseStudies } from '@/content/v3/work';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<'/v3/services/[slug]'>): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  return s ? { title: `${s.title} in India`, description: s.lead } : {};
}

/** Service landing page: what's included, formats, who makes it, related work, questions, enquiry. */
export default async function ServicePage({ params }: PageProps<'/v3/services/[slug]'>) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const hasWork = caseStudies.some((c) => c.tags.some((t) => s.work.includes(t)));
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.lead,
    serviceType: s.title,
    areaServed: { '@type': 'Country', name: 'India' },
    provider: { '@type': 'Organization', name: site.name, url: site.url },
    url: `${site.url}${v3.services}/${s.slug}`,
  };
  return (
    <>
      <PageHeroV2
        badge={servicePage.badge}
        headline={s.headline}
        lead={s.lead}
        ctas={[
          { ...servicePage.start(s.short), href: enquireFor({ service: s.key }) },
          { label: servicePage.browse, href: v3.directory, track: 'creator_directory_view' },
        ]}
        media={s.media}
        size="d2"
      />
      <NumberedGrid label={servicePage.included} headline={servicePage.includedTitle} items={s.includes.map((x, i) => ({ n: `0${i + 1}`, ...x }))} />
      <ServiceFacts service={s} />
      {hasWork && <WorkGrid only={s.work} limit={2} tone="light" />}
      <FaqV3 label={servicePage.faq} headline={servicePage.faqTitle} items={s.faq} tone={hasWork ? 'dark' : 'light'} />
      <ServiceCta service={s} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\u003c') }} />
    </>
  );
}
