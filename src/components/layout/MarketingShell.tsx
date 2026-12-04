import type { ReactNode } from 'react';
import { SmoothScrollProvider } from '@/components/providers/SmoothScroll';
import { UIProvider } from '@/components/providers/UIProvider';
import { PageTransitionProvider } from '@/components/providers/PageTransition';
import { Preloader } from '@/components/layout/Preloader';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { LazyChrome } from '@/components/layout/LazyChrome';
import { footer as liveFooter, nav as liveNav } from '@/content/site';
import type { FooterContent, NavContent } from '@/content/types';

/** Providers + chrome shared by every marketing route and the 404 page. v3 passes its own nav and footer. */
export function MarketingShell({ children, nav = liveNav, footer = liveFooter }: { children: ReactNode; nav?: NavContent; footer?: FooterContent }) {
  return (
    <UIProvider>
      <SmoothScrollProvider>
        <PageTransitionProvider>
          <a
            href="#main"
            className="fixed left-4 top-4 z-[130] -translate-y-24 rounded-full border-2 border-black bg-orange px-5 py-2.5 font-mono text-sm uppercase text-black transition-transform focus:translate-y-0"
          >
            {nav.skip}
          </a>
          <Preloader />
          <Nav nav={nav} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer footer={footer} />
          <LazyChrome />
        </PageTransitionProvider>
      </SmoothScrollProvider>
    </UIProvider>
  );
}
