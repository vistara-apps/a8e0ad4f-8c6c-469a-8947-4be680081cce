'use client'

import { useEffect, useState } from 'react'
import { Home, FileText, DollarSign, Award, Plus } from 'lucide-react'
import { ConnectWallet } from '@coinbase/onchainkit/wallet'
import { InvoiceList } from './components/InvoiceList'
import { PaymentList } from './components/PaymentList'
import { ReputationCard } from './components/ReputationCard'
import { CreateInvoiceModal } from './components/CreateInvoiceModal'

type Tab = 'home' | 'invoices' | 'payments' | 'reputation'

export default function Page() {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface border-b border-[var(--color-border)] backdrop-blur-lg bg-opacity-90">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">RxInvoice</h1>
                <p className="text-xs text-[var(--color-muted)]">On-chain Payments</p>
              </div>
            </div>
            <ConnectWallet />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Dashboard</h2>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all duration-200"
              >
                <Plus className="w-5 h-5" />
                New Invoice
              </button>
            </div>

            <ReputationCard />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-surface rounded-lg p-6 border border-[var(--color-border)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-success bg-opacity-20 flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--color-muted)]">Total Received</p>
                    <p className="text-2xl font-bold">$12,450</p>
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-lg p-6 border border-[var(--color-border)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-warning bg-opacity-20 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--color-muted)]">Pending Invoices</p>
                    <p className="text-2xl font-bold">8</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Recent Invoices</h3>
              <InvoiceList limit={5} />
            </div>
          </div>
        )}

        {activeTab === 'invoices' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Invoices</h2>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all duration-200"
              >
                <Plus className="w-5 h-5" />
                Create
              </button>
            </div>
            <InvoiceList />
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold">Payments</h2>
            <PaymentList />
          </div>
        )}

        {activeTab === 'reputation' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold">Reputation</h2>
            <ReputationCard detailed />
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-[var(--color-border)] backdrop-blur-lg bg-opacity-90">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-around py-3">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === 'home' ? 'text-accent' : 'text-[var(--color-muted)]'
              }`}
            >
              <Home className="w-6 h-6" />
              <span className="text-xs font-medium">Home</span>
            </button>

            <button
              onClick={() => setActiveTab('invoices')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === 'invoices' ? 'text-accent' : 'text-[var(--color-muted)]'
              }`}
            >
              <FileText className="w-6 h-6" />
              <span className="text-xs font-medium">Invoices</span>
            </button>

            <button
              onClick={() => setActiveTab('payments')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === 'payments' ? 'text-accent' : 'text-[var(--color-muted)]'
              }`}
            >
              <DollarSign className="w-6 h-6" />
              <span className="text-xs font-medium">Payments</span>
            </button>

            <button
              onClick={() => setActiveTab('reputation')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === 'reputation' ? 'text-accent' : 'text-[var(--color-muted)]'
              }`}
            >
              <Award className="w-6 h-6" />
              <span className="text-xs font-medium">Reputation</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Create Invoice Modal */}
      {showCreateModal && (
        <CreateInvoiceModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  )
}
