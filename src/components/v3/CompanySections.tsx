'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { aboutV3, contactV3 } from '@/content/v3/company';
import { RevealText, useRevealChildren } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/sections/SectionIntro';
import { Eyebrow } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/brand/Logo';

const ContactForm = dynamic(() => import('@/components/forms/LeadForms').then((m) => m.ContactForm), { ssr: false });

export function AboutStoryV3() {
  const { story } = aboutV3;
  return (
    <section className="bg-cream py-[var(--section-y)] text-ink">
      <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <SectionIntro label={story.label} headline={story.headline} size="d3" />
        <div className="flex flex-col gap-5">
          {story.paragraphs.map((p, i) => (
            <RevealText key={p} delay={i * 0.08} className={i === story.paragraphs.length - 1 ? 'text-lead font-semibold' : 'text-lead text-ink/75'}>
              {p}
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutBackerV3() {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  const { backer, ctas } = aboutV3;
  return (
    <section ref={root} className="bg-orange py-[var(--section-y)] text-black">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <Eyebrow tone="orange">{backer.label}</Eyebrow>
          <h2 data-reveal className="mt-5 font-display text-d2">
            {backer.title}
          </h2>
          <p data-reveal className="text-lead mt-6 max-w-2xl text-black/80">
            {backer.body}
          </p>
          <p data-reveal className="mt-12 font-mono text-[0.75rem] uppercase tracking-[0.12em]">
            {ctas.title}
          </p>
          <div data-reveal className="mt-4 flex flex-wrap gap-3">
            <Button cta={ctas.items[0]} variant="ink" />
            <Button cta={ctas.items[1]} variant="outline-light" />
          </div>
        </div>
        <div data-reveal className="rotate-[-4deg] rounded-[2rem] border-2 border-black bg-ink p-8 shadow-[10px_10px_0_0_#000]">
          <Logo className="h-28 w-auto" />
        </div>
      </div>
    </section>
  );
}

/** Contact: the two journeys as big doors, then a general message form for everything else. */
export function ContactRoutes() {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  const { routes, general } = contactV3;
  return (
    <section ref={root} className="bg-cream py-[var(--section-y)] text-ink">
      <div className="container-x">
        <ul className="grid gap-6 lg:grid-cols-2">
          {routes.map((r, i) => (
            <li key={r.key} data-reveal data-reveal-delay={i * 0.08}>
              <article className={`flex h-full flex-col gap-5 rounded-[2rem] border-2 border-black p-8 shadow-[8px_8px_0_0_#000] sm:p-10 ${i === 0 ? 'bg-orange' : 'bg-white'}`}>
                <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em]">{r.eyebrow}</p>
                <h2 className="font-display text-d3">{r.title}</h2>
                <p className="max-w-md text-lead text-ink/80">{r.body}</p>
                <div className="mt-auto pt-4">
                  <Button cta={r.cta} variant={i === 0 ? 'ink' : 'primary'} />
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-[clamp(4rem,8vw,7rem)] grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="flex flex-col gap-5">
            <Eyebrow tone="light">{general.label}</Eyebrow>
            <h2 data-reveal className="font-display text-d4">
              {general.title}
            </h2>
            <p data-reveal className="max-w-md text-lead text-ink/75">
              {general.body}
            </p>
          </div>
          <div className="min-h-[34rem] rounded-[2rem] border-2 border-black bg-white shadow-[10px_10px_0_0_var(--ccc-orange)]">
            <ContactForm titleId="v3-contact-message" />
          </div>
        </div>
      </div>
    </section>
  );
}
