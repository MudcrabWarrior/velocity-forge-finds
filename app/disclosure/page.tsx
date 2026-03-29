import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Affiliate Disclosure — Velocity Forge Finds',
  description: 'Affiliate disclosure for Velocity Forge Finds.',
}

export default function DisclosurePage() {
  return (
    <main className="min-h-screen bg-[#0F0F19]">
      <div className="max-w-3xl mx-auto px-4 py-20">
        <a href="/" className="text-[#00C8FF] text-sm hover:underline mb-8 inline-block">← Back to Home</a>
        <h1 className="text-3xl font-bold text-white mb-8">Affiliate Disclosure</h1>
        <div className="space-y-6 text-gray-400 leading-relaxed">
          <p>
            <strong className="text-white">Velocity Forge Finds</strong> is a participant in the
            Amazon Services LLC Associates Program, an affiliate advertising program designed to
            provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
          </p>
          <p>
            As an Amazon Associate, I earn from qualifying purchases. This means that when you click
            on product links on this website and make a purchase on Amazon, I may receive a small
            commission at no additional cost to you.
          </p>
          <p>
            The commission I earn helps support this website and allows me to continue curating and
            recommending products. I only recommend products that I believe provide value and have
            strong customer reviews and ratings.
          </p>
          <p>
            Product prices and availability are accurate as of the date/time indicated and are subject
            to change. Any price and availability information displayed on Amazon at the time of
            purchase will apply to the purchase of the product.
          </p>
          <p>
            All product reviews and recommendations on this site are based on publicly available
            information including customer ratings, review counts, sales rankings, and product
            specifications. I strive to provide accurate and helpful information to assist you in
            making informed purchasing decisions.
          </p>
          <p className="text-gray-500 text-sm">
            Last updated: March 2026
          </p>
        </div>
      </div>
    </main>
  )
}
