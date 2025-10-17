'use client'

import { useState } from 'react'
import { X, Upload } from 'lucide-react'

interface CreateInvoiceModalProps {
  onClose: () => void
}

export function CreateInvoiceModal({ onClose }: CreateInvoiceModalProps) {
  const [formData, setFormData] = useState({
    recipient: '',
    amount: '',
    currency: 'USDC',
    dueDate: '',
    description: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle invoice creation
    console.log('Creating invoice:', formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm animate-fade-in">
      <div className="bg-surface rounded-lg w-full max-w-md border border-[var(--color-border)] animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-[var(--color-border)]">
          <h2 className="text-xl font-bold">Create Invoice</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-bg transition-colors duration-200 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Recipient
            </label>
            <input
              type="text"
              value={formData.recipient}
              onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
              placeholder="Enter Farcaster username or address"
              className="w-full px-4 py-3 bg-bg border border-[var(--color-border)] rounded-lg focus:outline-none focus:border-accent transition-colors duration-200"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Amount
              </label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
                className="w-full px-4 py-3 bg-bg border border-[var(--color-border)] rounded-lg focus:outline-none focus:border-accent transition-colors duration-200"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Currency
              </label>
              <select
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                className="w-full px-4 py-3 bg-bg border border-[var(--color-border)] rounded-lg focus:outline-none focus:border-accent transition-colors duration-200"
              >
                <option value="USDC">USDC</option>
                <option value="ETH">ETH</option>
                <option value="DAI">DAI</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Due Date
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="w-full px-4 py-3 bg-bg border border-[var(--color-border)] rounded-lg focus:outline-none focus:border-accent transition-colors duration-200"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Invoice details..."
              rows={3}
              className="w-full px-4 py-3 bg-bg border border-[var(--color-border)] rounded-lg focus:outline-none focus:border-accent transition-colors duration-200 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Attach Document (Optional)
            </label>
            <div className="border-2 border-dashed border-[var(--color-border)] rounded-lg p-6 text-center hover:border-accent transition-colors duration-200 cursor-pointer">
              <Upload className="w-8 h-8 mx-auto mb-2 text-[var(--color-muted)]" />
              <p className="text-sm text-[var(--color-muted)]">
                Click to upload or drag and drop
              </p>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-bg text-fg rounded-lg hover:bg-opacity-80 transition-all duration-200 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-accent text-white rounded-lg hover:bg-opacity-90 transition-all duration-200 font-medium"
            >
              Create Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
