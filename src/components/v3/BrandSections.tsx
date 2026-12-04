'use client';

import { useRef } from 'react';
import { forBrands } from '@/content/v3/brands';
import { creators } from '@/content/v3/creators';
import { creatorCategories } from '@/content/v3/taxonomy';
import { v3 } from '@/content/v3/site';
import { useRevealChildren } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/sections/SectionIntro';
import { Button } from '@/components/ui/Button';
import { TLink } from '@/components/ui/TLink';
import { Icon } from '@/components/ui/Icon';
import { CreatorCard } from './CreatorCard';

const { creators: copy } = forBrands;
const count = (cat: string) => creators.filter((c) => c.category === cat).length;

/**
 * For Brands: the creator categories and a few profiles (brief §3A: "review case studies, creator
 * categories and trust signals"). Each category opens the directory already filtered.
 */
export function CreatorsForBrands() {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  return (
    <section ref={root} className="bg-ink py-[var(--section-y)] text-cream">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro label={copy.label} headline={copy.headline} body={copy.body} tone="dark" className="max-w-3xl" />
          <Button cta={copy.cta} variant="outline-dark" className="shrink-0" />
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-14">
          <div data-reveal className="flex flex-col gap-4">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-orange">{copy.typesLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {copy.types.map((t) => (
                <li key={t} className="rounded-full border-2 border-cream/20 px-4 py-2 text-[0.95rem] font-semibold">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="flex flex-col gap-4">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-orange">{copy.categoriesLabel}</p>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {creatorCategories
                .filter((c) => c.value !== 'other')
                .map((c) => (
                  <li key={c.value}>
                    <TLink
                      href={`${v3.directory}?category=${c.value}`}
                      data-track="creator_directory_view"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-cream/12 bg-ink-2 px-4 py-3.5 transition-colors duration-300 hover:border-orange hover:bg-orange hover:text-ink"
                    >
                      <span className="font-semibold">{c.label}</span>
                      <span className="flex items-center gap-2 font-mono text-[0.68rem] opacity-60 group-hover:opacity-100">
                        {count(c.value) || ''}
                        <Icon name="arrow" size={14} />
                      </span>
                    </TLink>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <ul className="mt-[clamp(3rem,6vw,5rem)] grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {creators.slice(0, 4).map((c, i) => (
            <li key={c.slug} data-reveal data-reveal-delay={i * 0.06} className={i > 1 ? 'max-sm:hidden' : undefined}>
              <CreatorCard creator={c} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
