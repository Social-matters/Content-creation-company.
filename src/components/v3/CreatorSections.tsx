'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { flow, mq } from '@/lib/motion';
import { focusSectionHeading } from '@/lib/focus-section';
import { forCreators } from '@/content/v3/creators';
import { creatorCategories } from '@/content/v3/taxonomy';
import { anchors } from '@/content/v3/site';
import { useUI } from '@/components/providers/UIProvider';
import { useRevealChildren } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/sections/SectionIntro';
import { Eyebrow } from '@/components/ui/Badge';
import { Headline } from '@/components/ui/Headline';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Marquee } from '@/components/ui/Marquee';
import { Sheet, useNearGSAP } from '@/components/v2/flow';

const CreatorApplicationForm = dynamic(() => import('./forms/CreatorApplicationForm').then((m) => m.CreatorApplicationForm), { ssr: false });

/** Five benefits as tilted brutalist cards that straighten as they arrive. */
export function BenefitsV3() {
  const root = useRef<HTMLElement>(null);
  const { benefits } = forCreators;
  useNearGSAP(root, (el) => {
    const mm = gsap.matchMedia();
    mm.add(mq.motionOK, () => {
      gsap.fromTo(
        el.querySelectorAll('[data-benefit]'),
        { y: 70, rotation: (i) => (i % 2 ? 3 : -3), autoAlpha: 0 },
        { y: 0, rotation: 0, autoAlpha: 1, duration: flow.dur, stagger: 0.09, ease: flow.ease, scrollTrigger: { trigger: el.querySelector('[data-benefits]'), start: flow.start, ...flow.toggle } },
      );
    });
    return () => mm.revert();
  });
  return (
    <section ref={root} className="relative isolate bg-ink py-[var(--section-y)] text-ink">
      <Sheet tone="cream" />
      <div className="container-x">
        <SectionIntro label={benefits.label} headline={benefits.headline} />
        <ul data-benefits className="mt-[clamp(3.5rem,7vw,6rem)] grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {benefits.items.map((b, i) => (
            <li key={b.title} data-benefit className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <article className={`flex h-full flex-col gap-4 rounded-[1.8rem] border-2 border-black p-7 shadow-[6px_6px_0_0_#000] sm:p-8 ${i === 0 ? 'bg-orange' : 'bg-white'}`}>
                <span className="grid size-12 place-items-center rounded-full border-2 border-black bg-cream">
                  <Icon name={b.icon as IconName} size={20} />
                </span>
                <h3 className="mt-6 font-display text-[1.6rem] leading-none">{b.title}</h3>
                <p className="text-ink/75">{b.body}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Who can apply: a cloud of creator types, then the categories as a ticker. */
export function WhoCanApply() {
  const root = useRef<HTMLElement>(null);
  const { who } = forCreators;
  useRevealChildren(root);
  return (
    <section ref={root} className="relative overflow-hidden bg-ink pt-[var(--section-y)] text-cream">
      <div className="container-x">
        <SectionIntro label={who.label} headline={who.headline} body={who.body} tone="dark" layout="split" />
        <ul className="mt-[clamp(3rem,6vw,5rem)] flex flex-wrap gap-2.5 sm:gap-3">
          {who.types.map((t, i) => (
            <li key={t} data-reveal data-reveal-delay={(i % 6) * 0.04} className={`rounded-full border-2 px-5 py-2.5 text-[clamp(1rem,1.6vw,1.3rem)] font-semibold transition-colors duration-300 ${i % 5 === 0 ? 'border-orange bg-orange text-ink' : 'border-cream/20 hover:border-orange hover:text-orange'}`}>
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-[clamp(4rem,8vw,6rem)] font-mono text-[0.75rem] uppercase tracking-[0.12em] text-cream/55">{who.categoriesLabel}</p>
      </div>
      <Marquee items={creatorCategories.map((c) => c.label)} speed={40} className="mt-6 border-y-2 border-black bg-orange py-5 text-ink" itemClassName="font-display text-[clamp(1.4rem,2.6vw,2.4rem)]" />
    </section>
  );
}

/** What happens after applying, plus the expectation note the brief requires. */
export function ApplyProcess() {
  const root = useRef<HTMLElement>(null);
  const { process } = forCreators;
  useRevealChildren(root);
  return (
    <section ref={root} className="bg-cream py-[var(--section-y)] text-ink">
      <div className="container-x">
        <SectionIntro label={process.label} headline={process.headline} layout="split" />
        <ol className="relative mt-[clamp(3.5rem,7vw,6rem)] grid gap-10 lg:grid-cols-4 lg:gap-6">
          <span aria-hidden className="absolute left-0 right-0 top-[1.75rem] hidden h-[2px] bg-black lg:block" />
          {process.steps.map((s, i) => (
            <li key={s.n} data-reveal data-reveal-delay={i * 0.08} className="relative flex flex-col gap-4">
              <span className={`relative grid size-14 place-items-center rounded-full border-2 border-black font-display text-[1.1rem] shadow-[4px_4px_0_0_#000] ${i === process.steps.length - 1 ? 'bg-orange' : 'bg-white'}`}>{s.n}</span>
              <h3 className="mt-2 font-display text-d4">{s.title}</h3>
              <p className="text-ink/75">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-[clamp(3.5rem,7vw,5rem)]">
          <p data-reveal className="font-mono text-[0.75rem] font-bold uppercase tracking-[0.12em] text-orange-text">
            {process.statusesLabel}
          </p>
          <dl className="mt-5 grid gap-px overflow-hidden rounded-[1.6rem] border-2 border-black bg-black sm:grid-cols-2 lg:grid-cols-3">
            {process.statuses.map((st, i) => (
              <div key={st.name} className="flex flex-col gap-1.5 bg-white p-5 sm:p-6">
                <dt className="flex items-center gap-2.5 font-semibold">
                  <span aria-hidden className={`size-2.5 rounded-full ${i === 3 ? 'bg-orange' : i === 4 ? 'bg-stone' : 'border-2 border-black'}`} />
                  {st.name}
                </dt>
                <dd className="text-[0.95rem] text-ink/70">{st.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside data-reveal className="mt-6 grid gap-3 rounded-[1.6rem] border-2 border-dashed border-black bg-white/60 p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-6 sm:p-8">
          <p className="font-mono text-[0.75rem] font-bold uppercase tracking-[0.12em] text-orange-text">{process.note.title}</p>
          <p className="max-w-3xl text-ink/80">{process.note.body}</p>
        </aside>
      </div>
    </section>
  );
}

/** The application: intro on the left, the three-step form on the right. */
export function ApplySectionV3() {
  const root = useRef<HTMLElement>(null);
  const { entranceDone } = useUI();
  const { apply } = forCreators;
  useRevealChildren(root);

  useEffect(() => {
    if (!entranceDone || window.location.hash !== `#${anchors.apply}`) return;
    const frame = requestAnimationFrame(() => focusSectionHeading(anchors.apply));
    return () => cancelAnimationFrame(frame);
  }, [entranceDone]);

  return (
    <section ref={root} id={anchors.apply} className="relative isolate scroll-mt-4 bg-cream py-[var(--section-y)] text-cream">
      <Sheet tone="ink" />
      <div aria-hidden className="pointer-events-none absolute -left-[10%] top-[20%] -z-[5] size-[40rem] bg-[radial-gradient(closest-side,rgb(255_129_42/0.22),transparent)]" />
      <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="flex flex-col gap-8 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:h-fit">
          <Eyebrow>{apply.label}</Eyebrow>
          <Headline lines={apply.headline} size="d2" tone="dark" focusTarget />
          <p data-reveal className="text-lead max-w-md text-cream/75">
            {apply.body}
          </p>
        </div>
        {/* Fixed minimum height so the form arriving after hydration can't shift the page. */}
        <div className="min-h-[46rem] rounded-[2rem] border-2 border-black bg-white text-ink shadow-[10px_10px_0_0_var(--ccc-orange)] sm:min-h-[40rem]">
          <CreatorApplicationForm titleId="creator-application-title" />
        </div>
      </div>
    </section>
  );
}
