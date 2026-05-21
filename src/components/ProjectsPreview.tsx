import { Link } from '@tanstack/react-router'

const featuredProjects = [
  {
    title: 'Leptis Hypermarket Ajman',
    category: 'Retail',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=700&q=80',
    size: 'large',
  },
  {
    title: 'Spice Village Restaurant',
    category: 'Hospitality',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80',
    size: 'small',
  },
  {
    title: 'Leptis Fresh Al Marjan',
    category: 'Fresh Market',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80',
    size: 'small',
  },
  {
    title: 'Mecalo Logistics Hub',
    category: 'Logistics',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=700&q=80',
    size: 'large',
  },
]

export default function ProjectsPreview() {
  return (
    <section className="section-py bg-white">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="section-label mb-5">Our Portfolio</div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f2e62]">
              Projects That Define<br />
              Our Excellence
            </h2>
          </div>
          <Link to="/projects" className="btn-outline text-[#194a9a] border-[#194a9a] whitespace-nowrap">
            View All Projects →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Large feature project */}
          <div className="lg:col-span-2 project-card card-hover rounded-2xl overflow-hidden h-72 md:h-80 relative">
            <img
              src={featuredProjects[0].image}
              alt={featuredProjects[0].title}
              className="w-full h-full object-cover"
            />
            <div className="project-overlay rounded-2xl">
              <div className="text-white">
                <span className="px-2 py-1 bg-white/15 rounded text-xs font-medium mb-2 inline-block">
                  {featuredProjects[0].category}
                </span>
                <h3 className="font-bold text-lg">{featuredProjects[0].title}</h3>
              </div>
            </div>
          </div>

          {/* Stack right */}
          <div className="flex flex-col gap-5">
            {featuredProjects.slice(1, 3).map(p => (
              <div key={p.title} className="project-card card-hover rounded-xl overflow-hidden h-36 relative flex-1">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
                <div className="project-overlay rounded-xl">
                  <div className="text-white">
                    <span className="text-xs text-white/70">{p.category}</span>
                    <h3 className="font-bold text-sm">{p.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Full-width bottom */}
          <div className="md:col-span-2 lg:col-span-3 project-card card-hover rounded-2xl overflow-hidden h-48 relative">
            <img
              src={featuredProjects[3].image}
              alt={featuredProjects[3].title}
              className="w-full h-full object-cover"
            />
            <div className="project-overlay rounded-2xl">
              <div className="text-white">
                <span className="px-2 py-1 bg-white/15 rounded text-xs font-medium mb-2 inline-block">
                  {featuredProjects[3].category}
                </span>
                <h3 className="font-bold text-xl">{featuredProjects[3].title}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
