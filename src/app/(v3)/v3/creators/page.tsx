import type { Metadata } from 'next';
import { directory } from '@/content/v3/creators';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { Directory } from '@/components/v3/Directory';

export const metadata: Metadata = { title: directory.meta.title, description: directory.meta.description };

/** Creator directory: admin-managed in phase one; only approved, consenting creators belong here. */
export default function CreatorsDirectoryPage() {
  return (
    <>
      <PageHeroV2 {...directory.hero} size="d2" />
      <Directory />
    </>
  );
}
