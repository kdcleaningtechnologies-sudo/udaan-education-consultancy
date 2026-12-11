import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Accordion({ children }: { children: ReactNode }) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_36px_-28px_rgba(20,43,74,0.45)]"
    >
      {children}
    </AccordionPrimitive.Root>
  )
}

export function AccordionItem({ value, title, children }: { value: string; title: string; children: ReactNode }) {
  return (
    <AccordionPrimitive.Item value={value} className="group/item transition-colors hover:bg-surface/60">
      <AccordionPrimitive.Header>
        <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-heading text-base font-semibold text-navy transition-colors hover:text-action sm:px-6">
          <span className="leading-snug">{title}</span>
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-muted transition-all duration-200 group-hover:bg-action/10 group-hover:text-action group-data-[state=open]:rotate-180 group-data-[state=open]:bg-action/10 group-data-[state=open]:text-action">
            <ChevronDown className="size-4" />
          </span>
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content className={cn('accordion-content overflow-hidden text-sm leading-7 text-muted')}>
        <div className="px-5 pb-5 pt-0.5 sm:px-6">{children}</div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  )
}
