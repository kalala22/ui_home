export default function RentalProcess() {
  const steps = [
    {
      number: '01',
      title: 'Text us',
      description:
        'Send us a quick text with your preferred car type, pickup location, and dates. Our team will handle the rest.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      number: '02',
      title: "We'll show",
      description:
        "We'll deliver your selected car right to your doorstep. Quick walkthrough, keys handed over, and you're good to go.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
          <path d="M16 8h4l3 3v5h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'You can stop',
      description:
        'No long-term commitment. Pause or cancel your subscription anytime with just 30 days notice. It\'s that simple.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12h8M12 8v8" />
        </svg>
      ),
    },
  ]

  return (
    <section id="how-it-works" className="py-20 px-6 bg-kinto-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="max-w-lg mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-kinto-dark mb-4 leading-tight">
            Simple and
            <br />
            handy rental
            <br />
            process
          </h2>
          {/* Progress dots */}
          <div className="flex items-center gap-2 mt-6">
            <div className="w-8 h-2 rounded-full bg-kinto-dark transition-all" />
            <div className="w-2 h-2 rounded-full bg-gray-300 transition-all" />
            <div className="w-2 h-2 rounded-full bg-gray-300 transition-all" />
          </div>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl p-8 card-lift"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-kinto-bg flex items-center justify-center text-kinto-dark mb-6">
                {step.icon}
              </div>

              {/* Step number */}
              <span className="text-xs font-semibold text-kinto-purple uppercase tracking-widest mb-3 block">
                Step {step.number}
              </span>

              {/* Title */}
              <h3 className="text-xl font-bold text-kinto-dark mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-kinto-muted leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
