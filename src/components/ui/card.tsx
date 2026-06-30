import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-4xl border border-white/50 bg-white/55 shadow-glass backdrop-blur-2xl dark:border-white/10 dark:bg-white/[.055]',
        className,
      )}
      {...props}
    />
  );
}
