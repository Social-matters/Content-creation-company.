'use client';

import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';
import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { focusSectionHeading } from '@/lib/focus-section';
import { forBrands } from '@/content/v3/brands';
import { creatorBySlug } from '@/content/v3/creators';
import { caseBySlug } from '@/content/v3/work';
import { serviceOptions } from '@/content/v3/forms';
import { anchors } from '@/content/v3/site';
import { useUI } from '@/components/providers/UIProvider';
import { useRevealChildren } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Badge';
import { Headline } from '@/components/ui/Headline';

const CampaignEnquiryForm = dynamic(() => import('./forms/CampaignEnquiryForm').then((m) => m.CampaignEnquiryForm), { ssr: false });

type Prefill = { services?: string[]; reference?: string };
const SERVICES = new Set<string>(serviceOptions.map((o) => o.value));

/** Reads what the link asked for: `?service=`, `?package=`, `?creator=` or `?ref=` (a case study). */
function FromLink({ onLink }: { onLink: (p: Prefill) => void }) {
  const params = useSearchParams();
  const key = params.toString();
  useEffect(() => {
    const service = params.get('service');
    const pkg = forBrands.packages.items.find((p) => p.key === params.get('package'));
    const creator = creatorBySlug(params.get('creator') ?? '');
    const study = caseBySlug(params.get('ref') ?? '');
    onLink({
      services: service && SERVICES.has(service) ? [service] : creator ? ['influencer'] : undefined,
      reference: creator ? `Creator: ${creator.name}` : study ? `Case study: ${study.title}` : pkg ? `Package: ${pkg.name}` : undefined,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` captures every param change
  }, [key, onLink]);
  return null;
}

/** The brand enquiry: what happens next on the left, the structured form on the right. */
export function EnquireSection() {
  const root = useRef<HTMLElement>(null);
  const { entranceDone } = useUI();
  const [prefill, setPrefill] = useState<Prefill>({});
  const onLink = useCallback((p: Prefill) => setPrefill(p), []);
  const { enquire } = forBrands;
  useRevealChildren(root);

  // A direct visit to #enquire lands on the heading (never a field: that would open the keyboard).
  useEffect(() => {
    if (!entranceDone || window.location.hash !== `#${anchors.enquire}`) return;
    const frame = requestAnimationFrame(() => focusSectionHeading(anchors.enquire));
    return () => cancelAnimationFrame(frame);
  }, [entranceDone]);

  return (
    <section ref={root} id={anchors.enquire} className="scroll-mt-4 bg-ink py-[var(--section-y)] text-cream">
      <Suspense fallback={null}>
        <FromLink onLink={onLink} />
      </Suspense>
      <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="flex flex-col gap-8 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:h-fit">
          <Eyebrow>{enquire.label}</Eyebrow>
          <Headline lines={enquire.headline} size="d3" tone="dark" focusTarget />
          <p data-reveal className="text-lead max-w-md text-cream/75">
            {enquire.body}
          </p>
          <ol className="mt-4 flex flex-col gap-5">
            {enquire.next.map((n, i) => (
              <li key={n.title} data-reveal data-reveal-delay={i * 0.06} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-t border-cream/12 pt-5">
                <span className="grid size-9 place-items-center rounded-full bg-orange font-mono text-[0.75rem] font-bold text-ink">{i + 1}</span>
                <div>
                  <p className="font-semibold">{n.title}</p>
                  <p className="mt-1 text-cream/65">{n.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        {/* Fixed minimum height so the form arriving after hydration can't shift the page. */}
        <div className="min-h-[86rem] rounded-[2rem] border-2 border-black bg-white text-ink shadow-[10px_10px_0_0_var(--ccc-orange)] sm:min-h-[66rem]">
          <CampaignEnquiryForm key={`${prefill.services?.join() ?? ''}|${prefill.reference ?? ''}`} titleId="campaign-enquiry-title" services={prefill.services} reference={prefill.reference} />
        </div>
      </div>
    </section>
  );
}
