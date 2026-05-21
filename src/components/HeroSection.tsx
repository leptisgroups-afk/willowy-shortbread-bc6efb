import { Link } from '@tanstack/react-router'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=1920&q=85')",
        }}
      />

      {/* Gradient Overlay */}
      <div className="hero-gradient absolute inset-0" />
      <div className="hero-particles absolute inset-0" />

      {/* Animated background shapes */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/3 w-64 h-64 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #e30613 0%, transparent 70%)' }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-10 py-40 pt-48">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-[#e30613] rounded-full" style={{ animation: 'pulse-ring 2s ease infinite' }} />
            <span className="text-white/90 text-xs font-semibold tracking-widest uppercase">UAE's Trusted Multi-Sector Enterprise</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-7 animate-fade-up delay-100">
            Advancing Growth<br />
            <span className="relative">
              Through
              <span style={{ color: '#d4a843' }}> Innovative</span>
            </span>
            <br />
            <span className="text-white/80">& Trusted Solutions</span>
          </h1>

          {/* Subtitle */}
          <p className="text-white/65 text-lg md:text-xl max-w-2xl leading-relaxed mb-10 animate-fade-up delay-200">
            Leptis Groups operates across logistics, trading, hypermarkets, fresh markets, and hospitality — delivering quality and reliability since 2016.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-16 animate-fade-up delay-300">
            <Link to="/offers" className="btn-primary text-base px-8 py-4">
              Explore Our Services →
            </Link>
            <Link to="/about" className="btn-outline text-base px-8 py-4">
              Learn About Us
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-8 animate-fade-up delay-400">
            {[
              { value: '2016', label: 'Year Founded' },
              { value: '100+', label: 'Professionals' },
              { value: '6', label: 'Business Sectors' },
              { value: 'UAE', label: 'Nationwide' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-white/50 text-xs font-medium tracking-wider uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-float">
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-white/60 rounded-full" style={{ animation: 'float 1.5s ease-in-out infinite' }} />
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 80L1440 80L1440 20C1080 80 360 0 0 60Z" fill="white" fillOpacity="0.97"/>
        </svg>
      </div>
    </section>
  )
}
