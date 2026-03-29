import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — Velocity Forge Finds',
  description: 'Privacy policy for Velocity Forge Finds.',
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0F0F19]">
      <div className="max-w-3xl mx-auto px-4 py-20">
        <a href="/" className="text-[#00C8FF] text-sm hover:underline mb-8 inline-block">← Back to Home</a>
        <h1 className="text-3xl font-bold text-white mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-gray-400 leading-relaxed">
          <p>
            <strong className="text-white">Effective Date:</strong> March 2026
          </p>
          <h2 className="text-xl font-semibold text-white pt-4">Information We Collect</h2>
          <p>
            Velocity Forge Finds does not collect personal information directly. We do not require
            account creation, and we do not store any user data on our servers.
          </p>
          <h2 className="text-xl font-semibold text-white pt-4">Third-Party Services</h2>
          <p>
            This website contains affiliate links to Amazon.com. When you click these links, you will
            be redirected to Amazon, which has its own privacy policy. We encourage you to review
            Amazon&apos;s privacy policy for information on how they handle your data.
          </p>
          <p>
            We use Vercel Analytics to understand general website traffic patterns. This service
            collects anonymous, aggregated data and does not track individual users.
          </p>
          <h2 className="text-xl font-semibold text-white pt-4">Cookies</h2>
          <p>
            We do not set cookies directly. However, third-party services (such as Amazon affiliate
            tracking) may set cookies when you click affiliate links. These cookies are governed by
            the respective third party&apos;s cookie and privacy policies.
          </p>
          <h2 className="text-xl font-semibold text-white pt-4">Contact</h2>
          <p>
            If you have questions about this privacy policy, you can reach us at
            mudcrabwarrior@gmail.com.
          </p>
          <p className="text-gray-500 text-sm">
            Last updated: March 2026
          </p>
        </div>
      </div>
    </main>
  )
}
