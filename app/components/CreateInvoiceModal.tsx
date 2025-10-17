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
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.recipient.trim()) {
      newErrors.recipient = 'Recipient is required'
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0'
    }
    
    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required'
    } else {
      const selectedDate = new Date(formData.dueDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selectedDate < today) {
        newErrors.dueDate = 'Due date cannot be in the past'
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      console.log('Creating invoice:', formData)
      onClose()
    } catch (error) {
      console.error('Failed to create invoice:', error)
    } finally {
      setIsSubmitting(false)
    }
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
            <label className="block text-sm font-medium mb-2" htmlFor="recipient">
              Recipient <span className="text-danger">*</span>
            </label>
            <input
              id="recipient"
              type="text"
              value={formData.recipient}
              onChange={(e) => {
                setFormData({ ...formData, recipient: e.target.value })
                if (errors.recipient) setErrors({ ...errors, recipient: '' })
              }}
              placeholder="Enter Farcaster username or address"
              className={`w-full px-4 py-3 bg-bg border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition-all duration-200 ${
                errors.recipient ? 'border-danger' : 'border-[var(--color-border)]'
              }`}
              required
              aria-invalid={!!errors.recipient}
              aria-describedby={errors.recipient ? 'recipient-error' : undefined}
            />
            {errors.recipient && (
              <p id="recipient-error" className="text-danger text-sm mt-1">
                {errors.recipient}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2" htmlFor="amount">
                Amount <span className="text-danger">*</span>
              </label>
              <input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => {
                  setFormData({ ...formData, amount: e.target.value })
                  if (errors.amount) setErrors({ ...errors, amount: '' })
                }}
                placeholder="0.00"
                className={`w-full px-4 py-3 bg-bg border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition-all duration-200 ${
                  errors.amount ? 'border-danger' : 'border-[var(--color-border)]'
                }`}
                required
                aria-invalid={!!errors.amount}
                aria-describedby={errors.amount ? 'amount-error' : undefined}
              />
              {errors.amount && (
                <p id="amount-error" className="text-danger text-sm mt-1">
                  {errors.amount}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" htmlFor="currency">
                Currency
              </label>
              <select
                id="currency"
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                className="w-full px-4 py-3 bg-bg border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition-all duration-200 cursor-pointer"
              >
                <option value="USDC">USDC</option>
                <option value="ETH">ETH</option>
                <option value="DAI">DAI</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="dueDate">
              Due Date <span className="text-danger">*</span>
            </label>
            <input
              id="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={(e) => {
                setFormData({ ...formData, dueDate: e.target.value })
                if (errors.dueDate) setErrors({ ...errors, dueDate: '' })
              }}
              className={`w-full px-4 py-3 bg-bg border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition-all duration-200 ${
                errors.dueDate ? 'border-danger' : 'border-[var(--color-border)]'
              }`}
              required
              aria-invalid={!!errors.dueDate}
              aria-describedby={errors.dueDate ? 'dueDate-error' : undefined}
            />
            {errors.dueDate && (
              <p id="dueDate-error" className="text-danger text-sm mt-1">
                {errors.dueDate}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" htmlFor="description">
              Description
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Invoice details..."
              rows={3}
              className="w-full px-4 py-3 bg-bg border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition-all duration-200 resize-none"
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
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 bg-bg text-fg rounded-lg hover:bg-opacity-80 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 bg-accent text-white rounded-lg hover:bg-opacity-90 hover:shadow-lg active:scale-95 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Invoice'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
