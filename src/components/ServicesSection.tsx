import { Link } from '@tanstack/react-router'

const services = [
  {
    icon: '🚢',
    title: 'Logistics & Freight',
    desc: 'End-to-end freight management, customs clearance, warehousing, and supply chain solutions across GCC.',
    link: '/offers',
    color: '#194a9a',
  },
  {
    icon: '📦',
    title: 'Trading & Exports',
    desc: 'Regional and international trading of commodities, consumer goods, foodstuff, and industrial products.',
    link: '/offers',
    color: '#e30613',
  },
  {
    icon: '🛒',
    title: 'Retail & Hypermarkets',
    desc: 'World-class hypermarket experiences offering premium products across thousands of categories.',
    link: '/offers',
    color: '#1a9a52',
  },
  {
    icon: '🥦',
    title: 'Fresh Markets',
    desc: 'Quality fresh produce, organic items, and specialty foods delivered with farm-fresh standards.',
    link: '/offers',
    color: '#d4a843',
  },
  {
    icon: '🍽️',
    title: 'Food & Hospitality',
    desc: 'Authentic dining experiences and catering services celebrating diverse culinary traditions.',
    link: '/offers',
    color: '#7c3aed',
  },
  {
    icon: '🏗️',
    title: 'Projects & Development',
    desc: 'Commercial infrastructure development including shopping complexes and logistics facilities.',
    link: '/projects',
    color: '#0891b2',
  },
]

export default function ServicesSection() {
  return (
    <section className="section-py bg-[#f8faff] bg-pattern">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <div className="section-label mx-auto mb-5">What We Do</div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f2e62] mb-4">
            Six Pillars of Excellence
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Each business vertical is designed to serve distinct markets while sharing the same commitment to quality and trust.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`service-card animate-fade-up`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div
                className="icon-box mb-5 text-white text-2xl"
                style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}cc)` }}
              >
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-[#0f2e62] mb-3">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{s.desc}</p>
              <Link
                to={s.link as any}
                className="text-sm font-bold inline-flex items-center gap-2 transition-colors"
                style={{ color: s.color }}
              >
                Learn More
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/offers" className="btn-blue px-10">View All Services</Link>
        </div>
      </div>
    </section>
  )
}
