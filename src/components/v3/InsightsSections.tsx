'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { articles, insightsPage as copy, type Article } from '@/content/v3/insights';
import { v3 } from '@/content/v3/site';
import { useRevealChildren } from '@/components/ui/Reveal';
import { TLink } from '@/components/ui/TLink';
import { Icon } from '@/components/ui/Icon';

const date = (iso: string) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' }).format(new Date(iso));

function ArticleCard({ a, wide }: { a: Article; wide?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className={`relative overflow-hidden rounded-[1.6rem] border-2 border-black bg-ink-2 ${wide ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        <Image src={a.cover.poster} alt="" fill sizes={wide ? '(min-width: 1024px) 60vw, 92vw' : '(min-width: 1024px) 30vw, 92vw'} className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]" />
        <span className="absolute left-4 top-4 rounded-full bg-cream px-3 py-1 font-mono text-[0.62rem] font-bold uppercase tracking-[0.08em] text-ink">{a.topic}</span>
      </div>
      <p className="mt-5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink/55">
        {date(a.date)} · {copy.minutes(a.minutes)}
      </p>
      <h2 className={`mt-2 font-display leading-[1.02] ${wide ? 'text-[clamp(1.6rem,3vw,2.6rem)]' : 'text-[clamp(1.3rem,2vw,1.7rem)]'}`}>
        <TLink href={`${v3.insights}/${a.slug}`} className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline">
          {a.title}
        </TLink>
      </h2>
      <p className="mt-3 max-w-xl text-ink/70">{a.dek}</p>
      <span className="mt-4 flex items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em]">
        {copy.read}
        <Icon name="arrow" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </article>
  );
}

/** Insights index: the newest piece large, the rest beside it. */
export function InsightsList({ exclude }: { exclude?: string }) {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  const list = articles.filter((a) => a.slug !== exclude);
  const [first, ...rest] = list;
  return (
    <section ref={root} className={`bg-cream pb-[var(--section-y)] text-ink ${exclude ? 'pt-[clamp(1rem,3vw,2rem)]' : 'pt-[var(--section-y)]'}`}>
      <div className="container-x">
        {exclude && <h2 className="mb-12 font-display text-d3">{copy.more}</h2>}
        <ul className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
          {first && !exclude && (
            <li data-reveal className="lg:col-span-7 lg:row-span-2">
              <ArticleCard a={first} wide />
            </li>
          )}
          {(exclude ? list : rest).map((a, i) => (
            <li key={a.slug} data-reveal data-reveal-delay={i * 0.08} className={exclude ? 'lg:col-span-6' : 'lg:col-span-5'}>
              <ArticleCard a={a} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Article body: readable measure, numbered section heads. */
export function ArticleBody({ article }: { article: Article }) {
  const root = useRef<HTMLElement>(null);
  useRevealChildren(root);
  return (
    <article ref={root} className="bg-cream py-[var(--section-y)] text-ink">
      <div className="container-x">
        <div className="mx-auto max-w-[44rem]">
          <TLink href={v3.insights} className="group mb-14 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-orange-text">
            <Icon name="arrow" size={14} className="rotate-180 transition-transform group-hover:-translate-x-1" />
            {copy.back}
          </TLink>
          {article.sections.map((s, i) => (
            <section key={s.heading} data-reveal className="border-t-2 border-black py-10">
              <h2 className="flex items-baseline gap-4 font-display text-d4">
                <span className="font-mono text-sm text-orange-text">0{i + 1}</span>
                {s.heading}
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-5 text-[1.15rem] leading-relaxed text-ink/85">
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className="mt-5 flex flex-col gap-3">
                  {s.list.map((li) => (
                    <li key={li} className="flex gap-3 text-[1.1rem] leading-relaxed text-ink/85">
                      <span aria-hidden className="mt-[0.55em] size-2 shrink-0 rotate-45 bg-orange" />
                      {li}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
