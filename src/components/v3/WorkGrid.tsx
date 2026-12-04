'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { flow, mq, uiEase, uiSpring } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { caseStudies, workFilters, workPage, workTeaser, type CaseStudy, type WorkFilter } from '@/content/v3/work';
import { sampleTags, v3 } from '@/content/v3/site';
import { useNearGSAP } from '@/components/v2/flow';
import { SectionIntro } from '@/components/sections/SectionIntro';
import { HeroClientStrip } from '@/components/v2/Clients';
import { TLink } from '@/components/ui/TLink';
import { Button } from '@/components/ui/Button';
import { Video } from '@/components/ui/Video';
import { Icon } from '@/components/ui/Icon';
import { SampleTag } from './SampleTag';

/** One case study: footage, then brand, objective, platforms and deliverables (brief §5, section 7). */
function CaseTile({ item }: { item: CaseStudy }) {
  const [hover, setHover] = useState(false);
  return (
    <article onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} className="group relative flex w-full flex-col">
      <div data-case-media className="relative aspect-[16/11] overflow-hidden rounded-[1.6rem] bg-ink-2" data-cursor={workPage.view}>
        <div data-case-zoom className="absolute inset-0">
          <Video media={item.cover} mode="hover" active={hover} sizes="(min-width: 1024px) 50vw, 92vw" className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <ul className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          {item.tags.slice(0, 2).map((t) => (
            <li key={t} className="rounded-full bg-ink/75 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-cream">
              {t}
            </li>
          ))}
        </ul>
        <span className="absolute bottom-4 right-4 grid size-12 place-items-center rounded-full bg-orange text-ink transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45">
          <Icon name="arrowUpRight" size={18} />
        </span>
      </div>
      <div className="mt-5 flex flex-1 flex-col gap-3">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] opacity-60">
          <span>{item.brand}</span>
          <span aria-hidden>·</span>
          <span>{item.platforms.join(', ')}</span>
        </p>
        <h3 className="max-w-[30ch] font-display text-[clamp(1.3rem,2.2vw,1.9rem)] leading-[1.02]">
          <TLink href={`${v3.work}/${item.slug}`} data-track="case_study_view" className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline">
            {item.title}
          </TLink>
        </h3>
        <p className="max-w-xl text-[0.95rem] opacity-70">
          <span className="font-semibold opacity-100">{workPage.objective}: </span>
          {item.objective}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          {item.deliverables.map((d) => (
            <span key={d} className="rounded-full border border-current/25 px-3 py-1 text-[0.8rem] font-medium">
              {d}
            </span>
          ))}
          <SampleTag>{sampleTags.caseStudy}</SampleTag>
        </div>
      </div>
    </article>
  );
}

/**
 * Case-study grid. Each frame opens with a clip-path curtain as it arrives. With `filters`, a pill
 * bar filters by work type (Our Work page); otherwise it's the teaser with the logo strip.
 */
export function WorkGrid({ filters = false, limit, tone = 'dark', intro = true, only }: { filters?: boolean; limit?: number; tone?: 'dark' | 'light'; intro?: boolean; /** Show only case studies with any of these tags (service pages). */ only?: readonly WorkFilter[] }) {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<WorkFilter | null>(null);
  const items = caseStudies.filter((c) => (!filter || c.tags.includes(filter)) && (!only || c.tags.some((t) => only.includes(t)))).slice(0, limit);
  const dark = tone === 'dark';

  useNearGSAP(root, (el) => {
    const mm = gsap.matchMedia();
    mm.add(mq.motionOK, () => {
      el.querySelectorAll<HTMLElement>('[data-case-media]').forEach((m) => {
        gsap.fromTo(m, { clipPath: 'inset(18% 10% 0% 10% round 1.6rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 1.6rem)', ease: 'none', scrollTrigger: { trigger: m, start: 'top 95%', end: 'top 45%', scrub: flow.scrub } });
        gsap.fromTo(m.querySelector('[data-case-zoom]'), { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: m, start: 'top 95%', end: 'top 35%', scrub: flow.scrub } });
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={root} id="work" className={cn('relative py-[var(--section-y)]', dark ? 'bg-ink text-cream' : 'bg-cream text-ink')}>
      <div className="container-x">
        {intro && (
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro label={workTeaser.label} headline={workTeaser.headline} body={workTeaser.body} tone={dark ? 'dark' : 'light'} size="d2" className="max-w-4xl" />
            {!filters && <Button cta={workTeaser.cta} variant={dark ? 'outline-dark' : 'outline-light'} className="shrink-0" />}
          </div>
        )}

        {filters && (
          <div role="group" aria-label={workPage.filterLabel} className="flex flex-wrap gap-2">
            {[null, ...workFilters].map((f) => {
              const on = filter === f;
              return (
                <button key={f ?? 'all'} type="button" aria-pressed={on} onClick={() => setFilter(f)} className="relative rounded-full border-2 border-black px-4 py-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.06em]">
                  {on && <motion.span layoutId="work-filter" className="absolute inset-0 rounded-full bg-black" transition={uiSpring} />}
                  <span className={cn('relative', on ? 'text-orange' : 'text-ink')}>{f ?? workPage.all}</span>
                </button>
              );
            })}
          </div>
        )}

        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={filter ?? 'all'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: uiEase }}
            className="mt-[clamp(3rem,6vw,5rem)] grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-16"
          >
            {items.map((item) => (
              <li key={item.slug} className="flex">
                <CaseTile item={item} />
              </li>
            ))}
            {!items.length && <li className="text-lead opacity-70 sm:col-span-2">{workPage.empty}</li>}
          </motion.ul>
        </AnimatePresence>

        {!filters && dark && (
          <div className="mt-[clamp(4rem,8vw,7rem)] border-t border-cream/10 pt-10">
            <HeroClientStrip />
          </div>
        )}
      </div>
    </section>
  );
}
