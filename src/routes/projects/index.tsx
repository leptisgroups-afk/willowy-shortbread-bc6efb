import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/projects/')({
  component: ProjectsPage,
})

const projects = [
  {
    id: 1,
    title: 'Leptis Shopping Center AI Hmarah',
    category: 'Retail',
    location: 'Al Hmarah, UAE',
    year: '2022',
    desc: 'A state-of-the-art shopping complex featuring premium retail outlets, food courts, and entertainment zones — delivering a world-class shopping experience.',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=600&q=80',
    tags: ['Retail', 'Commercial', 'Mixed-Use'],
  },
  {
    id: 2,
    title: 'Leptis Hypermarket Ajman',
    category: 'Hypermarket',
    location: 'Ajman, UAE',
    year: '2021',
    desc: 'A full-scale hypermarket offering everything from fresh produce to electronics, serving thousands of daily customers across Ajman.',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&q=80',
    tags: ['Hypermarket', 'Retail', 'FMCG'],
  },
  {
    id: 3,
    title: 'Spice Village Restaurant',
    category: 'Hospitality',
    location: 'Dubai, UAE',
    year: '2023',
    desc: 'An authentic dining experience celebrating diverse culinary traditions, featuring aromatic spices and recipes from across the subcontinent.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
    tags: ['F&B', 'Restaurant', 'Hospitality'],
  },
  {
    id: 4,
    title: 'Leptis Fresh Al Marjan',
    category: 'Fresh Market',
    location: 'Al Marjan Island, RAK',
    year: '2022',
    desc: 'A premium fresh supermarket concept dedicated to high-quality fruits, vegetables, and organic produce for health-conscious consumers.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80',
    tags: ['Fresh Produce', 'Supermarket', 'Organic'],
  },
  {
    id: 5,
    title: 'Mecalo Logistics Hub',
    category: 'Logistics',
    location: 'Jebel Ali, Dubai',
    year: '2020',
    desc: 'A cutting-edge logistics and freight hub offering warehouse management, customs clearance, and last-mile delivery solutions.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
    tags: ['Logistics', 'Freight', 'Warehousing'],
  },
  {
    id: 6,
    title: 'Leptis Trading Center',
    category: 'Trading',
    location: 'Sharjah, UAE',
    year: '2019',
    desc: 'A centralized trading operations hub managing import/export of commodities including foodstuff, consumer goods, and industrial products.',
    image: 'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=600&q=80',
    tags: ['Trading', 'Export', 'Import'],
  },
]

const categories = ['All', 'Retail', 'Hypermarket', 'Hospitality', 'Fresh Market', 'Logistics', 'Trading']

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 bg-[#0f2e62] overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative z-10 container mx-auto px-6 lg:px-10 text-center">
          <div className="section-label mx-auto mb-6" style={{ color: 'rgba(255,255,255,0.85)', borderColor: 'rgba(255,255,255,0.2)' }}>
            Our Portfolio
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
            Projects That Define<br />
            <span style={{ color: '#d4a843' }}>Our Excellence</span>
          </h1>
          <p className="text-white/65 text-lg max-w-2xl mx-auto leading-relaxed">
            From retail landmarks to logistics hubs — each project reflects our commitment to quality and innovation.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 50L1440 50L1440 0C1200 50 240 50 0 0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-py bg-white">
        <div className="container mx-auto px-6 lg:px-10">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  i === 0
                    ? 'bg-[#194a9a] text-white shadow-lg'
                    : 'bg-[#f0f4ff] text-[#194a9a] hover:bg-[#194a9a] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <div
                key={p.id}
                className={`project-card card-hover animate-fade-up`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-56 object-cover"
                  />
                  <div className="project-overlay">
                    <div className="text-white">
                      <div className="flex gap-2 mb-2">
                        {p.tags.map(t => (
                          <span key={t} className="px-2 py-1 bg-white/15 rounded text-xs font-medium">{t}</span>
                        ))}
                      </div>
                      <h3 className="font-bold text-base">{p.title}</h3>
                    </div>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-[#194a9a] text-white text-xs font-bold rounded-full">
                      {p.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 border border-t-0 rounded-b-xl border-[#e8eeff]">
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                    <span>📍 {p.location}</span>
                    <span>•</span>
                    <span>🗓 {p.year}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0f2e62] mb-2">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#f8faff]">
        <div className="container mx-auto px-6 lg:px-10 text-center">
          <h2 className="font-display text-3xl font-bold text-[#0f2e62] mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-gray-500 mb-8 max-w-lg mx-auto">
            Let's discuss how Leptis Groups can bring your vision to life.
          </p>
          <Link to="/contact" className="btn-blue">Start a Conversation</Link>
        </div>
      </section>
    </div>
  )
}
