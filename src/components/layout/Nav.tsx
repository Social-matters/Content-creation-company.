'use client';

import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/cn';
import { nav as liveNav } from '@/content/site';
import type { NavContent } from '@/content/types';
import { useUI } from '@/components/providers/UIProvider';
import { Logo } from '@/components/brand/Logo';
import { TLink } from '@/components/ui/TLink';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { MobileMenu } from './MobileMenu';

/** Pill nav: links in the pill, one or two buttons on the right. Two buttons move the pill to xl and up. */
export function Nav({ nav = liveNav }: { nav?: NavContent }) {
  const { links, cta, secondary } = nav;
  const wide = Boolean(secondary);
  const { entranceDone } = useUI();
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = bar.current;
      if (!el) return;
      let hidden = false;
      const st = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll();
          setSolid(y > window.innerHeight * 0.75);
          const hide = self.direction === 1 && y > 260;
          if (hide === hidden) return;
          hidden = hide;
          // Sticky bars below the nav (e.g. the v3 directory filters) follow it up and down.
          document.documentElement.style.setProperty('--nav-offset', hide ? '0px' : 'var(--nav-h)');
          gsap.to(el, { yPercent: hide ? -150 : 0, duration: hide ? 0.45 : 0.8, ease: hide ? 'power3.in' : 'expo.out', overwrite: true });
        },
      });
      return () => {
        st.kill();
        document.documentElement.style.removeProperty('--nav-offset');
      };
    },
    { scope: bar },
  );

  useGSAP(
    () => {
      if (!entranceDone || !bar.current) return;
      gsap.from(bar.current.querySelectorAll('[data-nav-item]'), { yPercent: -120, autoAlpha: 0, duration: 1, stagger: 0.06, ease: 'expo.out', delay: 0.35 });
    },
    { scope: bar, dependencies: [entranceDone] },
  );

  return (
    <>
      <header ref={bar} className="fixed inset-x-0 top-0 z-50 text-cream">
        <div
          aria-hidden
          className={cn(
            'absolute inset-0 -z-10 border-b border-cream/10 bg-ink/80 transition-opacity duration-500',
            solid && !menuOpen ? 'opacity-100 backdrop-blur-xl' : 'opacity-0',
          )}
        />
        <div className="container-x flex h-[var(--nav-h)] items-center gap-3">
          <div className="flex flex-1 items-center">
            <TLink href={nav.home} aria-label="Content Creation Company, home" data-nav-item className="shrink-0">
              <Logo className="h-9 w-auto sm:h-10" priority />
            </TLink>
          </div>

          <nav aria-label="Primary" data-nav-item className={cn('hidden items-center rounded-full border border-cream/15 bg-ink/45 p-1', wide ? 'xl:flex' : 'lg:flex')}>
            {links.map((l) => (
              <TLink key={l.href} href={l.href} className={cn('rounded-full py-1.5 text-[0.92rem] font-medium text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream', wide ? 'px-3.5' : 'px-4')}>
                {l.label}
              </TLink>
            ))}
          </nav>

          <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4">
            {secondary && (
              <div data-nav-item className="hidden md:block">
                <Button cta={secondary} variant="outline-dark" className="py-1.5 pl-5 text-[0.72rem]" />
              </div>
            )}
            <div data-nav-item className="hidden sm:block">
              <Button cta={cta} className="py-1.5 pl-5 text-[0.72rem]" />
            </div>
            <button
              data-nav-item
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={cn('grid size-11 place-items-center rounded-full border border-cream/20 bg-ink/45', wide ? 'xl:hidden' : 'lg:hidden')}
            >
              <Icon name="menu" size={20} />
              <span className="sr-only">{nav.menu}</span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={links} cta={cta} secondary={secondary} nav={nav} />
    </>
  );
}
