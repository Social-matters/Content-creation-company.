import type { Metadata } from 'next';
import { MarketingShell } from '@/components/layout/MarketingShell';
import { TrackClicks } from '@/components/v3/TrackClicks';
import { footerV3, metaV3, navV3 } from '@/content/v3/site';

/**
 * v3: the redesign from the December 2026 brief, built next to the live site. Same shell,
 * motion and look; its own nav (two journeys, two buttons) and footer. Kept out of search
 * until it replaces the live site.
 */
export const metadata: Metadata = {
  title: { default: metaV3.title, template: '%s · Content Creation Company' },
  description: metaV3.description,
  robots: { index: false, follow: false },
};

export default function V3Layout({ children }: LayoutProps<'/v3'>) {
  return (
    <MarketingShell nav={navV3} footer={footerV3}>
      {children}
      <TrackClicks />
    </MarketingShell>
  );
}
