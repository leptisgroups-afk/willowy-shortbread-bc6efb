const brands = [
  { name: 'Leptis Hypermarket', initial: 'LH' },
  { name: 'Leptis Fresh', initial: 'LF' },
  { name: 'Mecalo Logistics', initial: 'ML' },
  { name: 'Spice Village', initial: 'SV' },
  { name: 'Leptis Trading', initial: 'LT' },
  { name: 'Leptis Shopping', initial: 'LS' },
  { name: 'Leptis Exports', initial: 'LE' },
  { name: 'Leptis Freight', initial: 'LFr' },
]

const colors = [
  '#194a9a', '#e30613', '#1a9a52', '#d4a843', '#7c3aed',
  '#0891b2', '#194a9a', '#e30613',
]

export default function OurBrands() {
  const doubled = [...brands, ...brands]

  return (
    <section className="py-16 bg-[#f8faff]">
      <div className="container mx-auto px-6 lg:px-10 text-center mb-10">
        <div className="section-label mx-auto mb-4">Our Brands</div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0f2e62]">
          The Leptis Family of Brands
        </h2>
      </div>

      <div className="brands-wrapper">
        <div className="flex animate-scroll-brands gap-8 px-8" style={{ width: 'max-content' }}>
          {doubled.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex items-center gap-3 bg-white rounded-xl px-6 py-4 shadow-sm border border-[#e8eeff] whitespace-nowrap hover:shadow-md transition-shadow"
              style={{ minWidth: '200px' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                style={{ background: colors[i % colors.length] }}
              >
                {brand.initial}
              </div>
              <span className="text-[#0f2e62] font-semibold text-sm">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
