'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { mq } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { servicesV3 as services } from '@/content/v3/home';
import { useRevealChildren } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/sections/SectionIntro';
import { TLink } from '@/components/ui/TLink';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';

/**
 * "What we do" as an editorial index: six big rows. On a fine pointer a framed preview follows
 * the cursor and cross-fades to the hovered service; on touch each row carries its own thumbnail.
 */
export function ServicesListV3({ intro = true }: { intro?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  useRevealChildren(root);

  useGSAP(
    () => {
      const el = root.current;
      const frame = preview.current;
      if (!el || !frame) return;
      const mm = gsap.matchMedia();
      mm.add(`${mq.motionOK} and ${mq.finePointer} and ${mq.desktop}`, () => {
        const x = gsap.quickTo(frame, 'x', { duration: 0.7, ease: 'power3.out' });
        const y = gsap.quickTo(frame, 'y', { duration: 0.7, ease: 'power3.out' });
        const r = gsap.quickTo(frame, 'rotation', { duration: 0.9, ease: 'power3.out' });
        let last = 0;
        const list = el.querySelector<HTMLElement>('[data-list]')!;
        const move = (e: PointerEvent) => {
          const box = list.getBoundingClientRect();
          x(e.clientX - box.left - frame.offsetWidth / 2);
          y(e.clientY - box.top - frame.offsetHeight / 2);
          r(gsap.utils.clamp(-8, 8, (e.clientX - last) * 0.6));
          last = e.clientX;
        };
        list.addEventListener('pointermove', move);
        return () => list.removeEventListener('pointermove', move);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="what-we-do" className="relative bg-ink py-[var(--section-y)] text-cream">
      <div className="container-x">
        {intro && <SectionIntro label={services.label} headline={services.headline} body={services.body} tone="dark" layout="split" />}

        <div data-list className={cn('relative', intro && 'mt-[clamp(3.5rem,7vw,6rem)]')} onPointerLeave={() => setActive(null)}>
          {/* Cursor preview (desktop, fine pointer) */}
          <div
            ref={preview}
            aria-hidden
            className={cn(
              'pointer-events-none absolute left-0 top-0 z-20 hidden aspect-[4/5] w-[min(19vw,17rem)] overflow-hidden rounded-[1.4rem] border-2 border-orange bg-ink-2 shadow-[8px_8px_0_0_#000] transition-[opacity,scale] duration-500 ease-[cubic-bezier(.16,1,.3,1)] [@media(hover:hover)_and_(pointer:fine)]:lg:block',
              active === null ? 'scale-75 opacity-0' : 'scale-100 opacity-100',
            )}
          >
            {services.items.map((s, i) => (
              <Image key={s.key} src={s.media.poster} alt="" fill sizes="17rem" className={cn('object-cover transition-opacity duration-500', active === i ? 'opacity-100' : 'opacity-0')} />
            ))}
          </div>

          <ol className="border-b border-cream/15">
            {services.items.map((s, i) => (
              <li key={s.key} data-reveal className="border-t border-cream/15">
                <TLink
                  href={services.href(s.key)}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-5 gap-y-3 py-7 outline-none sm:gap-x-8 lg:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] lg:py-9"
                >
                  <span className="font-mono text-sm text-orange">0{i + 1}</span>
                  <span className="font-display text-[clamp(1.45rem,3.2vw,2.9rem)] leading-[0.95] transition-[color,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3 group-hover:text-orange group-focus-visible:text-orange">
                    {s.title}
                  </span>
                  <span className="col-span-3 col-start-1 text-cream/65 sm:col-start-2 sm:col-span-2 lg:col-span-1 lg:col-start-3">{s.body}</span>
                  <span className="relative col-start-3 row-start-1 grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-cream/20 transition-colors duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-ink lg:col-start-4">
                    <Icon name="arrowUpRight" size={18} />
                    <span className="sr-only">
                      {services.enquire}: {s.title}
                    </span>
                  </span>
                </TLink>
              </li>
            ))}
          </ol>
        </div>
        {intro && (
          <div className="mt-10">
            <Button cta={services.all} variant="outline-dark" />
          </div>
        )}
      </div>
    </section>
  );
}
