export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-kinto-dark pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <span className="text-xl font-bold text-white tracking-tight">kinto</span>
            <p className="text-sm text-white/40 mt-3 max-w-xs leading-relaxed">
              Your car subscription service in San Francisco. Drive without the hassle.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">Product</h4>
            <ul className="space-y-2.5">
              <li><a href="#how-it-works" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">How it works</a></li>
              <li><a href="#pricing" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">Pricing</a></li>
              <li><a href="#coverage" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">Coverage</a></li>
              <li><a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">Fleet</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              <li><a href="#about" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">About</a></li>
              <li><a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">Careers</a></li>
              <li><a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">Blog</a></li>
              <li><a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">Press</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">Terms</a></li>
              <li><a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">Privacy</a></li>
              <li><a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors no-underline">Cookies</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">&copy; {year} Kinto. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/30 hover:text-white/60 transition-colors" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor"><path d="M12.6 1h2.2L10 6.48 15.64 15h-4.41L7.78 9.82 3.23 15H1l5.14-5.84L.72 1h4.52l3.12 4.73L12.6 1zm-.77 12.67h1.22L4.57 2.26H3.26l8.57 11.41z" /></svg>
            </a>
            <a href="#" className="text-white/30 hover:text-white/60 transition-colors" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>
            </a>
            <a href="#" className="text-white/30 hover:text-white/60 transition-colors" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
