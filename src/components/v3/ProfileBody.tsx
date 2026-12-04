'use client';

import { useEffect, useRef } from 'react';
import { track } from '@/lib/track';
import type { Creator } from '@/content/v3/creators';
import { creators, profile } from '@/content/v3/creators';
import { creatorCategories, creatorSizes, creatorTypes, labelOf, languages, platforms } from '@/content/v3/taxonomy';
import { sampleTags, v3 } from '@/content/v3/site';
import { useRevealChildren } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Badge';
import { TLink } from '@/components/ui/TLink';
import { Video } from '@/components/ui/Video';
import { Icon } from '@/components/ui/Icon';
import { CreatorCard } from './CreatorCard';
import { SampleTag } from './SampleTag';

/** Profile facts under the hero headline. */
export function ProfileFacts({ creator }: { creator: Creator }) {
  const rows: [string, string][] = [
    [profile.type, labelOf(creatorTypes, creator.type)],
    [profile.category, labelOf(creatorCategories, creator.category)],
    [profile.location, creator.city],
    [profile.languages, creator.languages.map((l) => labelOf(languages, l)).join(', ')],
    [profile.platforms, creator.platforms.map((p) => labelOf(platforms, p)).join(', ')],
    [profile.size, labelOf(creatorSizes, creator.size)],
  ];
  return (
    <div data-in className="flex flex-col gap-4">
      <p className="-mt-4 max-w-md text-sm text-cream/55">{profile.requestNote}</p>
      <SampleTag className="text-orange">{sampleTags.profile}</SampleTag>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-cream/12 pt-6 sm:grid-cols-3">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-cream/50">{k}</dt>
            <dd className="mt-1 font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-cream/50">{profile.sizeNote}</p>
    </div>
  );
}

/** Selected work, what they're open to, the correction link and more creators. */
export function ProfileBody({ creator }: { creator: Creator }) {
  const root = useRef<HTMLDivElement>(null);
  useRevealChildren(root);
  useEffect(() => track('creator_profile_view', { label: creator.slug }), [creator.slug]);
  const more = creators.filter((c) => c.slug !== creator.slug && (c.category === creator.category || c.type === creator.type)).concat(creators.filter((c) => c.slug !== creator.slug)).filter((c, i, all) => all.indexOf(c) === i).slice(0, 4);
  return (
    <div ref={root}>
      <section className="bg-cream py-[var(--section-y)] text-ink">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Eyebrow tone="light">{`// ${profile.samples}`}</Eyebrow>
            <h2 data-reveal className="font-display text-d3">{creator.name}</h2>
            <div data-reveal>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink/60">{profile.collabs}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {creator.collabs.map((c) => (
                  <li key={c} className="rounded-full border-2 border-black bg-white px-3 py-1 text-[0.88rem] font-semibold">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal className="grid gap-5 border-t-2 border-black pt-6 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink/60">{profile.links}</p>
                {creator.links?.length ? (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {creator.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-3 py-1 text-[0.88rem] font-semibold hover:bg-orange">
                          {labelOf(platforms, l.platform)}
                          <Icon name="arrowUpRight" size={13} />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-ink/60">{profile.linksPending}</p>
                )}
              </div>
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink/60">{profile.availability}</p>
                <p className="mt-2 text-sm text-ink/70">{creator.availability ?? profile.availabilityPending}</p>
              </div>
            </div>
            <TLink href={profile.correction.href} className="mt-4 w-fit text-sm text-ink/60 underline decoration-orange decoration-2 underline-offset-4 hover:text-ink">
              {profile.correction.label}
            </TLink>
          </div>
          <ul className="grid grid-cols-2 gap-4">
            {creator.samples.map((m, i) => (
              <li key={m.poster} data-reveal data-reveal-delay={i * 0.08}>
                <div className="relative aspect-[9/14] overflow-hidden rounded-[1.4rem] border-2 border-black bg-ink-2">
                  <Video media={m} sizes="(min-width: 1024px) 28vw, 45vw" className="absolute inset-0" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-[var(--section-y)] text-cream">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-d3">{profile.more}</h2>
            <TLink href={v3.directory} className="group flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-orange">
              {profile.back}
              <Icon name="arrow" size={15} className="transition-transform group-hover:translate-x-1" />
            </TLink>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((c) => (
              <li key={c.slug} data-reveal>
                <CreatorCard creator={c} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
