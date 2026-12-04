import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { caseBySlug, caseStudies, caseTemplate } from '@/content/v3/work';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { CaseBody } from '@/components/v3/CaseBody';

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<'/v3/our-work/[slug]'>): Promise<Metadata> {
  const item = caseBySlug((await params).slug);
  return item ? { title: item.title, description: item.objective } : {};
}

export default async function CaseStudyPage({ params }: PageProps<'/v3/our-work/[slug]'>) {
  const item = caseBySlug((await params).slug);
  if (!item) notFound();
  return (
    <>
      <PageHeroV2 badge={item.tags.join(' · ')} headline={[item.title]} lead={`${caseTemplate.fields.objective}: ${item.objective}`} ctas={[caseTemplate.cta.button(item.slug)]} media={item.cover} size="d2" fit="long" />
      <CaseBody item={item} />
    </>
  );
}
