'use client';

import { useRef } from 'react';
import { cn } from '@/lib/cn';
import { servicePage, services, type Service } from '@/content/v3/services';
import { creatorCategories, labelOf } from '@/content/v3/taxonomy';
import { enquireFor, v3 } from '@/content/v3/site';
import { useRevealChildren } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { TLink } from '@/components/ui/TLink';
import { Icon } from '@/components/ui/Icon';

function Column({ title, items, accent }: { title: string; items: readonly string[]; accent?: boolean }) {
  return (
    <div data-reveal className="flex flex-col gap-5 border-t border-cream/15 pt-6">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-orange">{title}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((f, i) => (
          <li key={f} className={cn('rounded-full border-2 px-4 py-2 text-[0.95rem] font-semibold', accent && i === 0 ? 'border-orange bg-orange text-ink' : 'border-cream/20')}>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Formats, what it's good for, and who makes it: three columns of chips on ink. */
export function ServiceFacts({ service }: { service: Service }) {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  const who = [...service.creatorTypes, ...(service.categories ?? []).map((c) => `${labelOf(creatorCategories, c)} creators`)];
  return (
    <section ref={root} className="bg-ink py-[var(--section-y)] text-cream">
      <div className="container-x grid gap-10 md:grid-cols-3 md:gap-8">
        <Column title={servicePage.formats} items={service.formats} accent />
        <Column title={servicePage.goodFor} items={service.goodFor} />
        <div className="flex flex-col gap-6">
          <Column title={servicePage.who} items={who} />
          <div data-reveal>
            <Button cta={{ label: servicePage.browse, href: v3.directory, track: 'creator_directory_view' }} variant="link-dark" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Closing call on orange, plus links to the other five services. */
export function ServiceCta({ service }: { service: Service }) {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  return (
    <section ref={root} className="bg-orange py-[var(--section-y)] text-ink">
      <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end lg:gap-20">
        <div>
          <h2 data-reveal className="font-display text-d2">
            {servicePage.ctaTitle}
          </h2>
          <p data-reveal className="mt-5 max-w-xl text-lead text-black/80">
            {servicePage.ctaBody}
          </p>
          <div data-reveal className="mt-8">
            <Button cta={{ ...servicePage.start(service.short), href: enquireFor({ service: service.key }) }} variant="ink" />
          </div>
        </div>
        <nav aria-label={servicePage.other} data-reveal>
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em]">{servicePage.other}</p>
          <ul className="mt-4 border-b-2 border-black">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <li key={s.slug} className="border-t-2 border-black">
                  <TLink href={`${v3.services}/${s.slug}`} className="group flex items-center justify-between gap-4 py-3.5 font-display text-[1.1rem] uppercase">
                    {s.short}
                    <Icon name="arrow" size={18} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </TLink>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
