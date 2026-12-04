'use client';

import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { flow, mq } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { audiencesV3 as content } from '@/content/v3/home';
import { useNearGSAP } from '@/components/v2/flow';
import { Eyebrow } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Video } from '@/components/ui/Video';
import { Icon } from '@/components/ui/Icon';

/**
 * Two doors, side by side: brands (orange) and creators (cream). They swing in from a tilt as
 * the section arrives; on hover the footage behind each door opens up.
 */
export function AudienceCards() {
  const root = useRef<HTMLElement>(null);

  useNearGSAP(root, (el) => {
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    mm.add(mq.motionOK, () => {
      gsap.fromTo(
        q('[data-door]'),
        { y: 90, rotation: (i) => (i ? 4 : -4), autoAlpha: 0 },
        { y: 0, rotation: 0, autoAlpha: 1, duration: flow.durLong, stagger: 0.14, ease: flow.ease, scrollTrigger: { trigger: el, start: 'top 80%', ...flow.toggle } },
      );
    });
    return () => mm.revert();
  });

  return (
    <section ref={root} aria-label={content.label.replace('// ', '')} className="relative bg-ink pb-[clamp(2rem,5vw,4rem)] pt-[clamp(2rem,5vw,4rem)] text-ink">
      <div className="container-x">
        <Eyebrow className="mb-8">{content.label}</Eyebrow>
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {content.cards.map((card, i) => (
            <article
              key={card.key}
              data-door
              className={cn(
                'group relative isolate flex min-h-[30rem] flex-col overflow-hidden rounded-[2rem] border-2 border-black p-7 sm:min-h-[34rem] sm:p-10 lg:p-12',
                i === 0 ? 'bg-orange shadow-[10px_10px_0_0_var(--ccc-cream)]' : 'bg-cream shadow-[10px_10px_0_0_var(--ccc-orange)]',
              )}
            >
              {/* Footage in a porthole; it zooms on hover. */}
              <div
                aria-hidden
                className="absolute right-6 top-6 -z-10 size-24 overflow-hidden rounded-full border-2 border-black transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-[-8deg] sm:size-32 lg:right-10 lg:top-10"
              >
                <Video media={card.media} sizes="20rem" decorative className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
              </div>
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em]">{card.eyebrow}</p>
              <h2 className="mt-auto max-w-[18ch] pt-28 font-display text-d3">{card.title}</h2>
              <p className="mt-5 max-w-md text-lead text-ink/80">{card.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {card.points.map((p) => (
                  <li key={p} className="flex items-center gap-1.5 rounded-full border-2 border-black bg-white/40 px-3 py-1 text-[0.85rem] font-semibold">
                    <Icon name="check" size={13} />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button cta={card.cta} variant={i === 0 ? 'ink' : 'primary'} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
