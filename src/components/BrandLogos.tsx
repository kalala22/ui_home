export default function BrandLogos() {
  const brands = ['Toyota', 'BMW', 'Mercedes', 'Honda', 'Audi']

  return (
    <section className="py-10 px-6 border-t border-b border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-8 overflow-x-auto">
          {brands.map((brand) => (
            <div
              key={brand}
              className="flex-shrink-0 flex items-center gap-3 opacity-40 hover:opacity-70 transition-opacity cursor-pointer"
            >
              {/* Placeholder logo circle */}
              <div className="w-10 h-10 rounded-full bg-gray-300 img-placeholder">
                <span className="text-xs text-gray-500 font-medium">
                  {brand.charAt(0)}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-500 hidden sm:block">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
