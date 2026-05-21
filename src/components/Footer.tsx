import { Link } from '@tanstack/react-router'

const footerLinks = {
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Projects', to: '/projects' },
    { label: 'Careers', to: '/careers' },
    { label: 'Contact', to: '/contact' },
  ],
  Services: [
    { label: 'Logistics & Freight', to: '/offers' },
    { label: 'Trading & Exports', to: '/offers' },
    { label: 'Retail & Hypermarkets', to: '/offers' },
    { label: 'Fresh Markets', to: '/offers' },
    { label: 'Food & Hospitality', to: '/offers' },
  ],
}

const socials = [
  { name: 'LinkedIn', icon: '💼' },
  { name: 'Instagram', icon: '📸' },
  { name: 'Facebook', icon: '👥' },
  { name: 'Twitter', icon: '🐦' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0a1f48] text-white">
      {/* Main footer */}
      <div className="container mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#194a9a] rounded-xl flex items-center justify-center text-white font-black text-lg">
                L
              </div>
              <div>
                <div className="text-base font-black tracking-wide text-white">LEPTIS</div>
                <div className="text-[10px] font-semibold tracking-[0.25em] text-white/40 uppercase">Groups</div>
              </div>
            </Link>
            <p className="text-white/55 text-sm leading-relaxed mb-6">
              Founded in 2016 in the UAE, Leptis Groups has evolved into a multi-sector enterprise covering logistics, trading, retail, and hospitality.
            </p>
            {/* Socials */}
            <div className="flex gap-2">
              {socials.map(s => (
                <button
                  key={s.name}
                  title={s.name}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm transition-all hover:bg-white/15"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-bold tracking-widest uppercase text-white/40 mb-5">{group}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.to as any}
                      className="text-sm text-white/65 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white/40 mb-5">Newsletter</h4>
            <p className="text-white/55 text-sm mb-4 leading-relaxed">
              Stay updated on Leptis news, new offerings, and industry insights.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="form-input text-sm flex-1 min-w-0"
              />
              <button className="btn-primary px-4 py-2 text-sm flex-shrink-0">→</button>
            </div>

            {/* Contact quick */}
            <div className="mt-6 space-y-2">
              <p className="text-white/45 text-xs">✉️ info@leptisgroups.com</p>
              <p className="text-white/45 text-xs">📞 +971 XX XXX XXXX</p>
              <p className="text-white/45 text-xs">📍 Dubai, UAE</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/08">
        <div className="container mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-xs">
            © {new Date().getFullYear()} Leptis Groups LLC. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Use', 'Cookies'].map(item => (
              <button key={item} className="text-white/35 text-xs hover:text-white/60 transition-colors">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
