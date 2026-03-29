import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About — Velocity Forge Finds',
  description: 'About Velocity Forge Finds — your daily source for trending Amazon products.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0F0F19]">
      <div className="max-w-3xl mx-auto px-4 py-20">
        <a href="/" className="text-[#00C8FF] text-sm hover:underline mb-8 inline-block">← Back to Home</a>
        <h1 className="text-3xl font-bold text-white mb-8">About Velocity Forge Finds</h1>
        <div className="space-y-6 text-gray-400 leading-relaxed">
          <p>
            <strong className="text-white">Velocity Forge Finds</strong> is your daily source for
            the best trending products on Amazon. We curate top-rated, best-selling items across
            categories like home and kitchen, tech, fitness, beauty, and more.
          </p>
          <p>
            Every product we feature meets our quality standards: a minimum 4-star rating, hundreds
            of verified customer reviews, and Prime-eligible shipping. We believe great products
            should be easy to discover.
          </p>
          <p>
            Our recommendations are also shared on Pinterest, where we publish daily pins featuring
            trending finds across all categories. Follow us there for a curated feed of the best
            Amazon has to offer.
          </p>
          <h2 className="text-xl font-semibold text-white pt-4">Part of Velocity Forge AI</h2>
          <p>
            Velocity Forge Finds is a project by Velocity Forge AI, a suite of AI-powered tools
            designed to help people create faster, think smarter, and scale higher.
          </p>
          <p>
            Check out our other tools:
          </p>
          <ul className="space-y-2 pl-4">
            <li><a href="https://cover-letter-ai-one.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#00C8FF] hover:underline">AI Cover Letter Generator</a> — Create tailored cover letters in seconds</li>
            <li><a href="https://pitch-deck-ai-nine.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#00C8FF] hover:underline">AI Pitch Deck Generator</a> — Professional investor decks powered by AI</li>
            <li><a href="https://content-calendar-ai-delta.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#00C8FF] hover:underline">AI Content Calendar</a> — 30-day social media content plans</li>
            <li><a href="https://website-roaster-ai-jade.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#00C8FF] hover:underline">AI Website Roaster</a> — Get your website brutally roasted by AI</li>
            <li><a href="https://business-name-ai.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#00C8FF] hover:underline">AI Business Name Generator</a> — Find the perfect name for your business</li>
          </ul>
          <h2 className="text-xl font-semibold text-white pt-4">Contact</h2>
          <p>
            Questions or feedback? Reach out at <a href="mailto:mudcrabwarrior@gmail.com" className="text-[#00C8FF] hover:underline">mudcrabwarrior@gmail.com</a>.
          </p>
        </div>
      </div>
    </main>
  )
}
