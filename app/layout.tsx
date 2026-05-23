import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Deadstock Alerter — Predict Shopify Deadstock Before It Happens',
  description: 'Analyzes sales velocity and seasonality to alert when inventory will become unsellable deadstock. Save money, reduce waste, stay lean.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9aad674f-440d-4791-a50a-2891a5979ace"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
