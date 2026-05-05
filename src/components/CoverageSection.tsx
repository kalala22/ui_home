export default function CoverageSection() {
  const features = [
    'Unlimited mileage within SF',
    'Airport pickup & drop-off',
    '24/7 roadside assistance',
    'Flexible swap options',
  ]

  return (
    <section id="coverage" className="py-20 px-6 bg-kinto-dark relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-kinto-dark via-kinto-purple/30 to-kinto-dark" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-kinto-light/70 mb-4">
              Coverage Area
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              We've got SF covered
            </h2>
            <p className="text-base text-white/60 mb-8 leading-relaxed max-w-md">
              Our service covers the entire San Francisco Bay Area. Pick up and 
              drop off your car at any of our convenient locations.
            </p>

            {/* Feature list */}
            <ul className="space-y-4 mb-8">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-kinto-light/20 flex items-center justify-center flex-shrink-0">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2.5 6l2.5 2.5 4.5-4.5"
                        stroke="#6C63FF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="text-sm text-white/80">{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="#pricing"
              className="inline-flex items-center px-6 py-3 rounded-full bg-white text-kinto-dark text-sm font-semibold no-underline btn-glow"
            >
              View all locations
            </a>
          </div>

          {/* Right - Map placeholder */}
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-kinto-purple/20 img-placeholder overflow-hidden border border-white/10">
              {/* Map placeholder content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-4 opacity-30">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="text-white/30 text-sm font-medium">Map Preview</span>
                </div>
              </div>

              {/* Decorative dots for map feel */}
              <div className="absolute top-1/4 left-1/3 w-3 h-3 rounded-full bg-kinto-light/40 animate-pulse" />
              <div className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full bg-kinto-light/60 animate-pulse" style={{ animationDelay: '0.5s' }} />
              <div className="absolute top-1/3 right-1/4 w-2.5 h-2.5 rounded-full bg-kinto-light/30 animate-pulse" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-kinto-light/50 animate-pulse" style={{ animationDelay: '1.5s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
