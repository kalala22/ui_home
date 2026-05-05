export default function CitiesSection() {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-kinto-dark img-placeholder overflow-hidden">
              <div className="absolute inset-0 flex flex-col items-start justify-end p-8">
                {/* Mock UI overlay like the mockup shows */}
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 w-full max-w-sm shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-kinto-dark img-placeholder">
                      <span className="text-xs text-white">K</span>
                    </div>
                    <div>
                      <div className="h-2.5 w-24 bg-gray-200 rounded-full" />
                      <div className="h-2 w-16 bg-gray-100 rounded-full mt-1.5" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-2 w-full bg-kinto-light/20 rounded-full" />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <div className="px-3 py-1.5 bg-kinto-dark rounded-full">
                      <span className="text-[10px] text-white font-medium">Reserve</span>
                    </div>
                    <div className="px-3 py-1.5 bg-gray-100 rounded-full">
                      <span className="text-[10px] text-gray-500 font-medium">Details</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="lg:pl-8">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-kinto-purple mb-4">
              Our Mission
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-kinto-dark mb-6 leading-tight">
              Let's make cities better
            </h2>
            <p className="text-base text-kinto-muted mb-4 leading-relaxed">
              We're on a mission to reduce car ownership in cities. Our flexible 
              car subscription service gives you all the benefits of having a car 
              without the hassle of owning one.
            </p>
            <p className="text-base text-kinto-muted mb-8 leading-relaxed">
              With Kinto, you get access to a fleet of well-maintained vehicles, 
              insurance, maintenance, and roadside assistance — all included in 
              one simple monthly payment.
            </p>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 text-sm font-semibold text-kinto-dark hover:text-kinto-purple transition-colors no-underline group"
            >
              Learn more about us
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transform group-hover:translate-x-1 transition-transform"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
