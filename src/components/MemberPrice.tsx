export default function MemberPrice() {
  return (
    <section className="py-20 px-6 bg-kinto-bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-kinto-purple mb-4">Members Only</span>
            <h2 className="text-3xl md:text-4xl font-bold text-kinto-dark mb-6 leading-tight">
              Always Drive at
              <br />
              Member Price
            </h2>
            <p className="text-base text-kinto-muted mb-8 leading-relaxed max-w-md">
              As a Kinto member, you get exclusive pricing on all vehicles. Lock in your rate and never worry about price increases. Your membership grows with you.
            </p>
            <a href="#pricing" className="inline-flex items-center px-6 py-3 rounded-full bg-kinto-dark text-white text-sm font-semibold no-underline btn-glow">
              Become a member
            </a>
          </div>

          {/* Right - Image grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-2xl bg-gray-300 img-placeholder col-span-1">
              <span className="text-gray-400 text-sm">Image</span>
            </div>
            <div className="space-y-4">
              <div className="aspect-[4/3] rounded-2xl bg-gray-300 img-placeholder">
                <span className="text-gray-400 text-sm">Image</span>
              </div>
              <div className="aspect-[4/3] rounded-2xl bg-gray-300 img-placeholder">
                <span className="text-gray-400 text-sm">Image</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
