import { PLACEHOLDER_CONTENT } from '@/content/status';
import { cn } from '@/lib/cn';

/** Visible "this is sample content" tag. Disappears with PLACEHOLDER_CONTENT. */
export function SampleTag({ children, className }: { children: string; className?: string }) {
  if (!PLACEHOLDER_CONTENT) return null;
  return <span className={cn('inline-flex w-fit items-center rounded-full border border-dashed border-current px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em]', className)}>{children}</span>;
}
