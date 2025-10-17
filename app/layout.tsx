import type { Metadata } from 'next'
import { Providers } from './providers'
import { ErrorBoundary } from './components/ErrorBoundary'
import './globals.css'

export const metadata: Metadata = {
  title: 'RxInvoice - On-chain Invoice Management',
  description: 'Secure, transparent invoice and payment management for pharmacies on Base',
  icons: {
    icon: '/icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ErrorBoundary>
          <Providers>{children}</Providers>
        </ErrorBoundary>
      </body>
    </html>
  )
}
