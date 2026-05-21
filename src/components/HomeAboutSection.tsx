import { Link } from '@tanstack/react-router'

export default function HomeAboutSection() {
  const highlights = [
    'Quality products and services across every sector',
    'Over 100+ dedicated professionals UAE-wide',
    'Founded on trust, driven by continuous innovation',
  ]

  return (
    <section className="section-py bg-white">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative order-2 lg:order-1 animate-slide-left">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700&q=80"
                alt="Leptis Groups team at work"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,46,98,0.3) 0%, transparent 60%)' }} />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 glass-dark rounded-xl p-5 text-white max-w-[220px] hidden sm:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 bg-[#e30613] rounded-lg flex items-center justify-center text-sm">🏆</div>
                <span className="text-sm font-bold">Industry Leader</span>
              </div>
              <p className="text-white/65 text-xs leading-relaxed">Trusted multi-sector enterprise since 2016</p>
            </div>

            {/* Years badge */}
            <div className="absolute -top-5 -left-5 w-20 h-20 bg-[#194a9a] rounded-2xl flex flex-col items-center justify-center text-white shadow-xl hidden sm:flex">
              <div className="text-2xl font-black">8+</div>
              <div className="text-[10px] font-semibold tracking-wider">YEARS</div>
            </div>
          </div>

          {/* Text side */}
          <div className="order-1 lg:order-2 animate-slide-right">
            <div className="section-label mb-5">Who We Are</div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f2e62] mb-6 leading-tight">
              Delivering Quality,<br />
              Trust, and{' '}
              <span style={{ color: '#194a9a' }}>Modern</span>{' '}
              <span className="gradient-text">Convenience</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-5">
              Founded in 2016 in the UAE, Leptis Groups has evolved from a focused logistics operation into a multi-sector enterprise spanning retail, fresh markets, trading, hospitality, and freight.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Our growth is rooted in a simple conviction: every business we operate must deliver genuine value to the people we serve. That standard has shaped every decision from day one.
            </p>

            {/* Checklist */}
            <div className="space-y-4 mb-10">
              {highlights.map(h => (
                <div key={h} className="check-item">
                  <div className="check-icon">✓</div>
                  <p className="text-gray-600 text-sm leading-relaxed">{h}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/about" className="btn-blue">Discover Our Story →</Link>
              <Link to="/contact" className="btn-outline" style={{ color: '#194a9a', borderColor: '#194a9a' }}>Get in Touch</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
