const categories = [
  {
    name: 'Home & Kitchen',
    emoji: '🏠',
    description: 'Smart home essentials, kitchen gadgets, and organization solutions that make daily life easier.',
    slug: 'home-kitchen',
  },
  {
    name: 'Tech & Electronics',
    emoji: '💻',
    description: 'Top-rated gadgets, accessories, and smart devices trending right now.',
    slug: 'tech-electronics',
  },
  {
    name: 'Health & Wellness',
    emoji: '💪',
    description: 'Fitness gear, supplements, and wellness products people are loving.',
    slug: 'health-wellness',
  },
  {
    name: 'Beauty & Personal Care',
    emoji: '✨',
    description: 'Skincare, haircare, and beauty tools with thousands of 5-star reviews.',
    slug: 'beauty',
  },
  {
    name: 'Kitchen Gadgets',
    emoji: '🍳',
    description: 'Clever kitchen tools and appliances that actually make cooking fun.',
    slug: 'kitchen-gadgets',
  },
  {
    name: 'Pet Supplies',
    emoji: '🐾',
    description: 'Best-selling products for dogs, cats, and all your furry friends.',
    slug: 'pet-supplies',
  },
  {
    name: 'Office & Productivity',
    emoji: '📐',
    description: 'Desk accessories, organizers, and tools to upgrade your workspace.',
    slug: 'office',
  },
  {
    name: 'Outdoor & Garden',
    emoji: '🌿',
    description: 'Outdoor living essentials, garden tools, and adventure gear.',
    slug: 'outdoor-garden',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0F0F19]">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00C8FF]/5 via-transparent to-transparent" />
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C8FF]/10 border border-[#00C8FF]/20 text-[#00C8FF] text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-[#00C8FF] animate-pulse" />
            Updated Daily
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Trending Products,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C8FF] to-[#0088CC]">
              Curated Daily
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            We discover the best-selling, top-rated products on Amazon so you don&apos;t have to.
            Handpicked finds across every category, refreshed every day.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.slice(0, 4).map((cat) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="px-5 py-2.5 rounded-lg bg-[#1A1A2E] border border-[#252540] text-gray-300 hover:border-[#00C8FF]/50 hover:text-white transition-all text-sm"
              >
                {cat.emoji} {cat.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.slug}
              id={cat.slug}
              className="group p-6 rounded-xl bg-[#1A1A2E]/80 border border-[#252540] hover:border-[#00C8FF]/30 transition-all cursor-pointer"
            >
              <div className="text-3xl mb-3">{cat.emoji}</div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#00C8FF] transition-colors">
                {cat.name}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">{cat.description}</p>
              <div className="mt-4 text-xs text-[#00C8FF] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Coming soon →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About / Trust Section */}
      <section className="max-w-4xl mx-auto px-4 pb-20">
        <div className="p-8 rounded-2xl bg-[#1A1A2E]/60 border border-[#252540]">
          <h2 className="text-xl font-bold text-white mb-4">About Velocity Forge Finds</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            We curate the best products trending on Amazon every day. Our picks are based on real customer ratings,
            sales velocity, and value for money. Whether you&apos;re looking for clever kitchen gadgets, the latest tech,
            or fitness gear that actually works — we&apos;ve got you covered.
          </p>
          <p className="text-gray-400 leading-relaxed mb-4">
            Every product we feature has been vetted for quality: minimum 4-star ratings, hundreds of verified reviews,
            and Prime-eligible shipping. We do the research so you can shop with confidence.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed">
            <strong>Affiliate Disclosure:</strong> As an Amazon Associate, I earn from qualifying purchases.
            This means if you click on a product link and make a purchase, I may receive a small commission
            at no extra cost to you. This helps support the site and allows us to continue curating the best finds.
          </p>
        </div>
      </section>

      {/* Follow Us on Pinterest */}
      <section className="max-w-4xl mx-auto px-4 pb-20 text-center">
        <h2 className="text-xl font-bold text-white mb-3">Follow Us on Pinterest</h2>
        <p className="text-gray-400 mb-6">
          Get daily product recommendations delivered straight to your Pinterest feed.
        </p>
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-[#E60023]/10 border border-[#E60023]/30 text-[#E60023]">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
          </svg>
          <span className="font-medium">Pinterest coming soon</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#252540] py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Velocity Forge Finds. All rights reserved.
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="/about" className="hover:text-gray-300 transition-colors">About</a>
              <a href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
              <a href="/disclosure" className="hover:text-gray-300 transition-colors">Affiliate Disclosure</a>
            </div>
            <div className="text-gray-600 text-xs">
              A Velocity Forge AI project
            </div>
          </div>
          <p className="text-center text-gray-600 text-xs mt-6">
            As an Amazon Associate, I earn from qualifying purchases.
          </p>
        </div>
      </footer>
    </main>
  );
}
