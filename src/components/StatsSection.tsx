export default function StatsSection() {
  const stats = [
    { value: '2016', label: 'Year Established', icon: '🏛️', desc: 'UAE-founded enterprise' },
    { value: '100+', label: 'Team Members', icon: '👥', desc: 'Skilled professionals' },
    { value: '6', label: 'Business Sectors', icon: '🏢', desc: 'Diverse operations' },
    { value: '5+', label: 'Project Landmarks', icon: '🏆', desc: 'Across the UAE' },
  ]

  return (
    <section className="py-16 bg-white relative z-10 -mt-12">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`stat-card animate-fade-up`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-black text-[#194a9a] mb-1">{stat.value}</div>
              <div className="font-bold text-[#0f2e62] text-sm mb-1">{stat.label}</div>
              <div className="text-gray-400 text-xs">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
