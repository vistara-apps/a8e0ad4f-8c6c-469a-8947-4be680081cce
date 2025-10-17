'use client'

import { DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react'

interface Payment {
  id: string
  type: 'sent' | 'received'
  counterparty: string
  amount: string
  date: string
  txHash: string
}

const mockPayments: Payment[] = [
  {
    id: 'PAY-001',
    type: 'received',
    counterparty: 'PharmaDirect',
    amount: '$1,850.00',
    date: '2024-01-10',
    txHash: '0x1234...5678',
  },
  {
    id: 'PAY-002',
    type: 'sent',
    counterparty: 'MedSupply Co.',
    amount: '$2,450.00',
    date: '2024-01-09',
    txHash: '0xabcd...efgh',
  },
  {
    id: 'PAY-003',
    type: 'received',
    counterparty: 'CareFirst Pharmacy',
    amount: '$2,100.00',
    date: '2024-01-08',
    txHash: '0x9876...5432',
  },
]

export function PaymentList() {
  return (
    <div className="space-y-3">
      {mockPayments.map((payment) => (
        <div
          key={payment.id}
          className="bg-surface rounded-lg p-4 border border-[var(--color-border)] hover:border-accent transition-all duration-200 cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                payment.type === 'received' 
                  ? 'bg-success bg-opacity-20' 
                  : 'bg-accent bg-opacity-20'
              }`}>
                {payment.type === 'received' ? (
                  <ArrowDownRight className="w-5 h-5 text-success" />
                ) : (
                  <ArrowUpRight className="w-5 h-5 text-accent" />
                )}
              </div>
              <div>
                <p className="font-semibold">{payment.counterparty}</p>
                <p className="text-sm text-[var(--color-muted)]">{payment.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`font-bold text-lg ${
                payment.type === 'received' ? 'text-success' : 'text-fg'
              }`}>
                {payment.type === 'received' ? '+' : '-'}{payment.amount}
              </p>
              <p className="text-xs text-[var(--color-muted)]">{payment.txHash}</p>
            </div>
          </div>
          <button className="text-accent text-sm font-medium hover:underline">
            View on Basescan
          </button>
        </div>
      ))}
    </div>
  )
}
