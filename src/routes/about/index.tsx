import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/about/')({
  component: AboutPage,
})

const milestones = [
  { year: '2016', title: 'Founded in UAE', desc: 'Leptis Groups established in the United Arab Emirates with a focus on logistics and trading.' },
  { year: '2017', title: 'Logistics Expansion', desc: 'Expanded freight operations across GCC countries, building partnerships with major shipping lines.' },
  { year: '2019', title: 'Retail Launch', desc: 'Opened first Leptis Hypermarket, introducing premium retail experiences to UAE residents.' },
  { year: '2021', title: 'Fresh Markets', desc: 'Launched Leptis Fresh Supermarkets, bringing quality fresh produce closer to communities.' },
  { year: '2023', title: 'Hospitality Entry', desc: 'Entered the food & hospitality sector with Spice Village Restaurant and dining concepts.' },
  { year: '2024', title: 'Regional Leader', desc: 'Recognized as one of UAE\'s fastest-growing multi-sector enterprises with 100+ employees.' },
]

const values = [
  { icon: '🎯', title: 'Mission', desc: 'To advance growth across sectors through trusted, innovative, and reliable solutions that create lasting value for communities and stakeholders.' },
  { icon: '🔭', title: 'Vision', desc: 'To be the most trusted multi-sector enterprise in the MENA region, setting standards for quality, service, and sustainable business practices.' },
  { icon: '⭐', title: 'Values', desc: 'Integrity, innovation, customer focus, and continuous improvement form the foundation of everything we do at Leptis Groups.' },
]

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden bg-[#0f2e62]">
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,46,98,0.98) 0%, rgba(25,74,154,0.85) 60%, rgba(25,74,154,0.4) 100%)' }} />
        <div className="relative z-10 container mx-auto px-6 lg:px-10 py-24">
          <div className="max-w-3xl animate-fade-up">
            <div className="section-label mb-6 text-white border-white/20" style={{ color: 'rgba(255,255,255,0.9)' }}>
              About Us
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Building Legacies<br />
              <span style={{ color: '#d4a843' }}>Across Industries</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl leading-relaxed">
              Since 2016, Leptis Groups has grown from a focused logistics firm into a diversified multi-sector enterprise shaping commerce and communities across the UAE.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/contact" className="btn-primary">Get in Touch</Link>
              <Link to="/projects" className="btn-outline">Our Projects</Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 0C1200 60 240 60 0 0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-py bg-white">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-left">
              <div className="section-label mb-5">Our Story</div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2e62] mb-6 leading-tight">
                From Vision to a<br />
                <span className="gradient-text">Multi-Sector Enterprise</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-5">
                Leptis Groups was founded in 2016 in the United Arab Emirates with a singular vision: to create a business that delivers quality, trust, and modern convenience across multiple sectors.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                What began as a logistics and freight operation quickly evolved. Recognizing opportunities in the UAE's dynamic economy, we expanded into trading, exports, hypermarkets, fresh supermarkets, and hospitality — each venture built on the same principles that defined our founding.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Today, with over 100+ employees and operations spanning the UAE, Leptis Groups stands as a testament to what strategic growth and unwavering commitment to excellence can achieve.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[['100+', 'Employees'], ['8+', 'Years'], ['5+', 'Sectors']].map(([num, label]) => (
                  <div key={label} className="text-center p-4 rounded-xl bg-[#f0f4ff]">
                    <div className="text-2xl font-black text-[#194a9a] mb-1">{num}</div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative animate-slide-right">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                  alt="Leptis Groups team"
                  className="w-full h-[460px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 glass-dark rounded-xl p-6 text-white max-w-[200px]">
                <div className="text-3xl font-black mb-1">2016</div>
                <div className="text-sm text-white/70">Founded in UAE</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-py bg-[#f8faff]">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="section-label mx-auto mb-5">Our Foundation</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2e62]">
              What Drives Us
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={v.title} className={`service-card animate-fade-up delay-${(i + 1) * 100}`}>
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-xl font-bold text-[#0f2e62] mb-3">{v.title}</h3>
                <p className="text-gray-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-py bg-white">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="section-label mx-auto mb-5">Our Journey</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2e62]">
              Milestones That Shaped Us
            </h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <div key={m.year} className="timeline-item animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="timeline-dot" />
                <div className="bg-[#f8faff] rounded-xl p-6 border border-[#e8eeff]">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-[#194a9a] text-white text-xs font-bold rounded-full">{m.year}</span>
                    <h3 className="text-lg font-bold text-[#0f2e62]">{m.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#194a9a] relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-20" />
        <div className="relative z-10 container mx-auto px-6 lg:px-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5">
            Ready to Partner With Us?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Whether you need logistics, retail solutions, or business consultations — Leptis Groups is here.
          </p>
          <Link to="/contact" className="btn-primary">Contact Our Team</Link>
        </div>
      </section>
    </div>
  )
}
