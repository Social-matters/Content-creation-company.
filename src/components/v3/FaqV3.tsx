'use client';

import { useRef } from 'react';
import { cn } from '@/lib/cn';
import type { Headline } from '@/content/types';
import { useRevealChildren } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/sections/SectionIntro';
import { Icon } from '@/components/ui/Icon';

type Props = { id?: string; label: string; headline: Headline; items: readonly { q: string; a: string }[]; tone?: 'dark' | 'light' };

/** FAQ on native <details>: keyboard and screen-reader friendly, works without JavaScript. */
export function FaqV3({ id, label, headline, items, tone = 'light' }: Props) {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  const dark = tone === 'dark';
  return (
    <section ref={root} id={id} className={cn('scroll-mt-8 py-[var(--section-y)]', dark ? 'bg-ink text-cream' : 'bg-cream text-ink')}>
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <SectionIntro label={label} headline={headline} tone={dark ? 'dark' : 'light'} size="d3" className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:h-fit" />
        <div className={cn('border-b-2', dark ? 'border-cream/15' : 'border-black')}>
          {items.map((item) => (
            <details key={item.q} data-reveal className={cn('group border-t-2', dark ? 'border-cream/15' : 'border-black')}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(1.1rem,1.6vw,1.35rem)] font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className={cn('grid size-10 shrink-0 place-items-center rounded-full border-2 transition-[transform,background-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-open:rotate-45', dark ? 'border-cream/25 group-open:bg-orange group-open:text-ink' : 'border-black group-open:bg-orange')}>
                  <Icon name="plus" size={16} />
                </span>
              </summary>
              <p className={cn('max-w-2xl pb-7 text-lead group-open:animate-[faq-in_.6s_cubic-bezier(.16,1,.3,1)]', dark ? 'text-cream/70' : 'text-ink/75')}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
