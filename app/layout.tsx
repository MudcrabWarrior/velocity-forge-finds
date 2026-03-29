import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Velocity Forge Finds — Top Trending Products Curated Daily',
  description: 'Discover the best trending products on Amazon, curated daily by Velocity Forge. Top-rated items across home, kitchen, tech, fitness, beauty, and more.',
  keywords: 'best amazon products, trending products, top rated products, product reviews, amazon finds, best sellers',
  openGraph: {
    title: 'Velocity Forge Finds — Top Trending Products Curated Daily',
    description: 'Discover the best trending products on Amazon, curated daily.',
    type: 'website',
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
        {children}
        <Analytics />
      </body>
    </html>
  )
}
