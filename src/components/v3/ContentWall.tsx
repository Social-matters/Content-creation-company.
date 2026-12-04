'use client';

import { useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { contentWall, wall } from '@/content/v3/work';
import { sampleTags } from '@/content/v3/site';
import { track } from '@/lib/track';
import { useRevealChildren } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/sections/SectionIntro';
import { Modal } from '@/components/ui/Modal';
import { Video } from '@/components/ui/Video';
import { Icon } from '@/components/ui/Icon';
import { Sheet } from '@/components/v2/flow';
import { SampleTag } from './SampleTag';

type Item = (typeof contentWall)[number];

function Tile({ item, onOpen }: { item: Item; onOpen: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        setHover(false);
        onOpen();
      }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      data-cursor={wall.open}
      className="group relative block aspect-[9/14] w-full overflow-hidden rounded-[1.3rem] border-2 border-black bg-ink-2 text-left"
    >
      <Video media={item.media} mode="hover" active={hover} sizes="(min-width: 1024px) 24vw, 46vw" className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
      <span className="absolute left-3 top-3 rounded-full bg-cream px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.08em] text-ink">{item.kind}</span>
      <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-cream">
        <span className="text-[0.92rem] font-semibold">{item.caption}</span>
        <span className="grid size-9 place-items-center rounded-full bg-orange text-ink transition-transform duration-500 group-hover:scale-110">
          <Icon name="play" size={13} />
        </span>
      </span>
      <span className="sr-only">: {wall.open}</span>
    </button>
  );
}

/**
 * Content wall: an even grid of reels, UGC, shoots and visits (one frame ratio, as the brief asks). Tiles preview muted on hover; a tap
 * opens the clip in a dialog with controls (still muted: sound is the viewer's choice).
 */
export function ContentWall({ under = 'bg-ink', flush = false }: { under?: string; /** Follows another cream section: no sheet, no top padding. */ flush?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Item | null>(null);
  useRevealChildren(root);

  return (
    <section ref={root} className={cn('relative isolate pb-[var(--section-y)] text-ink', flush ? 'bg-cream' : cn('pt-[var(--section-y)]', under))}>
      {!flush && <Sheet tone="cream" />}
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro label={wall.label} headline={wall.headline} body={wall.body} size="d2" className="max-w-3xl" />
          <SampleTag className="text-orange-text">{sampleTags.footage}</SampleTag>
        </div>
        <ul className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {contentWall.map((item, i) => (
            <li key={item.caption} data-reveal data-reveal-delay={(i % 5) * 0.06} className={i === contentWall.length - 1 ? 'sm:max-lg:hidden' : undefined}>
              <Tile
                item={item}
                onOpen={() => {
                  setOpen(item);
                  track('video_engagement', { label: item.caption });
                }}
              />
            </li>
          ))}
        </ul>
      </div>

      <Modal open={open !== null} onClose={() => setOpen(null)} labelledBy="wall-player-title" closeLabel={wall.close} className="max-w-[min(92vw,30rem)]! overflow-hidden">
        {open && (
          <figure className="bg-ink">
            <video key={open.media.src} src={open.media.src} poster={open.media.poster} controls autoPlay muted loop playsInline className="block max-h-[78svh] w-full bg-black object-contain" />
            <figcaption id="wall-player-title" className="flex items-center justify-between gap-3 px-5 py-4 text-cream">
              <span className="font-display text-[1.1rem]">{wall.playerLabel(open.caption)}</span>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-orange">{open.kind}</span>
            </figcaption>
          </figure>
        )}
      </Modal>
    </section>
  );
}
