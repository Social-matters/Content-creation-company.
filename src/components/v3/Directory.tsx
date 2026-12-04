'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useId, useMemo, useRef, useState } from 'react';
import { uiEase } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { track } from '@/lib/track';
import { creators, directory, type Creator } from '@/content/v3/creators';
import { creatorCategories, creatorSizes, creatorTypes, languages, platforms } from '@/content/v3/taxonomy';
import { useRevealChildren } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { CreatorCard } from './CreatorCard';

type Key = 'category' | 'city' | 'platform' | 'size' | 'language' | 'type';
type Filters = Record<Key, string>;
const EMPTY: Filters = { category: '', city: '', platform: '', size: '', language: '', type: '' };

const cities = [...new Set(creators.map((c) => c.city))].sort().map((c) => ({ value: c, label: c }));
const OPTIONS: Record<Key, readonly { value: string; label: string }[]> = {
  category: creatorCategories,
  city: cities,
  platform: platforms,
  size: creatorSizes,
  language: languages,
  type: creatorTypes,
};

const matches = (c: Creator, f: Filters) =>
  (!f.category || c.category === f.category) &&
  (!f.city || c.city === f.city) &&
  (!f.platform || (c.platforms as string[]).includes(f.platform)) &&
  (!f.size || c.size === f.size) &&
  (!f.language || (c.languages as string[]).includes(f.language)) &&
  (!f.type || c.type === f.type);

/** `?category=food` (and the other filter names) pre-set the filters. Own Suspense boundary keeps the page prerendered. */
function FromLink({ onLink }: { onLink: (f: Partial<Filters>) => void }) {
  const params = useSearchParams();
  const key = params.toString();
  useEffect(() => {
    const preset: Partial<Filters> = {};
    for (const k of Object.keys(EMPTY) as Key[]) {
      const v = params.get(k);
      if (v && OPTIONS[k].some((o) => o.value === v)) preset[k] = v;
    }
    if (Object.keys(preset).length) onLink(preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` captures every param change
  }, [key, onLink]);
  return null;
}

function Filter({ name, value, onChange }: { name: Key; value: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <div className="relative min-w-0">
      <label htmlFor={id} className="sr-only">
        {directory.filters[name]}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'w-full appearance-none truncate rounded-full border-2 border-black py-2.5 pl-4 pr-9 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.06em] outline-none transition-colors focus-visible:shadow-[4px_4px_0_0_var(--ccc-orange)]',
          value ? 'bg-black text-orange' : 'bg-white text-ink hover:bg-cream-2',
        )}
      >
        <option value="">
          {directory.filters[name]}: {directory.filters.all}
        </option>
        {OPTIONS[name].map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg aria-hidden viewBox="0 0 24 24" className={cn('pointer-events-none absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2', value && 'text-orange')} fill="none" stroke="currentColor" strokeWidth="2.6">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

/** The directory: six filters, a live count and the grid. Filtering is instant and client-side. */
export function Directory() {
  const root = useRef<HTMLElement>(null);
  const [f, setF] = useState<Filters>(EMPTY);
  const list = useMemo(() => creators.filter((c) => matches(c, f)), [f]);
  const active = Object.values(f).some(Boolean);
  useRevealChildren(root);
  useEffect(() => track('creator_directory_view'), []);
  const onLink = useMemo(() => (p: Partial<Filters>) => setF({ ...EMPTY, ...p }), []);

  return (
    <section ref={root} className="bg-cream pb-[var(--section-y)] pt-[clamp(3rem,6vw,5rem)] text-ink">
      <Suspense fallback={null}>
        <FromLink onLink={onLink} />
      </Suspense>
      <div className="relative z-20 border-b-2 border-transparent bg-cream py-4 lg:sticky lg:top-[var(--nav-offset,var(--nav-h))] lg:border-black/10 lg:transition-[top] lg:duration-500 lg:ease-[cubic-bezier(.16,1,.3,1)]">
        <div className="container-x">
          <div role="search" aria-label="Filter creators" className="rounded-[1.8rem] border-2 border-black bg-white p-3 shadow-[6px_6px_0_0_#000]">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {(Object.keys(EMPTY) as Key[]).map((k) => (
                <Filter key={k} name={k} value={f[k]} onChange={(v) => setF((prev) => ({ ...prev, [k]: v }))} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="container-x">

        <div className="mt-8 flex items-center justify-between gap-4">
          <p aria-live="polite" className="font-mono text-[0.78rem] uppercase tracking-[0.1em] text-ink/70">
            {directory.count(list.length)}
          </p>
          {active && (
            <button type="button" onClick={() => setF(EMPTY)} className="flex items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] underline decoration-orange decoration-2 underline-offset-4">
              <Icon name="x" size={14} />
              {directory.filters.clear}
            </button>
          )}
        </div>

        <motion.ul layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((c) => (
              <motion.li key={c.slug} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.4, ease: uiEase }}>
                <CreatorCard creator={c} tone="light" />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {!list.length && (
          <div className="mt-6 rounded-[1.8rem] border-2 border-dashed border-black p-10 text-center">
            <p className="font-display text-d4">{directory.empty.title}</p>
            <p className="mx-auto mt-3 max-w-md text-ink/70">{directory.empty.body}</p>
          </div>
        )}

        <div data-reveal className="mt-[clamp(4rem,8vw,7rem)] grid gap-8 rounded-[2rem] border-2 border-black bg-orange p-8 shadow-[10px_10px_0_0_#000] sm:p-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div>
            <h2 className="font-display text-d3">{directory.shortlist.title}</h2>
            <p className="mt-4 max-w-xl text-lead text-black/80">{directory.shortlist.body}</p>
          </div>
          <Button cta={directory.shortlist.cta} variant="ink" />
        </div>
        <p className="mt-8 max-w-2xl text-sm text-ink/60">{directory.note}</p>
      </div>
    </section>
  );
}
