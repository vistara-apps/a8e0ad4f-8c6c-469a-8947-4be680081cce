'use client'

import { useState } from 'react'
import { FileText, Clock, CheckCircle, AlertCircle, InboxIcon } from 'lucide-react'
import { FilterTabs } from './FilterTabs'

interface Invoice {
  id: string
  recipient: string
  amount: string
  status: 'pending' | 'paid' | 'overdue'
  dueDate: string
}

const mockInvoices: Invoice[] = [
  {
    id: 'INV-001',
    recipient: 'MedSupply Co.',
    amount: '$2,450.00',
    status: 'pending',
    dueDate: '2024-01-15',
  },
  {
    id: 'INV-002',
    recipient: 'PharmaDirect',
    amount: '$1,850.00',
    status: 'paid',
    dueDate: '2024-01-10',
  },
  {
    id: 'INV-003',
    recipient: 'HealthCare Plus',
    amount: '$3,200.00',
    status: 'overdue',
    dueDate: '2024-01-05',
  },
  {
    id: 'INV-004',
    recipient: 'WellnessMart',
    amount: '$1,500.00',
    status: 'pending',
    dueDate: '2024-01-20',
  },
  {
    id: 'INV-005',
    recipient: 'CareFirst Pharmacy',
    amount: '$2,100.00',
    status: 'paid',
    dueDate: '2024-01-08',
  },
]

export function InvoiceList({ limit, showFilters = false }: { limit?: number; showFilters?: boolean }) {
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'paid' | 'overdue'>('all')
  
  let filteredInvoices = mockInvoices
  if (statusFilter !== 'all') {
    filteredInvoices = mockInvoices.filter(inv => inv.status === statusFilter)
  }
  
  const invoices = limit ? filteredInvoices.slice(0, limit) : filteredInvoices

  const filterTabs = [
    { id: 'all', label: 'All', count: mockInvoices.length },
    { id: 'pending', label: 'Pending', count: mockInvoices.filter(i => i.status === 'pending').length },
    { id: 'paid', label: 'Paid', count: mockInvoices.filter(i => i.status === 'paid').length },
    { id: 'overdue', label: 'Overdue', count: mockInvoices.filter(i => i.status === 'overdue').length },
  ]

  // Empty state
  if (invoices.length === 0) {
    return (
      <div className="bg-surface rounded-lg p-12 border border-[var(--color-border)] text-center">
        <div className="w-16 h-16 rounded-full bg-accent bg-opacity-10 flex items-center justify-center mx-auto mb-4">
          <InboxIcon className="w-8 h-8 text-[var(--color-muted)]" />
        </div>
        <h3 className="text-lg font-semibold mb-2">No Invoices Yet</h3>
        <p className="text-sm text-[var(--color-muted)] mb-6 max-w-sm mx-auto">
          Create your first invoice to start tracking payments and building your reputation on-chain.
        </p>
      </div>
    )
  }

  const getStatusIcon = (status: Invoice['status']) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-success" />
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-danger" />
      default:
        return <Clock className="w-5 h-5 text-warning" />
    }
  }

  const getStatusColor = (status: Invoice['status']) => {
    switch (status) {
      case 'paid':
        return 'bg-success bg-opacity-20 text-success'
      case 'overdue':
        return 'bg-danger bg-opacity-20 text-danger'
      default:
        return 'bg-warning bg-opacity-20 text-warning'
    }
  }

  return (
    <div className="space-y-4">
      {showFilters && (
        <FilterTabs
          tabs={filterTabs}
          activeTab={statusFilter}
          onTabChange={(tab) => setStatusFilter(tab as typeof statusFilter)}
        />
      )}
      <div className="space-y-3">
        {invoices.map((invoice) => (
          <button
            key={invoice.id}
            className="w-full bg-surface rounded-lg p-4 border border-[var(--color-border)] hover:border-accent hover:shadow-card focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition-all duration-200 cursor-pointer text-left"
            aria-label={`Invoice ${invoice.id} for ${invoice.recipient}, amount ${invoice.amount}, status ${invoice.status}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent bg-opacity-20 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold">{invoice.recipient}</p>
                  <p className="text-sm text-[var(--color-muted)]">{invoice.id}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">{invoice.amount}</p>
                <p className="text-xs text-[var(--color-muted)]">Due {invoice.dueDate}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(invoice.status)}`}>
                {getStatusIcon(invoice.status)}
                <span className="capitalize">{invoice.status}</span>
              </div>
              <span className="text-accent text-sm font-medium hover:underline">
                View Details
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
