'use client';

import Image from 'next/image';
import { useRef, type CSSProperties } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { flow, mq } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { heroV3 as hero } from '@/content/v3/home';
import { useUI } from '@/components/providers/UIProvider';
import { Headline } from '@/components/ui/Headline';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { HeroClientStrip } from '@/components/v2/Clients';

const COLS = [
  { dur: '70s', dir: 'up' },
  { dur: '58s', dir: 'down' },
  { dur: '76s', dir: 'up' },
] as const;

/**
 * v3 hero: "The people behind the content." with both audience buttons above the fold.
 * The right side is a living wall of creators: three columns drifting past each other (CSS,
 * no per-frame JS), tilted a little, that rises in after the entrance and parallaxes on scroll.
 */
export function HeroV3() {
  const root = useRef<HTMLElement>(null);
  const { entranceDone } = useUI();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const items = q('[data-in]');
      const cols = q('[data-col-in]');
      if (!entranceDone) {
        gsap.set([...items, ...cols], { autoAlpha: 0 });
        return;
      }
      const mm = gsap.matchMedia();
      mm.add({ motion: mq.motionOK, reduced: mq.reduced }, (ctx) => {
        if (ctx.conditions?.reduced) {
          gsap.to([...items, ...cols], { autoAlpha: 1, duration: 0.6 });
          return;
        }
        gsap.timeline({ defaults: { ease: flow.ease } })
          .fromTo(cols, { autoAlpha: 0, yPercent: 18 }, { autoAlpha: 1, yPercent: 0, duration: 1.8, stagger: 0.14 }, 0.1)
          .fromTo(items, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: flow.dur, stagger: 0.1 }, 0.55);
        const leave = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to(q('[data-copy]'), { y: -80, autoAlpha: 0.15, ease: 'none', scrollTrigger: leave });
        gsap.to(q('[data-wall]'), { yPercent: -8, scale: 1.06, ease: 'none', scrollTrigger: leave });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [entranceDone], revertOnUpdate: true },
  );

  return (
    <section ref={root} className="relative isolate flex flex-col overflow-hidden bg-ink text-cream lg:block lg:min-h-[max(100svh,44rem)]">
      <div aria-hidden className="pointer-events-none absolute -left-[18%] top-[14%] -z-10 size-[46rem] bg-[radial-gradient(closest-side,rgb(255_129_42/0.28),transparent)]" />

      {/* Creator wall */}
      <div aria-hidden className="relative order-last h-[22rem] overflow-hidden sm:h-[30rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[48%]">
        <div data-wall className="absolute -inset-x-[8%] -inset-y-[12%] flex -rotate-[5deg] gap-3 sm:gap-4 lg:-inset-x-[4%]">
          {COLS.map((col, c) => (
            <div key={c} data-col-in className={cn('relative flex-1 overflow-hidden', c === 1 && 'translate-y-[-6%]')}>
              <div className="v3-col flex flex-col gap-3 sm:gap-4" data-dir={col.dir} style={{ '--col-dur': col.dur } as CSSProperties}>
                {[0, 1].map((copy) =>
                  hero.collage[c].map((m, i) => (
                    <div key={`${copy}-${i}`} className={cn('relative aspect-[9/14] shrink-0 overflow-hidden rounded-[1.4rem] bg-ink-2', i === 1 && c === 1 && 'border-2 border-orange')}>
                      <Image src={m.poster} alt="" fill sizes="(min-width: 1024px) 16vw, 33vw" className="object-cover" priority={copy === 0 && i < 2} />
                    </div>
                  )),
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--ccc-ink)_0%,transparent_22%,transparent_70%,var(--ccc-ink)_100%)] lg:bg-[linear-gradient(to_right,var(--ccc-ink)_0%,transparent_28%),linear-gradient(to_bottom,var(--ccc-ink)_0%,transparent_18%,transparent_80%,var(--ccc-ink)_100%)]" />
      </div>

      {/* Copy */}
      <div data-copy className="container-x relative z-10 pb-4 pt-[calc(var(--nav-h)+2.25rem)] lg:flex lg:min-h-[max(100svh,44rem)] lg:items-center lg:py-[calc(var(--nav-h)+2rem)]">
        <div className="flex max-w-[44rem] flex-col lg:max-w-[52%]">
          <div data-in>
            <Badge tone="glass">{hero.badge}</Badge>
          </div>
          <Headline as="h1" lines={hero.headline} size="d1" tone="dark" play={entranceDone} delay={0.3} className="mt-7 lg:mt-9 lg:text-[min(6.2vw,11vh)]" />
          <p data-in className="mt-7 max-w-[34rem] text-[1.02rem] leading-relaxed text-cream/75 sm:text-lead lg:mt-9">
            {hero.body}
          </p>
          <div data-in className="mt-8 flex flex-wrap gap-3 lg:mt-10">
            <Button cta={hero.ctas[0]} />
            <Button cta={hero.ctas[1]} variant="outline-dark" />
          </div>
          <div data-in className="mt-10 max-w-[34rem] lg:mt-14">
            <HeroClientStrip />
          </div>
        </div>
      </div>
    </section>
  );
}
