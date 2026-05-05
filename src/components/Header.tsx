import { Link } from '@tanstack/react-router'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-kinto-dark tracking-tight no-underline">
          kinto
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="text-sm font-medium text-kinto-muted hover:text-kinto-dark transition-colors no-underline"
          >
            How it works
          </Link>
          <Link
            to="/about"
            className="text-sm font-medium text-kinto-muted hover:text-kinto-dark transition-colors no-underline"
          >
            Pricing
          </Link>
          <a
            href="#coverage"
            className="text-sm font-medium text-kinto-muted hover:text-kinto-dark transition-colors no-underline"
          >
            Coverage
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-kinto-muted hover:text-kinto-dark transition-colors no-underline"
          >
            About
          </a>
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-3">
          <a
            href="#pricing"
            className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full bg-kinto-dark text-white text-sm font-medium no-underline btn-glow"
          >
            Get started
          </a>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-kinto-dark" aria-label="Open menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  )
}
