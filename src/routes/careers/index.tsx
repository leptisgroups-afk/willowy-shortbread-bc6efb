import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/careers/')({
  component: CareersPage,
})

const openings = [
  {
    title: 'Logistics Coordinator',
    dept: 'Logistics & Freight',
    type: 'Full-Time',
    location: 'Dubai, UAE',
    desc: 'Coordinate freight movements, manage shipment documentation, and liaise with carriers and customs authorities.',
    skills: ['Freight Management', 'Documentation', 'MS Office', 'Communication'],
  },
  {
    title: 'Retail Store Manager',
    dept: 'Retail & Hypermarkets',
    type: 'Full-Time',
    location: 'Ajman, UAE',
    desc: 'Lead store operations, manage staff, ensure product availability, and deliver excellent customer experiences.',
    skills: ['Retail Operations', 'Team Leadership', 'Inventory Management', 'Customer Service'],
  },
  {
    title: 'Digital Marketing Specialist',
    dept: 'Marketing',
    type: 'Full-Time',
    location: 'Dubai, UAE',
    desc: 'Drive digital presence across social platforms, manage campaigns, and grow brand awareness for Leptis brands.',
    skills: ['Social Media', 'SEO/SEM', 'Content Creation', 'Analytics'],
  },
  {
    title: 'Warehouse Operations Supervisor',
    dept: 'Logistics & Freight',
    type: 'Full-Time',
    location: 'Jebel Ali, Dubai',
    desc: 'Oversee daily warehouse operations, manage teams, ensure safe storage practices, and optimize inventory flow.',
    skills: ['Warehouse Management', 'Team Supervision', 'Safety Compliance', 'WMS Software'],
  },
  {
    title: 'Fresh Produce Category Manager',
    dept: 'Fresh Markets',
    type: 'Full-Time',
    location: 'RAK, UAE',
    desc: 'Source and manage fresh produce categories, build supplier relationships, and ensure product quality standards.',
    skills: ['Category Management', 'Supplier Relations', 'Quality Control', 'Negotiation'],
  },
  {
    title: 'Restaurant Shift Supervisor',
    dept: 'Food & Hospitality',
    type: 'Full-Time',
    location: 'Dubai, UAE',
    desc: 'Supervise restaurant service operations, train staff, maintain quality standards, and ensure guest satisfaction.',
    skills: ['Hospitality', 'Team Training', 'Service Standards', 'Problem Solving'],
  },
]

const perks = [
  { icon: '💊', title: 'Health Insurance', desc: 'Comprehensive medical coverage for you and dependents' },
  { icon: '📈', title: 'Career Growth', desc: 'Clear advancement paths and continuous learning opportunities' },
  { icon: '🌍', title: 'Multicultural Team', desc: 'Work with diverse colleagues from across the world' },
  { icon: '🏖️', title: 'Annual Leave', desc: 'Generous leave policy with paid vacation days' },
  { icon: '🎓', title: 'Training & Development', desc: 'Sponsored certifications and skill-building programs' },
  { icon: '🏢', title: 'Modern Workplace', desc: 'Contemporary offices and facilities across UAE' },
]

export default function CareersPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 bg-[#0f2e62] overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,46,98,0.97) 0%, rgba(25,74,154,0.8) 100%)' }} />
        <div className="relative z-10 container mx-auto px-6 lg:px-10 text-center">
          <div className="section-label mx-auto mb-6" style={{ color: 'rgba(255,255,255,0.85)', borderColor: 'rgba(255,255,255,0.2)' }}>
            Join Our Team
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
            Build Your Career<br />
            <span style={{ color: '#d4a843' }}>With Leptis Groups</span>
          </h1>
          <p className="text-white/65 text-lg max-w-2xl mx-auto leading-relaxed">
            We're looking for talented individuals who are passionate about delivering excellence across logistics, retail, hospitality, and beyond.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 50L1440 50L1440 0C1200 50 240 50 0 0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Culture */}
      <section className="section-py bg-white">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="section-label mb-5">Our Culture</div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2e62] mb-6">
                Where People<br />
                <span className="gradient-text">Thrive and Grow</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-5">
                At Leptis Groups, we believe our people are our greatest asset. We foster a culture of collaboration, continuous learning, and recognition — where every team member's contribution matters.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                With operations spanning multiple sectors, we offer rare opportunities to cross-train, advance quickly, and work on projects that genuinely shape people's everyday lives across the UAE.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Collaborative', 'Innovative', 'Diverse', 'Growth-Oriented'].map(tag => (
                  <span key={tag} className="feature-tag">{tag}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {perks.map((p, i) => (
                <div key={p.title} className={`p-5 rounded-xl border border-[#e8eeff] bg-[#f8faff] card-hover animate-fade-up delay-${(i % 4 + 1) * 100}`}>
                  <div className="text-2xl mb-2">{p.icon}</div>
                  <h4 className="font-bold text-[#0f2e62] text-sm mb-1">{p.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="section-py bg-[#f8faff]">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="section-label mx-auto mb-5">Open Positions</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2e62]">
              Current Opportunities
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {openings.map((job, i) => (
              <div
                key={job.title}
                className={`bg-white rounded-2xl border border-[#e8eeff] p-7 card-hover animate-fade-up`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#0f2e62]">{job.title}</h3>
                    <p className="text-sm text-[#194a9a] font-medium">{job.dept}</p>
                  </div>
                  <span className="px-3 py-1 bg-[#194a9a] text-white text-xs font-bold rounded-full whitespace-nowrap">{job.type}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                  <span>📍 {job.location}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{job.desc}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {job.skills.map(s => (
                    <span key={s} className="feature-tag text-xs">{s}</span>
                  ))}
                </div>
                <Link to="/contact" className="btn-blue text-sm py-2.5 px-5">Apply Now →</Link>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center p-10 rounded-2xl bg-white border border-[#e8eeff]">
            <h3 className="text-xl font-bold text-[#0f2e62] mb-3">Don't see your role?</h3>
            <p className="text-gray-500 mb-6">Send us your CV and we'll keep it on file for future opportunities.</p>
            <Link to="/contact" className="btn-primary">Send Your CV</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
