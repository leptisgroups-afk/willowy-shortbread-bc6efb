import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/offers/')({
  component: OffersPage,
})

const services = [
  {
    icon: '🚢',
    title: 'Logistics & Freight',
    subtitle: 'Global Supply Chain Solutions',
    desc: 'End-to-end logistics services including sea freight, air freight, land transportation, customs clearance, and supply chain management.',
    features: ['Sea & Air Freight', 'Customs Clearance', 'Warehousing & Distribution', 'Last-Mile Delivery', 'Supply Chain Consulting'],
    color: '#194a9a',
  },
  {
    icon: '📦',
    title: 'Trading & Exports',
    subtitle: 'Regional & International Trade',
    desc: 'We facilitate the export and import of a wide range of commodities including foodstuff, consumer goods, building materials, and industrial products.',
    features: ['Commodity Trading', 'Import & Export', 'Trade Finance', 'Market Entry Strategy', 'Supplier Sourcing'],
    color: '#e30613',
  },
  {
    icon: '🛒',
    title: 'Retail & Hypermarkets',
    subtitle: 'Premium Shopping Experiences',
    desc: 'Leptis operates hypermarkets and retail centers that offer premium products across food, electronics, apparel, and household categories.',
    features: ['Hypermarket Operations', 'Retail Store Management', 'Category Management', 'Loyalty Programs', 'E-commerce Integration'],
    color: '#1a9a52',
  },
  {
    icon: '🥦',
    title: 'Fresh Markets',
    subtitle: 'Quality Fresh Produce',
    desc: 'Leptis Fresh brings quality fruits, vegetables, organic produce, and specialty foods to consumers who value freshness and nutrition.',
    features: ['Fresh Produce', 'Organic Products', 'Cold Chain Logistics', 'Farm-to-Shelf', 'Health & Wellness'],
    color: '#d4a843',
  },
  {
    icon: '🍽️',
    title: 'Food & Hospitality',
    subtitle: 'Culinary & Dining Concepts',
    desc: 'From restaurants to catering services, Leptis delivers memorable dining experiences rooted in authentic flavors and warm hospitality.',
    features: ['Restaurant Operations', 'Catering Services', 'Menu Development', 'Event Dining', 'Food Consulting'],
    color: '#7c3aed',
  },
  {
    icon: '🏗️',
    title: 'Projects & Development',
    subtitle: 'Commercial Infrastructure',
    desc: 'Leptis undertakes commercial development projects including shopping complexes, logistics facilities, and mixed-use developments.',
    features: ['Commercial Development', 'Project Management', 'Facility Management', 'Fit-out & Renovation', 'Real Estate Consulting'],
    color: '#0891b2',
  },
]

export default function OffersPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 bg-[#0f2e62] overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="relative z-10 container mx-auto px-6 lg:px-10 text-center">
          <div className="section-label mx-auto mb-6" style={{ color: 'rgba(255,255,255,0.85)', borderColor: 'rgba(255,255,255,0.2)' }}>
            What We Offer
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
            Comprehensive Solutions<br />
            <span style={{ color: '#d4a843' }}>Across Every Sector</span>
          </h1>
          <p className="text-white/65 text-lg max-w-2xl mx-auto leading-relaxed">
            Six core business verticals, one unified vision: delivering quality and trust at every touchpoint.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 50L1440 50L1440 0C1200 50 240 50 0 0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Services */}
      <section className="section-py bg-white">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div
                key={s.title}
                className={`service-card animate-fade-up`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-5"
                  style={{ background: `${s.color}15`, border: `1px solid ${s.color}20` }}
                >
                  {s.icon}
                </div>
                <div className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: s.color }}>{s.subtitle}</div>
                <h3 className="text-xl font-bold text-[#0f2e62] mb-3">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>
                <ul className="space-y-2">
                  {s.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${s.color}12`, color: s.color }}>
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-py bg-[#f8faff]">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="section-label mx-auto mb-5">Why Leptis Groups</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2e62]">
              The Leptis Advantage
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🏆', title: '8+ Years Experience', desc: 'Proven track record since 2016' },
              { icon: '🌍', title: 'UAE-Wide Coverage', desc: 'Operations across all seven emirates' },
              { icon: '👥', title: '100+ Professionals', desc: 'Dedicated team of industry experts' },
              { icon: '🤝', title: 'Trusted Partnerships', desc: 'Long-term relationships built on integrity' },
            ].map((item) => (
              <div key={item.title} className="stat-card text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="font-bold text-[#0f2e62] mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #0f2e62 0%, #194a9a 100%)' }}>
        <div className="container mx-auto px-6 lg:px-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5">
            Consult the Services You Need
          </h2>
          <p className="text-white/65 text-lg mb-8 max-w-xl mx-auto">
            Our experts are ready to tailor solutions to your unique requirements.
          </p>
          <Link to="/contact" className="btn-primary">Request a Consultation</Link>
        </div>
      </section>
    </div>
  )
}
