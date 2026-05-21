import { Link } from '@tanstack/react-router'

const teamGroups = [
  {
    name: 'Leptis Group Operations',
    role: 'Core Business Division',
    focus: 'Retail, Trading & Logistics',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80',
    stat: '100+ Staff',
    color: '#194a9a',
  },
  {
    name: 'Leptis Fresh Team',
    role: 'Fresh Markets Division',
    focus: 'Quality Produce & Supermarkets',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80',
    stat: '3 Locations',
    color: '#1a9a52',
  },
  {
    name: 'Logistics & Freight',
    role: 'Supply Chain Division',
    focus: 'GCC Freight Operations',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500&q=80',
    stat: 'GCC Coverage',
    color: '#e30613',
  },
]

export default function OurTeam() {
  return (
    <section className="section-py bg-[#f8faff]">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="animate-slide-left">
            <div className="section-label mb-5">Our Team</div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f2e62] mb-6 leading-tight">
              The People Behind<br />
              <span className="gradient-text">Leptis' Success</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-5">
              Leptis Groups is powered by a diverse team of over 100 professionals who share a passion for excellence and a commitment to delivering the best for our customers.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              From logistics coordinators to retail managers, our winning teams across divisions work with dedication and pride to make Leptis a trusted name throughout the UAE.
            </p>

            <div className="grid grid-cols-3 gap-5 mb-10">
              {[
                { num: '100+', label: 'Employees' },
                { num: '6', label: 'Divisions' },
                { num: 'UAE', label: 'Nationwide' },
              ].map(s => (
                <div key={s.label} className="text-center p-5 bg-white rounded-xl border border-[#e8eeff] shadow-sm">
                  <div className="text-2xl font-black text-[#194a9a] mb-1">{s.num}</div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>

            <Link to="/careers" className="btn-blue">Join Our Team →</Link>
          </div>

          {/* Right: Team Cards */}
          <div className="grid gap-5 animate-slide-right">
            {teamGroups.map((team, i) => (
              <div
                key={team.name}
                className={`relative rounded-xl overflow-hidden h-40 card-hover animate-fade-up`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <img
                  src={team.image}
                  alt={team.name}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(to right, ${team.color}dd 30%, ${team.color}60 60%, transparent 100%)` }}
                />
                <div className="absolute inset-0 flex items-center px-6">
                  <div className="flex-1 text-white">
                    <div className="text-xs font-semibold tracking-widest uppercase text-white/65 mb-1">{team.role}</div>
                    <h3 className="font-bold text-lg mb-1">{team.name}</h3>
                    <p className="text-white/75 text-xs">{team.focus}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="glass rounded-lg px-4 py-2 text-white text-center">
                      <div className="font-black text-sm">{team.stat}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
