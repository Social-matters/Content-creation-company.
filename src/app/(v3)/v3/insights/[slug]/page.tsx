import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/content/site';
import { articleBySlug, articles, insightsPage } from '@/content/v3/insights';
import { v3 } from '@/content/v3/site';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { ArticleBody, InsightsList } from '@/components/v3/InsightsSections';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<'/v3/insights/[slug]'>): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  return a ? { title: a.title, description: a.dek, openGraph: { type: 'article', publishedTime: a.date } } : {};
}

export default async function ArticlePage({ params }: PageProps<'/v3/insights/[slug]'>) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.dek,
    datePublished: a.date,
    image: `${site.url}${a.cover.poster}`,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${site.url}/brand/ccc-logo.png` } },
    mainEntityOfPage: `${site.url}${v3.insights}/${a.slug}`,
  };
  return (
    <>
      <PageHeroV2 badge={`${a.topic} · ${insightsPage.minutes(a.minutes)}`} headline={[a.title]} lead={a.dek} media={a.cover} size="d2" fit="long" />
      <ArticleBody article={a} />
      <InsightsList exclude={a.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    </>
  );
}
