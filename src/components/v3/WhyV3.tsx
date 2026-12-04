'use client';

import { useRef } from 'react';
import { whyV3 as why } from '@/content/v3/home';
import { useRevealChildren } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Badge';
import { FlowWords, Sheet } from '@/components/v2/flow';

/** Why CCC: one line that inks in as you read it, then four reasons. */
export function WhyV3() {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  return (
    <section ref={root} className="relative isolate bg-cream py-[var(--section-y)] text-cream">
      <Sheet tone="ink" />
      <div aria-hidden className="pointer-events-none absolute -right-[10%] top-[8%] -z-[5] size-[38rem] bg-[radial-gradient(closest-side,rgb(255_129_42/0.2),transparent)]" />
      <div className="container-x">
        <Eyebrow>{why.label}</Eyebrow>
        <FlowWords as="h2" text={why.statement} className="mt-6 max-w-[16ch] font-display text-[clamp(2.3rem,8.6vw,3.4rem)] leading-[0.92] sm:text-d2 lg:text-d1" />
        <ol className="mt-[clamp(4rem,8vw,7rem)] grid overflow-hidden rounded-[2rem] border border-cream/12 sm:grid-cols-2">
          {why.items.map((item, i) => (
            <li key={item.n} data-reveal data-reveal-delay={(i % 2) * 0.08} className="group relative flex flex-col gap-4 border-cream/12 p-7 transition-colors duration-500 hover:bg-ink-2 max-sm:[&:not(:first-child)]:border-t sm:p-10 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(n+3)]:border-t">
              <span className="font-display text-[clamp(3.5rem,7vw,6rem)] leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:2px_var(--ccc-orange)] group-hover:text-orange">{item.n}</span>
              <h3 className="font-display text-d4">{item.title}</h3>
              <p className="max-w-md text-cream/70">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
