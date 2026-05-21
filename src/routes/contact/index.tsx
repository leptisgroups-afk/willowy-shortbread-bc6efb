import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact/')({
  component: ContactPage,
})

const offices = [
  {
    city: 'Dubai',
    address: 'Jebel Ali Free Zone, Dubai, UAE',
    phone: '+971 4 XXX XXXX',
    email: 'dubai@leptisgroups.com',
  },
  {
    city: 'Ajman',
    address: 'Industrial Area, Ajman, UAE',
    phone: '+971 6 XXX XXXX',
    email: 'ajman@leptisgroups.com',
  },
  {
    city: 'Ras Al Khaimah',
    address: 'Al Marjan Island, RAK, UAE',
    phone: '+971 7 XXX XXXX',
    email: 'rak@leptisgroups.com',
  },
]

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-[#0f2e62] overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative z-10 container mx-auto px-6 lg:px-10 text-center">
          <div className="section-label mx-auto mb-6" style={{ color: 'rgba(255,255,255,0.85)', borderColor: 'rgba(255,255,255,0.2)' }}>
            Get In Touch
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-5">
            Let's Start a<br />
            <span style={{ color: '#d4a843' }}>Conversation</span>
          </h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto">
            Whether you have a business inquiry, need a consultation, or want to explore partnerships — we're here to help.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 50L1440 50L1440 0C1200 50 240 50 0 0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section-py bg-white">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <div className="animate-slide-left">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0f2e62] mb-2">Send Us a Message</h2>
              <p className="text-gray-500 mb-8">We typically respond within 24 business hours.</p>
              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#0f2e62] mb-2">First Name</label>
                    <input type="text" placeholder="John" className="form-input-light" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f2e62] mb-2">Last Name</label>
                    <input type="text" placeholder="Doe" className="form-input-light" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0f2e62] mb-2">Email Address</label>
                  <input type="email" placeholder="john@company.com" className="form-input-light" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0f2e62] mb-2">Phone Number</label>
                  <input type="tel" placeholder="+971 XX XXX XXXX" className="form-input-light" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0f2e62] mb-2">Service of Interest</label>
                  <select className="form-input-light">
                    <option value="">Select a service...</option>
                    <option>Logistics & Freight</option>
                    <option>Trading & Exports</option>
                    <option>Retail & Hypermarkets</option>
                    <option>Fresh Markets</option>
                    <option>Food & Hospitality</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0f2e62] mb-2">Message</label>
                  <textarea
                    placeholder="Tell us about your requirements..."
                    rows={5}
                    className="form-input-light resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message →
                </button>
              </form>
            </div>

            {/* Info */}
            <div className="animate-slide-right">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0f2e62] mb-2">Our Offices</h2>
              <p className="text-gray-500 mb-8">Visit us at one of our locations across the UAE.</p>

              <div className="space-y-6 mb-10">
                {offices.map(o => (
                  <div key={o.city} className="p-6 rounded-xl border border-[#e8eeff] bg-[#f8faff] card-hover">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-[#194a9a] flex items-center justify-center text-white text-sm font-bold">
                        {o.city[0]}
                      </div>
                      <h3 className="font-bold text-[#0f2e62]">{o.city}</h3>
                    </div>
                    <div className="space-y-1.5 text-sm text-gray-500">
                      <p>📍 {o.address}</p>
                      <p>📞 {o.phone}</p>
                      <p>✉️ {o.email}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="p-6 rounded-xl bg-[#194a9a] text-white">
                <h3 className="font-bold mb-3">Follow Leptis Groups</h3>
                <p className="text-white/65 text-sm mb-4">Stay updated with our latest news and projects.</p>
                <div className="flex gap-3">
                  {[
                    { name: 'LinkedIn', icon: '💼' },
                    { name: 'Instagram', icon: '📸' },
                    { name: 'Facebook', icon: '👥' },
                    { name: 'Twitter', icon: '🐦' },
                  ].map(s => (
                    <button
                      key={s.name}
                      className="w-10 h-10 glass rounded-lg flex items-center justify-center text-sm hover:bg-white/20 transition-all"
                      title={s.name}
                    >
                      {s.icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
