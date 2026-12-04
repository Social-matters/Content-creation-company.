'use client';

import { useRef } from 'react';
import { finalV3 as final } from '@/content/v3/home';
import { useRevealChildren } from '@/components/ui/Reveal';
import { Headline } from '@/components/ui/Headline';
import { Button } from '@/components/ui/Button';
import { Marquee } from '@/components/ui/Marquee';

const RING = 'The people behind the content • ';

/** Closing call on orange: the line, both journeys, a spinning seal and a ticker of what we make. */
export function FinalCtaV3() {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  return (
    <section ref={root} className="relative isolate overflow-hidden bg-orange text-ink">
      <div className="container-x relative py-[var(--section-y)]">
        <div aria-hidden className="absolute bottom-[var(--section-y)] right-[var(--gutter)] hidden size-[clamp(8rem,13vw,12rem)] md:block">
          <svg viewBox="0 0 200 200" className="size-full animate-spin [animation-duration:22s] motion-reduce:animate-none">
            <defs>
              <path id="v3-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text className="fill-ink font-mono text-[14px] font-bold uppercase">
              <textPath href="#v3-ring" textLength="488" lengthAdjust="spacing">
                {RING}
              </textPath>
            </text>
          </svg>
          <span className="absolute inset-[30%] grid place-items-center rounded-full border-2 border-black bg-ink font-display text-[clamp(1.2rem,2vw,1.8rem)] text-orange shadow-[4px_4px_0_0_#000]">C³</span>
        </div>

        <Headline lines={final.headline} size="d1" />
        <p data-reveal className="mt-8 max-w-xl text-lead text-black/80">
          {final.body}
        </p>
        <div data-reveal className="mt-10 flex flex-wrap gap-3">
          <Button cta={final.ctas[0]} variant="ink" />
          <Button cta={final.ctas[1]} variant="outline-light" />
        </div>
      </div>
      <Marquee items={final.marquee} speed={42} className="border-y-2 border-black bg-ink py-5 text-cream" itemClassName="font-display text-[clamp(1.4rem,2.6vw,2.4rem)]" />
    </section>
  );
}
