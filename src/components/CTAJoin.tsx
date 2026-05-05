export default function CTAJoin() {
  return (
    <section className="py-20 px-6 bg-kinto-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-kinto-dark via-kinto-purple/20 to-kinto-dark" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-kinto-light/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-kinto-purple/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Join instantly with $0 down
          <br />
          and get your car right now.
        </h2>
        <p className="text-base text-white/50 mb-8 max-w-lg mx-auto">
          No credit check. No deposit. Start driving today with our hassle-free subscription.
        </p>
        <a href="#pricing" className="inline-flex items-center px-8 py-4 rounded-full bg-white text-kinto-dark text-sm font-semibold no-underline btn-glow">
          Get started now
        </a>
      </div>
    </section>
  )
}
