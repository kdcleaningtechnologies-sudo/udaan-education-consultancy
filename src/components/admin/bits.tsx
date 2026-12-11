import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

export function AdminHeader({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-navy sm:text-3xl">{title}</h1>
        {text ? <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">{text}</p> : null}
      </div>
      {action}
    </div>
  )
}

export function Pager({ page, total, pageSize, onPage }: { page: number; total: number; pageSize: number; onPage: (page: number) => void }) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  return (
    <div className="mt-4 flex items-center justify-between text-sm text-muted">
      <p>{total} records</p>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" type="button" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</Button>
        <span className="grid place-items-center px-2">{page} / {pages}</span>
        <Button size="sm" variant="outline" type="button" disabled={page >= pages} onClick={() => onPage(page + 1)}>Next</Button>
      </div>
    </div>
  )
}

export function Panel({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto rounded-2xl border border-line bg-white">{children}</div>
}
