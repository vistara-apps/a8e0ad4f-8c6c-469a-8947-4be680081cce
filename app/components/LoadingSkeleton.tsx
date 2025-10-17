'use client'

export function InvoiceListSkeleton() {
  return (
    <div className="space-y-3" role="status" aria-label="Loading invoices">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-surface rounded-lg p-4 border border-[var(--color-border)] animate-pulse"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-bg" />
              <div>
                <div className="h-4 w-32 bg-bg rounded mb-2" />
                <div className="h-3 w-20 bg-bg rounded" />
              </div>
            </div>
            <div className="text-right">
              <div className="h-5 w-24 bg-bg rounded mb-2" />
              <div className="h-3 w-20 bg-bg rounded" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="h-8 w-24 bg-bg rounded-full" />
            <div className="h-4 w-20 bg-bg rounded" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading invoices...</span>
    </div>
  )
}

export function PaymentListSkeleton() {
  return (
    <div className="space-y-3" role="status" aria-label="Loading payments">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-surface rounded-lg p-4 border border-[var(--color-border)] animate-pulse"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-bg" />
              <div>
                <div className="h-4 w-32 bg-bg rounded mb-2" />
                <div className="h-3 w-20 bg-bg rounded" />
              </div>
            </div>
            <div className="text-right">
              <div className="h-5 w-24 bg-bg rounded mb-2" />
              <div className="h-3 w-20 bg-bg rounded" />
            </div>
          </div>
          <div className="h-4 w-28 bg-bg rounded" />
        </div>
      ))}
      <span className="sr-only">Loading payments...</span>
    </div>
  )
}

export function DashboardCardSkeleton() {
  return (
    <div
      className="bg-surface rounded-lg p-6 border border-[var(--color-border)] animate-pulse"
      role="status"
      aria-label="Loading"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-bg" />
        <div className="flex-1">
          <div className="h-3 w-24 bg-bg rounded mb-2" />
          <div className="h-6 w-32 bg-bg rounded" />
        </div>
      </div>
      <span className="sr-only">Loading data...</span>
    </div>
  )
}
