import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 ease-out active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4',
  {
    variants: {
      variant: {
        default: 'bg-action text-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.55)] hover:-translate-y-0.5 hover:bg-[#1d4ed8] hover:shadow-[0_10px_24px_-6px_rgba(37,99,235,0.65)]',
        navy: 'bg-navy text-white shadow-[0_6px_18px_-6px_rgba(20,43,74,0.45)] hover:-translate-y-0.5 hover:bg-navy-soft hover:shadow-[0_10px_24px_-8px_rgba(20,43,74,0.55)]',
        accent: 'bg-accent text-navy shadow-[0_6px_18px_-6px_rgba(245,158,11,0.5)] hover:-translate-y-0.5 hover:bg-[#f59e0b]/90 hover:shadow-[0_10px_24px_-6px_rgba(245,158,11,0.65)]',
        outline: 'border border-line bg-white text-navy shadow-xs hover:-translate-y-0.5 hover:border-navy/25 hover:bg-surface',
        ghost: 'text-navy hover:bg-navy/5',
        light: 'bg-white text-navy shadow-sm hover:-translate-y-0.5 hover:bg-slate-50',
      },
      size: {
        default: 'h-11 px-5',
        sm: 'h-9 rounded-lg px-3.5 text-xs',
        lg: 'h-12 rounded-xl px-6 text-base',
        icon: 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
