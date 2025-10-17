'use client'

import { Award, TrendingUp, CheckCircle } from 'lucide-react'

export function ReputationCard({ detailed = false }: { detailed?: boolean }) {
  const score = 850
  const maxScore = 1000
  const percentage = (score / maxScore) * 100

  return (
    <div className="bg-surface rounded-lg p-6 border border-[var(--color-border)] hover:border-accent transition-all duration-200" role="region" aria-label="Reputation score">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-lg bg-accent bg-opacity-20 flex items-center justify-center">
          <Award className="w-7 h-7 text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Reputation Score</h3>
          <p className="text-sm text-[var(--color-muted)]">Gold Payer Status</p>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-3xl font-bold">{score}</span>
          <span className="text-sm text-[var(--color-muted)]">/ {maxScore}</span>
        </div>
        <div className="w-full h-3 bg-bg rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent to-success transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {detailed && (
        <div className="space-y-4" role="list" aria-label="Reputation details">
          <div className="flex items-center justify-between p-3 bg-bg rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-sm">On-time Payments</span>
            </div>
            <span className="font-semibold">98%</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-bg rounded-lg">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-accent" />
              <span className="text-sm">Payment Streak</span>
            </div>
            <span className="font-semibold">45 days</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-bg rounded-lg">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-warning" />
              <span className="text-sm">Total Transactions</span>
            </div>
            <span className="font-semibold">127</span>
          </div>
        </div>
      )}
    </div>
  )
}
