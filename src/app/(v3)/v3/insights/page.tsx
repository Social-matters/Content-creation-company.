import type { Metadata } from 'next';
import { insightsPage } from '@/content/v3/insights';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { InsightsList } from '@/components/v3/InsightsSections';

export const metadata: Metadata = { title: insightsPage.meta.title, description: insightsPage.meta.description };

export default function InsightsPage() {
  return (
    <>
      <PageHeroV2 {...insightsPage.hero} size="d2" />
      <InsightsList />
    </>
  );
}
