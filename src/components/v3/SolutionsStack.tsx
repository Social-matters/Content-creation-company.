'use client';

import { useRef, type CSSProperties } from 'react';
import { gsap } from '@/lib/gsap';
import { mq } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { forBrands } from '@/content/v3/brands';
import { enquireFor, v3 } from '@/content/v3/site';
import { serviceByKey } from '@/content/v3/services';
import { useNearGSAP } from '@/components/v2/flow';
import { SectionIntro } from '@/components/sections/SectionIntro';
import { Button } from '@/components/ui/Button';
import { Video } from '@/components/ui/Video';

const TONE = ['bg-cream', 'bg-orange', 'bg-white', 'bg-cream-2', 'bg-orange'];
const { solutions } = forBrands;

/** Brand solutions as a deck: each card sticks, and eases back as the next one slides over it. */
export function SolutionsStack({ id }: { id?: string }) {
  const root = useRef<HTMLElement>(null);

  useNearGSAP(root, (el) => {
    const cards = gsap.utils.toArray<HTMLElement>('[data-card]', el);
    const mm = gsap.matchMedia();
    mm.add(mq.motionOK, () => {
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const st = { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true };
        gsap.to(card.querySelector('[data-card-inner]'), { scale: 0.92, yPercent: -2, ease: 'none', scrollTrigger: st });
        gsap.fromTo(card.querySelector('[data-dim]'), { autoAlpha: 0 }, { autoAlpha: 1, ease: 'none', scrollTrigger: st });
      });
      el.querySelectorAll('[data-card-media]').forEach((m) => {
        gsap.fromTo(m, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={root} id={id} className="relative scroll-mt-8 bg-ink py-[var(--section-y)] text-cream">
      <div className="container-x">
        <SectionIntro label={solutions.label} headline={solutions.headline} body={solutions.body} tone="dark" layout="split" />
        <ol className="mt-[clamp(3.5rem,7vw,6rem)] flex flex-col gap-[10vh]">
          {solutions.items.map((s, i) => (
            <li key={s.key} data-card className="sticky top-[calc(var(--nav-h)+1rem+var(--i)*1rem)]" style={{ '--i': i } as CSSProperties}>
              <article data-card-inner className={cn('relative grid origin-top overflow-hidden rounded-[2rem] border-2 border-black text-ink will-change-transform md:grid-cols-[1.05fr_1fr] lg:min-h-[min(32rem,64vh)]', TONE[i])}>
                <div className="flex flex-col gap-6 p-7 sm:p-10 lg:p-12">
                  <span className="font-mono text-sm">
                    {s.n} / 0{solutions.items.length}
                  </span>
                  <h3 className="font-display text-d3">{s.title}</h3>
                  <p className="text-lead max-w-md text-ink/80">{s.body}</p>
                  <ul className="flex flex-wrap gap-2">
                    {s.facts.map((f) => (
                      <li key={f} className="rounded-full border-2 border-black px-3 py-1 text-[0.85rem] font-semibold">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-4">
                    <Button cta={{ label: solutions.pricing, href: enquireFor({ service: s.key }), context: s.title, track: 'brand_cta_click' }} variant="link-light" />
                    {serviceByKey(s.key) && <Button cta={{ label: solutions.more, href: `${v3.services}/${serviceByKey(s.key)!.slug}`, context: s.title }} variant="link-light" />}
                  </div>
                </div>
                <div className="relative m-3 min-h-[15rem] overflow-hidden rounded-[1.5rem] border-2 border-black md:m-4 md:min-h-0">
                  <div data-card-media className="absolute inset-0">
                    <Video media={s.media} sizes="(min-width: 768px) 45vw, 90vw" decorative className="absolute inset-0" />
                  </div>
                </div>
                <div data-dim aria-hidden className="pointer-events-none invisible absolute inset-0 bg-ink/55" />
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
