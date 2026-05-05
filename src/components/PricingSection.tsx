import { useState } from 'react'

const plans = [
  {
    name: 'FastPass',
    price: 155,
    features: ['Economy vehicles', '500 miles/month', 'Basic insurance', 'Standard maintenance', 'Email support'],
    highlighted: false,
  },
  {
    name: 'Berkeley',
    price: 215,
    features: ['Mid-size & SUV options', 'Unlimited mileage', 'Full insurance', 'Priority maintenance', '24/7 support', 'Vehicle swap 1x/month'],
    highlighted: true,
    label: 'Popular',
  },
  {
    name: 'Treasury',
    price: 389,
    features: ['Premium & luxury vehicles', 'Unlimited mileage', 'Premium insurance', 'Concierge maintenance', 'Dedicated manager', 'Unlimited swaps'],
    highlighted: false,
  },
]

export default function PricingSection() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-kinto-dark mb-4">Monthly plans for less than a parking space.</h2>
          <p className="text-base text-kinto-muted max-w-2xl mx-auto">Choose a plan that fits your lifestyle. No hidden fees, no long-term commitments.</p>
          <div className="flex items-center justify-center gap-3 mt-8">
            <button onClick={() => setAnnual(false)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${!annual ? 'bg-kinto-dark text-white' : 'bg-gray-100 text-kinto-muted'}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${annual ? 'bg-kinto-dark text-white' : 'bg-gray-100 text-kinto-muted'}`}>Annual</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div key={plan.name} className={`relative rounded-2xl p-8 card-lift ${plan.highlighted ? 'bg-kinto-dark text-white pricing-highlight' : 'bg-white border border-gray-200'}`}>
              {plan.label && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-kinto-light text-white text-xs font-semibold">{plan.label}</span>
                </div>
              )}
              <h3 className={`text-lg font-semibold mb-2 ${plan.highlighted ? 'text-white' : 'text-kinto-dark'}`}>{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className={`text-4xl font-bold ${plan.highlighted ? 'text-white' : 'text-kinto-dark'}`}>${annual ? Math.round(plan.price * 0.8) : plan.price}</span>
                <span className={`text-sm ${plan.highlighted ? 'text-white/60' : 'text-kinto-muted'}`}>/mo</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-0.5"><path d="M4 8l3 3 5-5" stroke={plan.highlighted ? '#6C63FF' : '#2D2B55'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span className={`text-sm ${plan.highlighted ? 'text-white/80' : 'text-kinto-muted'}`}>{f}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-full text-sm font-semibold transition-all ${plan.highlighted ? 'bg-white text-kinto-dark hover:bg-gray-100' : 'bg-kinto-dark text-white hover:bg-kinto-purple'}`}>Choose {plan.name}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
