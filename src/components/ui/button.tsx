import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 disabled:pointer-events-none disabled:opacity-50 active:scale-[.97]',
  {
    variants: {
      variant: {
        default:
          'bg-foreground px-4 py-2 text-background shadow-sm hover:opacity-85',
        ghost: 'px-3 py-2 text-foreground hover:bg-foreground/8',
        glass:
          'border border-white/20 bg-white/40 px-4 py-2 shadow-sm backdrop-blur-xl hover:bg-white/60 dark:bg-white/8 dark:hover:bg-white/12',
      },
      size: { default: 'h-10', icon: 'size-10 p-0', sm: 'h-8 px-3 text-xs' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : 'button';
  return (
    <Component
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
