const testimonials = [
  {
    name: 'Ahmed Al-Rashidi',
    role: 'Supply Chain Director',
    company: 'Gulf Trading Co.',
    quote: 'Leptis Logistics handled our most complex freight requirements with precision and professionalism. Their team is responsive, reliable, and truly understands our business needs.',
    rating: 5,
    avatar: 'AR',
    color: '#194a9a',
  },
  {
    name: 'Priya Sharma',
    role: 'Operations Manager',
    company: 'FoodFirst UAE',
    quote: 'Leptis Fresh has been our go-to supplier for quality produce. Consistent freshness, timely delivery, and excellent customer service — they deliver on every promise.',
    rating: 5,
    avatar: 'PS',
    color: '#1a9a52',
  },
  {
    name: 'Mohammed Al-Farsi',
    role: 'Retail Director',
    company: 'Northern Emirates Corp.',
    quote: 'The Leptis Hypermarket in Ajman has transformed our community\'s shopping experience. Premium products at competitive prices — their model works brilliantly.',
    rating: 5,
    avatar: 'MF',
    color: '#e30613',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[#d4a843]">★</span>
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section className="section-py bg-white">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <div className="section-label mx-auto mb-5">Client Feedback</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2e62] mb-4">
            What Our Partners Say
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Trusted by businesses and customers across the UAE for quality, reliability, and service.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`testimonial-card animate-fade-up`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <Stars count={t.rating} />
              <p className="text-gray-600 leading-relaxed my-5 text-sm">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-100">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-[#0f2e62] text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
