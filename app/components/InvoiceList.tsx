'use client'

import { FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react'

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

export function InvoiceList({ limit }: { limit?: number }) {
  const invoices = limit ? mockInvoices.slice(0, limit) : mockInvoices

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
    <div className="space-y-3">
      {invoices.map((invoice) => (
        <div
          key={invoice.id}
          className="bg-surface rounded-lg p-4 border border-[var(--color-border)] hover:border-accent transition-all duration-200 cursor-pointer"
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
            <button className="text-accent text-sm font-medium hover:underline">
              View Details
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
