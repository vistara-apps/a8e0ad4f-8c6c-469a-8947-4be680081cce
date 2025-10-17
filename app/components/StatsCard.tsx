'use client'

import { LucideIcon } from 'lucide-react'
import { ReactNode } from 'react'

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  color?: 'success' | 'warning' | 'accent' | 'danger'
  subtitle?: string
}

export function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  color = 'accent',
  subtitle 
}: StatsCardProps) {
  const getColorClasses = () => {
    switch (color) {
      case 'success':
        return 'bg-success bg-opacity-20 text-success'
      case 'warning':
        return 'bg-warning bg-opacity-20 text-warning'
      case 'danger':
        return 'bg-danger bg-opacity-20 text-danger'
      default:
        return 'bg-accent bg-opacity-20 text-accent'
    }
  }

  return (
    <div className="bg-surface rounded-lg p-6 border border-[var(--color-border)] hover:border-accent hover:shadow-card transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses()}`}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <div className={`text-sm font-medium ${trend.isPositive ? 'text-success' : 'text-danger'}`}>
            {trend.isPositive ? '+' : ''}{trend.value}%
          </div>
        )}
      </div>
      <div>
        <p className="text-sm text-[var(--color-muted)] mb-1">{title}</p>
        <p className="text-2xl font-bold mb-1">{value}</p>
        {subtitle && (
          <p className="text-xs text-[var(--color-muted)]">{subtitle}</p>
        )}
      </div>
    </div>
  )
}
