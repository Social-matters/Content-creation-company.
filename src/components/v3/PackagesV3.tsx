'use client';

import { useRef } from 'react';
import { forBrands } from '@/content/v3/brands';
import { enquireFor } from '@/content/v3/site';
import { useRevealChildren } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/sections/SectionIntro';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/v2/flow';

const { packages } = forBrands;
const TILT = ['-rotate-[1.2deg]', 'rotate-[0.8deg]', '-rotate-[0.6deg]', 'rotate-[1.4deg]'];

/** Indicative campaign shapes. No prices: each card asks for a quote, pre-labelled with the package. */
export function PackagesV3() {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  return (
    <section ref={root} className="relative isolate bg-ink py-[var(--section-y)] text-ink">
      <Sheet tone="cream" />
      <div className="container-x">
        <SectionIntro label={packages.label} headline={packages.headline} body={packages.body} layout="split" />
        <ul className="mt-[clamp(3.5rem,7vw,6rem)] grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {packages.items.map((p, i) => (
            <li key={p.key} data-reveal data-reveal-delay={i * 0.07}>
              <article className={`group flex h-full flex-col rounded-[1.8rem] border-2 border-black bg-white p-7 shadow-[8px_8px_0_0_#000] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-2 hover:rotate-0 hover:shadow-[12px_12px_0_0_var(--ccc-orange)] ${TILT[i]}`}>
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-orange-text">0{i + 1}</span>
                <h3 className="mt-10 font-display text-[clamp(1.7rem,2.4vw,2.2rem)] leading-[0.95]">{p.name}</h3>
                <p className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink/60">{p.for}</p>
                <p className="mt-6 text-ink/80">{p.scope}</p>
                <div className="mt-auto flex flex-col items-start gap-4 pt-8">
                  <span className="rounded-full bg-ink px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-orange">{packages.quote}</span>
                  <Button cta={{ label: packages.cta, href: enquireFor({ package: p.key }), context: p.name, track: 'brand_cta_click' }} variant="link-light" />
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-12 max-w-3xl text-ink/65">
          {packages.note}
        </p>
      </div>
    </section>
  );
}
