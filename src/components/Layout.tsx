import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { footerExpertiseLinks } from '../data/content';

interface LayoutProps {
  children: ReactNode;
}

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Services', to: '/services' },
  { label: 'Our Properties', to: '/properties' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-sand bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
          <Link
            to="/"
            className="flex items-center focus:outline-none"
            aria-label="MONTERRA REALTY Home"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src="/images/monterra-logo.png"
              alt="MONTERRA REALTY"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-forest after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-forest'
                      : 'text-charcoal-muted hover:text-forest'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Header Action */}
          <div className="hidden items-center gap-4 md:flex">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid"
            >
              Talk to Our Team
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-sand p-2 text-forest transition-colors hover:bg-sand-soft md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-sand bg-ivory px-5 pb-6 pt-4 md:hidden">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                      isActive ? 'bg-sand-soft text-forest' : 'text-charcoal hover:bg-sand-soft/60'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-5 border-t border-sand pt-4">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-semibold tracking-wider uppercase text-ivory"
              >
                Schedule a Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-charcoal-muted">
                <MapPin className="h-3.5 w-3.5 text-sage-deep" />
                {siteConfig.headquarters} • Karjat &amp; Pali
              </p>
            </div>
          </div>
        )}
      </header>

      {/* Main Route Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Footer (Section 10 Specification) */}
      <footer className="border-t border-forest-mid bg-forest text-ivory">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand Summary */}
            <div className="lg:col-span-5">
              <Link to="/" className="inline-block">
                <img
                  src="/images/monterra-logo-light.png"
                  alt="MONTERRA REALTY"
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <p className="mt-5 font-serif text-2xl font-normal tracking-wide text-sand-soft">
                {siteConfig.tagline}
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/80">
                A Mumbai-based real estate company specialising in agricultural land, farmhouse
                development and second homes around Karjat, Pali and nearby destinations.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-ivory/15 pt-5 text-xs text-ivory/75">
                <span>HQ: {siteConfig.headquarters}</span>
                <span>Focus: {siteConfig.primaryLocations}</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="sm:col-span-1 lg:col-span-3 lg:pl-8">
              <h2 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-sand">
                Quick Links
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ivory/85">
                {navLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-sand"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Expertise */}
            <div className="lg:col-span-4">
              <h2 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-sand">
                Our Expertise
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-ivory/85 sm:grid-cols-2 lg:grid-cols-1">
                {footerExpertiseLinks.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className="transition-colors hover:text-sand">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-7 text-xs text-ivory/65 sm:flex-row sm:items-center">
            <p>© {siteConfig.copyrightYear} MONTERRA REALTY. All Rights Reserved.</p>
            <p>
              Agricultural land &amp; countryside properties subject to applicable ownership and land-use regulations.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
