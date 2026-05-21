import { Link } from '@tanstack/react-router'

export default function ConsultSection() {
  const highlights = [
    { icon: '⚡', text: 'Fast & Reliable Delivery' },
    { icon: '💰', text: 'Competitive Pricing' },
    { icon: '🌍', text: 'UAE-Wide Coverage' },
    { icon: '🤝', text: 'Dedicated Support Team' },
  ]

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #0f2e62 0%, #194a9a 60%, #1e3f8a 100%)' }}
      />
      <div className="absolute inset-0 bg-grid opacity-10" />

      {/* Decorative glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #e30613 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />

      <div className="relative z-10 container mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative hidden lg:block">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=600&q=80"
                alt="Logistics consultation"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 rounded-2xl" style={{ background: 'linear-gradient(135deg, rgba(25,74,154,0.6) 0%, transparent 60%)' }} />
            </div>
            {/* Stat overlay */}
            <div className="absolute bottom-6 left-6 right-6 glass rounded-xl p-5 text-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#e30613] rounded-xl flex items-center justify-center text-xl flex-shrink-0">🚀</div>
                <div>
                  <div className="font-bold text-lg">Fast & Reliable</div>
                  <div className="text-white/65 text-sm">Logistics solutions tailored for your business</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="text-white">
            <div className="section-label mb-6" style={{ color: 'rgba(255,255,255,0.85)', background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.15)' }}>
              Expert Consultation
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5 leading-tight">
              Consult the Services{' '}
              <span style={{ color: '#d4a843' }}>You Need Now!</span>
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-8">
              Our logistics experts offer fast, reliable, and cost-effective delivery solutions tailored to your business. From freight to retail strategy — we have the expertise.
            </p>

            {/* Feature grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {highlights.map(h => (
                <div key={h.text} className="flex items-center gap-3 glass rounded-xl px-4 py-3">
                  <span className="text-xl">{h.icon}</span>
                  <span className="text-sm font-semibold text-white/90">{h.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary text-base px-8 py-4">
                Contact Us Now →
              </Link>
              <Link to="/offers" className="btn-outline text-base px-8 py-4">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
