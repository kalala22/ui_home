export default function HeroSection() {
  return (
    <section className="relative bg-white pt-16 pb-20 px-6 overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-kinto-bg rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3" />

      <div className="relative max-w-7xl mx-auto">
        <div className="max-w-2xl">
          {/* Main headline */}
          <h1 className="text-5xl md:text-7xl font-bold text-kinto-dark leading-[1.1] mb-6 tracking-tight">
            Just drive.
            <br />
            We'll do the rest.
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-kinto-muted mb-8 max-w-md leading-relaxed">
            Your car subscription service in San Francisco.
            No commitment, no hassle.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#pricing"
              className="inline-flex items-center px-7 py-3.5 rounded-full bg-kinto-dark text-white text-sm font-semibold no-underline btn-glow"
            >
              Get started
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center px-7 py-3.5 rounded-full border-2 border-gray-200 text-kinto-dark text-sm font-semibold no-underline hover:border-kinto-dark transition-colors"
            >
              Learn more
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
