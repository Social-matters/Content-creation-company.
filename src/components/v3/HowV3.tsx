'use client';

import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { mq } from '@/lib/motion';
import { howV3 as how } from '@/content/v3/home';
import { useRevealChildren } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Badge';
import { Headline } from '@/components/ui/Headline';
import { Video } from '@/components/ui/Video';
import { Sheet } from '@/components/v2/flow';

const STEPS = how.steps.length;

function setStep(root: HTMLElement, p: number) {
  const pos = p * STEPS;
  const active = Math.min(STEPS - 1, Math.floor(pos));
  root.querySelectorAll<HTMLElement>('[data-stage-step]').forEach((el, i) => (el.dataset.state = i === active ? 'active' : i < active ? 'before' : 'after'));
  root.querySelectorAll<HTMLElement>('[data-rail]').forEach((el, i) => {
    el.style.transform = `scaleY(${gsap.utils.clamp(0, 1, pos - i)})`;
    el.closest<HTMLElement>('[data-rail-item]')!.dataset.on = String(i <= active);
  });
  const num = root.querySelector<HTMLElement>('[data-num]');
  if (num) num.textContent = `0${active + 1}`;
}

/**
 * How it works, four steps. Desktop: pinned, one scrubbed timeline; each step's footage wipes up
 * over the last while the copy swaps and the rail fills. Phones and reduced motion: a plain list.
 */
export function HowV3({ tone = 'cream', under = 'bg-ink' }: { tone?: 'cream' | 'white'; /** The previous section's colour (shows in the sheet's corners). */ under?: string }) {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  /** Only the step on stage plays its footage. */
  const [playing, setPlaying] = useState(0);
  useRevealChildren(root);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !pin.current) return;
      const mm = gsap.matchMedia();
      mm.add(`${mq.motionOK} and ${mq.desktop}`, () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-layer]', el);
        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        layers.forEach((layer, i) => {
          if (!i) return;
          tl.fromTo(layer, { clipPath: 'inset(100% 0% 0% 0% round 1.6rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 1.6rem)', duration: 1, ease: 'power2.inOut' }, i - 0.5)
            .fromTo(layer.querySelector('[data-layer-zoom]'), { scale: 1.3 }, { scale: 1, duration: 1.2, ease: 'power2.out' }, i - 0.5);
        });
        tl.to({}, { duration: 0.5 });
        setStep(el, 0);
        const st = ScrollTrigger.create({
          trigger: pin.current,
          pin: pin.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.6}`,
          scrub: 1,
          animation: tl,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setStep(el, self.progress);
            setPlaying(Math.min(STEPS - 1, Math.floor(self.progress * STEPS)));
          },
        });
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id={how.id} className={`relative isolate text-ink ${under}`}>
      <Sheet tone={tone} />
      <div ref={pin} className="relative overflow-hidden lg:h-svh lg:min-h-[42rem]">
        <div aria-hidden className="pointer-events-none absolute -left-[8%] bottom-[-20%] size-[40rem] bg-[radial-gradient(closest-side,rgb(255_129_42/0.28),transparent)]" />
        <div className="container-x relative grid h-full gap-14 py-[var(--section-y)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-[clamp(3rem,6vw,7rem)] lg:py-0 lg:pt-[var(--nav-h)]">
          <div className="flex flex-col">
            <Eyebrow tone="light">{how.label}</Eyebrow>
            <Headline lines={how.headline} size="d2" className="mt-6" />

            {/* Desktop stage: rail on the left, one step at a time */}
            <div aria-hidden className="mt-14 hidden grid-cols-[auto_minmax(0,1fr)] gap-8 lg:grid motion-reduce:!hidden">
              <ol className="flex flex-col gap-2">
                {how.steps.map((s) => (
                  <li key={s.n} data-rail-item data-on="false" className="group flex items-stretch gap-3">
                    <span className="relative w-[3px] overflow-hidden rounded-full bg-black/10">
                      <span data-rail className="absolute inset-0 origin-top rounded-full bg-orange" style={{ transform: 'scaleY(0)' }} />
                    </span>
                    <span className="py-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink/45 transition-colors duration-500 group-data-[on=true]:text-ink">{s.n}</span>
                  </li>
                ))}
              </ol>
              <div className="grid">
                {how.steps.map((s, i) => (
                  <div
                    key={s.n}
                    data-stage-step
                    data-state={i === 0 ? 'active' : 'after'}
                    className="flex max-w-[28rem] flex-col gap-4 transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] [grid-area:1/1] data-[state=active]:translate-y-0 data-[state=active]:opacity-100 data-[state=active]:delay-[200ms] data-[state=active]:duration-[900ms] data-[state=after]:translate-y-8 data-[state=after]:opacity-0 data-[state=before]:-translate-y-8 data-[state=before]:opacity-0"
                  >
                    <span className="font-mono text-sm text-orange-text">
                      {s.n} {how.stepOf} 0{STEPS}
                    </span>
                    <h3 className="font-display text-d4">{s.title}</h3>
                    <p className="text-lead text-ink/75">{s.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Phones and reduced motion: the steps as a list (screen readers always get this) */}
            <ol className="mt-12 flex flex-col gap-10 lg:sr-only lg:motion-reduce:not-sr-only lg:motion-reduce:mt-12">
              {how.steps.map((s) => (
                <li key={s.n} data-reveal className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-t-2 border-black pt-6">
                  <span className="font-display text-[2.4rem] leading-none text-orange-display">{s.n}</span>
                  <div>
                    <h3 className="font-display text-d4">{s.title}</h3>
                    <p className="mt-3 text-ink/75">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Footage stack (desktop) */}
          <div aria-hidden className="relative hidden lg:block motion-reduce:!hidden">
            <div className="relative mx-auto aspect-[4/5] max-h-[72svh] overflow-hidden rounded-[1.6rem] border-2 border-black bg-ink-2 shadow-[12px_12px_0_0_#000]">
              {how.steps.map((s, i) => (
                <div key={s.n} data-layer className="absolute inset-0 overflow-hidden" style={i ? { clipPath: 'inset(100% 0% 0% 0% round 1.6rem)' } : undefined}>
                  <div data-layer-zoom className="absolute inset-0">
                    <Video media={s.media} mode="hover" active={playing === i} sizes="42vw" decorative className="absolute inset-0" />
                  </div>
                </div>
              ))}
              <span data-num className="absolute bottom-4 right-5 z-10 font-display text-[clamp(4rem,8vw,8rem)] leading-none text-orange [-webkit-text-stroke:2px_#000]">
                01
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
