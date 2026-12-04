import Image from 'next/image';
import { cn } from '@/lib/cn';

/**
 * CCC wordmark (public/brand/ccc-logo.webp, the owner's file): orange letterforms on the
 * black extruded shadow.
 */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/ccc-logo.webp"
      alt="Content Creation Company"
      width={1600}
      height={734}
      loading={priority ? 'eager' : undefined}
      unoptimized
      className={cn('select-none', className)}
      draggable={false}
    />
  );
}
