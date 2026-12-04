'use client';

import { useEffect } from 'react';
import { track } from '@/lib/track';

/** One listener for every `[data-track]` link or button (CTA clicks), plus email and WhatsApp links. */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track], a[href^="mailto:"], a[href*="wa.me"]');
      if (!el) return;
      const href = el.getAttribute('href') ?? '';
      const event = el.dataset.track ?? (href.startsWith('mailto:') ? 'email_click' : 'whatsapp_click');
      track(event, { label: (el.textContent ?? '').trim().slice(0, 60), href });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
