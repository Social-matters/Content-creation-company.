'use client';

import { useRef } from 'react';
import { testimonialsV3 as t } from '@/content/v3/home';
import { useRevealChildren } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/sections/SectionIntro';

/** Approved testimonials only. Renders nothing until `testimonialsV3.items` has real entries. */
export function TestimonialsV3() {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  if (!t.items.length) return null;
  return (
    <section ref={root} className="bg-ink py-[var(--section-y)] text-cream">
      <div className="container-x">
        <SectionIntro label={t.label} headline={t.headline} tone="dark" />
        <ul className="mt-[clamp(3rem,6vw,5rem)] grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.items.map((q) => (
            <li key={q.name} data-reveal>
              <figure className="flex h-full flex-col gap-8 rounded-[1.8rem] border border-cream/12 bg-ink-2 p-7 sm:p-8">
                <blockquote className="text-lead">“{q.quote}”</blockquote>
                <figcaption className="mt-auto border-t border-cream/12 pt-5">
                  <p className="font-semibold">{q.name}</p>
                  <p className="text-sm text-cream/60">
                    {q.role}, {q.company}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
