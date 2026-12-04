'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import type { Creator } from '@/content/v3/creators';
import { directory } from '@/content/v3/creators';
import { creatorCategories, creatorTypes, labelOf, platforms } from '@/content/v3/taxonomy';
import { enquireFor, sampleTags, v3 } from '@/content/v3/site';
import { TLink } from '@/components/ui/TLink';
import { Video } from '@/components/ui/Video';
import { Icon, type IconName } from '@/components/ui/Icon';
import { SampleTag } from './SampleTag';

const PLATFORM_ICON: Record<string, IconName> = { instagram: 'instagram', youtube: 'youtube', linkedin: 'linkedin', other: 'sparkle' };

export function PlatformIcons({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <span className={cn('flex items-center gap-1.5', className)}>
      {items.map((p) => (
        <span key={p} title={labelOf(platforms, p)} className="grid size-7 place-items-center rounded-full border border-current/25">
          <Icon name={PLATFORM_ICON[p] ?? 'sparkle'} size={13} />
          <span className="sr-only">{labelOf(platforms, p)}</span>
        </span>
      ))}
    </span>
  );
}

/**
 * Directory card. The name is a stretched link to the profile; "Request" sits above it.
 * Footage plays while hovered (or focused).
 */
export function CreatorCard({ creator, tone = 'dark', className, sizes = '(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 80vw' }: { creator: Creator; tone?: 'dark' | 'light'; className?: string; sizes?: string }) {
  const [hover, setHover] = useState(false);
  const dark = tone === 'dark';
  return (
    <article
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border-2 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1',
        dark ? 'border-cream/12 bg-ink-2 text-cream hover:shadow-[8px_8px_0_0_var(--ccc-orange)]' : 'border-black bg-white text-ink hover:shadow-[8px_8px_0_0_#000]',
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden" data-cursor={directory.view}>
        <Video media={creator.media} mode="hover" active={hover} sizes={sizes} className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-orange px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.08em] text-ink">{labelOf(creatorTypes, creator.type)}</span>
        <SampleTag className="absolute right-3 top-3 bg-ink/70 text-cream/80">{sampleTags.profile}</SampleTag>
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-cream">
          <div className="min-w-0">
            <h3 className="font-display text-[1.35rem] leading-none">
              <TLink href={`${v3.directory}/${creator.slug}`} className="outline-none after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:after:ring-4 focus-visible:after:ring-orange focus-visible:after:ring-inset">
                {creator.name}
              </TLink>
            </h3>
            {creator.handle && <p className="mt-1 truncate text-[0.8rem] text-cream/80">@{creator.handle}</p>}
            <p className="mt-1.5 truncate font-mono text-[0.68rem] uppercase tracking-[0.08em] text-cream/75">
              {labelOf(creatorCategories, creator.category)} · {creator.city}
            </p>
          </div>
          <PlatformIcons items={creator.platforms} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
        <p className={cn('line-clamp-2 text-[0.92rem]', dark ? 'text-cream/70' : 'text-ink/70')}>{creator.bio}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-3">
          <span className={cn('flex items-center gap-2 whitespace-nowrap font-mono text-[0.68rem] uppercase tracking-[0.08em]', dark ? 'text-cream/80' : 'text-ink')}>
            {directory.view}
            <Icon name="arrow" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
          <TLink
            href={enquireFor({ creator: creator.slug })}
            data-track="request_collaboration_click"
            className={cn(
              'relative z-[2] whitespace-nowrap rounded-full border-2 px-3.5 py-1.5 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.06em] transition-colors',
              dark ? 'border-cream/25 hover:border-orange hover:bg-orange hover:text-ink' : 'border-black hover:bg-black hover:text-cream',
            )}
          >
            {directory.request}
            <span className="sr-only">: {creator.name}</span>
          </TLink>
        </div>
      </div>
    </article>
  );
}
