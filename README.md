# RxInvoice - On-chain Invoice Management

A Base Mini App for secure, transparent invoice and payment management for pharmacies.

## Features

- 🧾 **On-chain Invoice Issuance** - Create and track invoices on Base blockchain
- 💰 **Automated Payment Reconciliation** - Instant payment matching and status updates
- ⭐ **Reputation Scores** - Build trust through verifiable payment history
- 💬 **Farcaster Integration** - Native notifications and social features

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Ethereum L2)
- **Wallet**: OnchainKit (Coinbase Wallet, WalletConnect)
- **Social**: Farcaster Mini App SDK
- **Styling**: Tailwind CSS with BASE theme
- **TypeScript**: Full type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com)

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/          # React components
│   ├── InvoiceList.tsx
│   ├── PaymentList.tsx
│   ├── ReputationCard.tsx
│   └── CreateInvoiceModal.tsx
├── layout.tsx          # Root layout with providers
├── page.tsx            # Main app page
├── providers.tsx       # OnchainKit + React Query providers
└── globals.css         # Global styles with BASE theme

public/
└── .well-known/
    └── farcaster.json  # Farcaster Mini App manifest
```

## Smart Contracts

The app interacts with two main smart contracts on Base:

1. **Invoice Contract** - Manages invoice creation, status updates, and payment tracking
2. **Reputation Contract** - Calculates and stores reputation scores based on payment history

## Farcaster Integration

- **Notifications**: Payment reminders, invoice status updates
- **Frames**: Invoice summaries, reputation badges
- **Social Sharing**: Share payment confirmations and achievements

## BASE Theme

The app uses the BASE theme with:
- Dark blue background (#0f1419)
- Base blue accents (#0052ff)
- Rounded borders and smooth animations
- Mobile-first responsive design

## License

MIT
