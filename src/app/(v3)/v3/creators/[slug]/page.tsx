import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { creatorBySlug, creators, profile } from '@/content/v3/creators';
import { creatorTypes, labelOf } from '@/content/v3/taxonomy';
import { enquireFor } from '@/content/v3/site';
import { PageHeroV2 } from '@/components/v2/PageHeroV2';
import { ProfileBody, ProfileFacts } from '@/components/v3/ProfileBody';

export function generateStaticParams() {
  return creators.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<'/v3/creators/[slug]'>): Promise<Metadata> {
  const creator = creatorBySlug((await params).slug);
  return creator ? { title: `${creator.name}, ${labelOf(creatorTypes, creator.type)}`, description: creator.bio } : {};
}

/** Public creator profile: who they are, what they make, and a way to ask for them. */
export default async function CreatorProfilePage({ params }: PageProps<'/v3/creators/[slug]'>) {
  const creator = creatorBySlug((await params).slug);
  if (!creator) notFound();
  return (
    <>
      <PageHeroV2
        badge={labelOf(creatorTypes, creator.type)}
        headline={[{ accent: creator.name, style: 'block' }]}
        lead={creator.bio}
        ctas={[{ ...profile.request(creator.name), href: enquireFor({ creator: creator.slug }) }]}
        media={creator.media}
        size="d2"
      >
        <ProfileFacts creator={creator} />
      </PageHeroV2>
      <ProfileBody creator={creator} />
    </>
  );
}
