'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { ENTRANCE_KEY, ENTRANCE_MIN_WIDTH, mq } from '@/lib/motion';
import { useUIActions } from '@/components/providers/UIProvider';
import { entrance } from '@/content/site';

/**
 * Entrance (~2.1s): the favicon mark sweeps in and pulses, a counter runs 000→100, an orange
 * panel wipes up, then the whole curtain lifts to reveal the page. Marks the
 * entrance done just as the curtain starts to lift so the hero can begin.
 * Skipped on repeat visits in the session, on phones (ENTRANCE_MIN_WIDTH) and under reduced motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const { markEntranceDone } = useUIActions();

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const html = document.documentElement;
      let played = false;
      try {
        played = sessionStorage.getItem(ENTRANCE_KEY) === '1';
      } catch {}
      if (played || window.innerWidth < ENTRANCE_MIN_WIDTH || html.classList.contains('entrance-skip') || window.matchMedia(mq.reduced).matches) {
        gsap.set(el, { display: 'none' });
        html.classList.remove('is-loading');
        markEntranceDone();
        return;
      }

      const count = el.querySelector<HTMLElement>('[data-count]');
      const words = gsap.utils.toArray<HTMLElement>('[data-word]', el);
      const counter = { v: 0 };

      const finish = () => {
        html.classList.remove('is-loading');
        try {
          sessionStorage.setItem(ENTRANCE_KEY, '1');
        } catch {}
        markEntranceDone();
      };

      const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: () => gsap.set(el, { display: 'none' }) });
      tl.from('[data-meta]', { autoAlpha: 0, y: 12, duration: 0.5, stagger: 0.05, ease: 'expo.out' }, 0)
        .fromTo('[data-mark]', { clipPath: 'inset(0 100% 0 0)', scale: 0.7, rotate: -18 }, { clipPath: 'inset(0 0% 0 0)', scale: 1, rotate: 0, duration: 0.95, ease: 'expo.out' }, 0.05)
        .to('[data-mark]', { scale: 1.08, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.95)
        .to('[data-mark-glow]', { autoAlpha: 1, scale: 1.25, duration: 1, ease: 'power2.out' }, 0.2)
        .to(
          counter,
          {
            v: 100,
            duration: 1.25,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (count) count.textContent = String(Math.round(counter.v)).padStart(3, '0');
            },
          },
          0,
        );
      words.forEach((w, i) => {
        tl.fromTo(w, { yPercent: 100 }, { yPercent: 0, duration: 0.32, ease: 'expo.out' }, 0.05 + i * 0.3).to(w, { yPercent: -100, duration: 0.28, ease: 'expo.in' }, 0.3 + i * 0.3);
      });
      tl.fromTo('[data-panel]', { yPercent: 100 }, { yPercent: 0, duration: 0.55 }, 1.2)
        .from('[data-panel-mark]', { scale: 0.6, rotate: -30, autoAlpha: 0, duration: 0.5, ease: 'expo.out' }, 1.45)
        .add(finish, 1.62)
        .to(el, { yPercent: -100, duration: 0.6, ease: 'power3.inOut' }, 1.62)
        .to('[data-panel-mark]', { yPercent: 60, duration: 0.6, ease: 'power3.inOut' }, 1.62);
    },
    { scope: root },
  );

  return (
    <div ref={root} data-preloader aria-hidden className="fixed inset-0 z-[120] overflow-hidden bg-ink text-cream">
      <div className="grain absolute inset-0" />
      <div className="container-x relative flex h-full flex-col justify-between py-6 sm:py-8">
        <div className="flex items-center justify-between font-mono text-[0.72rem] uppercase tracking-[0.1em] text-cream/60">
          <span data-meta>{entrance.label}</span>
          <span data-meta className="relative inline-block h-[1.2em] w-28 overflow-hidden text-right">
            {entrance.words.map((w) => (
              <span key={w} data-word className="absolute inset-0 translate-y-full">
                {w}…
              </span>
            ))}
          </span>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="relative grid place-items-center">
            <div data-mark-glow className="absolute size-[160%] rounded-full bg-[radial-gradient(closest-side,rgb(255_129_42/0.35),transparent)] opacity-0" />
            <Image data-mark src="/brand/favicon-512.png" alt="" width={512} height={512} priority className="relative size-32 sm:size-44" />
          </div>
        </div>
        <div className="flex items-end justify-between">
          <span data-meta className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-cream/60">
            {entrance.ready}
          </span>
          <span data-count className="font-display text-[clamp(5rem,16vw,13rem)] leading-[0.8] text-orange">
            000
          </span>
        </div>
      </div>
      <div data-panel className="absolute inset-0 grid translate-y-full place-items-center bg-orange">
        <Image data-panel-mark src="/brand/favicon-512.png" alt="" width={512} height={512} className="size-24 brightness-0 sm:size-32" />
      </div>
    </div>
  );
}
