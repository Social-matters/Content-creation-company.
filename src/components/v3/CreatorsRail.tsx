'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { mq } from '@/lib/motion';
import { creators } from '@/content/v3/creators';
import { creatorsPreviewV3 as content } from '@/content/v3/home';
import { SectionIntro } from '@/components/sections/SectionIntro';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/v2/flow';
import { CreatorCard } from './CreatorCard';

const PREVIEW = creators.slice(0, 8);

/**
 * Creator preview. Desktop: the section pins and the row of profiles travels sideways with the
 * scroll (one scrubbed tween). Touch and reduced motion: a native swipe row with snap points.
 */
export function CreatorsRail() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = pin.current;
      const tr = track.current;
      if (!el || !tr) return;
      const mm = gsap.matchMedia();
      mm.add(`${mq.motionOK} and ${mq.desktop}`, () => {
        const distance = () => Math.max(0, tr.scrollWidth - tr.clientWidth);
        gsap.to(tr.firstElementChild, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: { trigger: el, pin: true, start: () => (el.offsetHeight > window.innerHeight ? 'bottom bottom' : 'top top'), end: () => `+=${distance()}`, scrub: 1, invalidateOnRefresh: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate bg-ink text-ink">
      <Sheet tone="cream" />
      <div ref={pin} className="relative flex flex-col justify-center overflow-hidden py-[var(--section-y)] lg:min-h-svh lg:pb-[clamp(4rem,8vh,6rem)] lg:pt-[calc(var(--nav-h)+clamp(2.5rem,6vh,4rem))]">
        <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro label={content.label} headline={content.headline} body={content.body} size="d3" className="max-w-3xl" />
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button cta={content.ctas[0]} />
            <Button cta={content.ctas[1]} variant="outline-light" />
          </div>
        </div>

        <div ref={track} className="mt-12 overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:mt-14 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
          <ul className="flex w-max snap-x snap-mandatory gap-4 px-[var(--gutter)] sm:gap-5 lg:snap-none">
            {PREVIEW.map((c) => (
              <li key={c.slug} className="w-[min(72vw,17rem)] shrink-0 snap-start lg:w-[clamp(14rem,17vw,18rem)]">
                <CreatorCard creator={c} tone="light" sizes="(min-width: 1024px) 17vw, 72vw" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
