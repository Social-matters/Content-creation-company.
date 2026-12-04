'use client';

import { useEffect, useRef } from 'react';
import { track } from '@/lib/track';
import { caseStudies, caseTemplate as t, type CaseStudy } from '@/content/v3/work';
import { v3 } from '@/content/v3/site';
import { RevealText, useRevealChildren } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { TLink } from '@/components/ui/TLink';
import { Video } from '@/components/ui/Video';
import { Icon } from '@/components/ui/Icon';

/** Case study template: facts, the story in three beats, the content, results, and the next one. */
export function CaseBody({ item }: { item: CaseStudy }) {
  const root = useRef<HTMLDivElement>(null);
  useRevealChildren(root);
  useEffect(() => track('case_study_view', { label: item.slug }), [item.slug]);
  const next = caseStudies[(caseStudies.findIndex((c) => c.slug === item.slug) + 1) % caseStudies.length];
  const facts: [string, string][] = [
    [t.fields.brand, item.brand],
    [t.fields.industry, item.industry],
    [t.fields.platforms, item.platforms.join(', ')],
    [t.fields.deliverables, item.deliverables.join(', ')],
  ];
  const beats: [string, string][] = [
    [t.fields.challenge, item.challenge],
    [t.fields.strategy, item.strategy],
    [t.fields.execution, item.execution],
  ];

  return (
    <div ref={root}>
      <section className="bg-cream py-[var(--section-y)] text-ink">
        <div className="container-x">
          <dl className="grid gap-px overflow-hidden rounded-[1.6rem] border-2 border-black bg-black sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k} data-reveal className="bg-white p-6">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-orange-text">{k}</dt>
                <dd className="mt-2 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-[clamp(4rem,8vw,7rem)] flex flex-col">
            {beats.map(([k, v], i) => (
              <div key={k} className="grid gap-4 border-t-2 border-black py-10 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)] lg:gap-16">
                <p className="flex items-baseline gap-4 font-display text-d4">
                  <span className="font-mono text-sm text-orange-text">0{i + 1}</span>
                  {k}
                </p>
                <RevealText className="text-[clamp(1.2rem,2vw,1.6rem)] leading-snug">{v}</RevealText>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-[var(--section-y)] text-cream">
        <div className="container-x">
          <Eyebrow>{`// ${t.fields.content}`}</Eyebrow>
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {item.content.map((m, i) => (
              <li key={m.poster} data-reveal data-reveal-delay={i * 0.08}>
                <div className="relative aspect-[9/14] overflow-hidden rounded-[1.4rem] bg-ink-2">
                  <Video media={m} sizes="(min-width: 1024px) 30vw, 45vw" className="absolute inset-0" />
                </div>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-[clamp(4rem,8vw,6rem)] rounded-[1.6rem] border-2 border-dashed border-cream/30 p-8">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-orange">{t.fields.results}</p>
            <p className="mt-3 max-w-2xl text-lead text-cream/80">{item.results ?? t.noResults}</p>
          </div>
        </div>
      </section>

      <section className="bg-orange py-[clamp(4rem,9vw,8rem)] text-ink">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h2 data-reveal className="font-display text-d2">{t.cta.title}</h2>
            <p data-reveal className="mt-5 max-w-xl text-lead text-black/80">
              {t.cta.body}
            </p>
            <div data-reveal className="mt-8">
              <Button cta={t.cta.button(item.slug)} variant="ink" />
            </div>
          </div>
          <TLink href={`${v3.work}/${next.slug}`} data-track="case_study_view" className="group flex max-w-sm flex-col gap-2 border-t-2 border-black pt-5">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.1em]">{t.next}</span>
            <span className="flex items-start justify-between gap-4 font-display text-[1.4rem] leading-tight">
              {next.title}
              <Icon name="arrow" size={22} className="mt-1 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
            </span>
          </TLink>
        </div>
      </section>
    </div>
  );
}
