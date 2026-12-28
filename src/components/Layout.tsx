import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, MapPin, Menu, MessageCircle, X } from 'lucide-react';
import { footerExpertiseLinks } from '../data/content';
import { siteConfig } from '../data/siteConfig';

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
  const [scrolledPastFold, setScrolledPastFold] = useState(false);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  const isContactPage = pathname.replace(/\/+$/, '') === '/contact';
  const headerCta = isContactPage
    ? { label: 'Explore Properties', to: '/properties' }
    : { label: 'Talk to Our Team', to: '/contact#enquiry-form' };
  const mobileCta = isContactPage
    ? { label: 'Explore Properties', to: '/properties' }
    : { label: 'Talk to Our Team', to: '/contact#enquiry-form' };

  useEffect(() => {
    const onScroll = () => setScrolledPastFold(window.scrollY > 220);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;

    if (mobileOpen) {
      if (!dialog.open) dialog.showModal();
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    } else if (dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  // Close drawer automatically if user switches to desktop breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const whatsappDirectUrl = siteConfig.whatsappDigits
    ? `https://wa.me/${siteConfig.whatsappDigits}?text=${encodeURIComponent(
        'Hello MONTERRA REALTY team, I would like to learn more about agricultural land, farmhouses, or second homes in Karjat & Pali.',
      )}`
    : '/contact';

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
      {/* Skip to Main Content (Accessibility) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:tracking-wider focus:uppercase focus:text-ivory focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Top Header */}
      <header className="site-header sticky top-0 z-50 border-b border-sand bg-sand-soft/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
          <Link
            to="/"
            viewTransition
            className="flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
            aria-label="MONTERRA REALTY Home"
            onClick={() => setMobileOpen(false)}
          >
            <picture>
              <source srcSet="/images/monterra-logo.webp" type="image/webp" />
              <img
                src="/images/monterra-logo.png"
                alt="MONTERRA REALTY"
                width={640}
                height={123}
                className="h-9 w-auto object-contain sm:h-10"
              />
            </picture>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                viewTransition
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-sm py-1 text-sm font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 ${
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
          <div className="hidden items-center gap-4 lg:flex">
            <Link
              to={headerCta.to}
              viewTransition
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-soft"
            >
              {headerCta.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile & Tablet Menu Toggle */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-sand p-2 text-forest transition-colors hover:bg-ivory/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Native <dialog> Mobile & Tablet Navigation Drawer (focus trap, Escape & exit animation) */}
      <dialog
        ref={mobileDialogRef}
        aria-label="Mobile navigation menu"
        onCancel={(e) => {
          e.preventDefault();
          setMobileOpen(false);
        }}
        onClick={(e) => {
          if (e.target === mobileDialogRef.current) {
            setMobileOpen(false);
          }
        }}
        className="mobile-nav-dialog border-0 border-b border-sand bg-sand-soft p-0 text-charcoal shadow-2xl lg:hidden"
      >
        <div className="flex items-center justify-between border-b border-sand px-5 py-3.5 sm:px-8">
          <Link
            to="/"
            viewTransition
            className="flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
            aria-label="MONTERRA REALTY Home"
            onClick={() => setMobileOpen(false)}
          >
            <picture>
              <source srcSet="/images/monterra-logo.webp" type="image/webp" />
              <img
                src="/images/monterra-logo.png"
                alt="MONTERRA REALTY"
                width={640}
                height={123}
                className="h-9 w-auto object-contain sm:h-10"
              />
            </picture>
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-sand p-2 text-forest transition-colors hover:bg-ivory/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-5 pb-6 pt-4 sm:px-8">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                viewTransition
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 ${
                    isActive ? 'bg-ivory text-forest' : 'text-charcoal hover:bg-ivory/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-5 border-t border-sand pt-4">
            <Link
              to={mobileCta.to}
              viewTransition
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-semibold tracking-wider uppercase text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80"
            >
              {mobileCta.label}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-charcoal-muted">
              <MapPin className="h-3.5 w-3.5 text-sage-deep" />
              {siteConfig.headquarters} • Karjat &amp; Pali
            </p>
          </div>
        </div>
      </dialog>

      {/* Main Route Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Discreet Floating WhatsApp Concierge (inside <aside> landmark; hidden on /contact & /contact/) */}
      {!isContactPage && !mobileOpen && scrolledPastFold && (
        <aside aria-label="Quick WhatsApp contact">
          <a
            href={whatsappDirectUrl}
            target={siteConfig.whatsappDigits ? '_blank' : undefined}
            rel={siteConfig.whatsappDigits ? 'noopener noreferrer' : undefined}
            aria-label="WhatsApp Advisory — Chat with MONTERRA REALTY"
            className="animate-fade-in fixed right-4 bottom-4 z-30 inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-forest p-3 text-xs font-semibold tracking-wider text-ivory shadow-[0_12px_30px_-8px_rgba(20,56,34,0.45)] transition-all hover:-translate-y-0.5 hover:bg-forest-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80 focus-visible:ring-offset-2 sm:right-5 sm:bottom-5 sm:px-4 sm:py-2.5"
          >
            <MessageCircle className="h-4 w-4 text-sand-soft" />
            <span className="hidden sm:inline">WhatsApp Advisory</span>
          </a>
        </aside>
      )}

      {/* Editorial Footer */}
      <footer className="border-t border-forest-mid bg-forest text-ivory">
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-28 sm:px-8 lg:px-10 lg:pt-16 lg:pb-28">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand Summary */}
            <div className="lg:col-span-5">
              <Link
                to="/"
                className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand/60"
              >
                <picture>
                  <source srcSet="/images/monterra-logo-light.webp" type="image/webp" />
                  <img
                    src="/images/monterra-logo-light.png"
                    alt="MONTERRA REALTY"
                    width={640}
                    height={123}
                    decoding="async"
                    className="h-10 w-auto object-contain"
                  />
                </picture>
              </Link>
              <p className="mt-5 font-serif text-2xl font-normal tracking-wide text-sand-soft">
                {siteConfig.tagline}
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/80">
                A Mumbai-based real estate advisory specialising in agricultural land, farmhouse
                development and second homes around Karjat, Pali (Raigad) and nearby destinations.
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
                      viewTransition
                      className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand/60"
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
                    <Link
                      to={item.to}
                      viewTransition
                      className="rounded-sm transition-colors hover:text-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand/60"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-7 text-xs text-ivory/75 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <p>© {siteConfig.copyrightYear} MONTERRA REALTY. All Rights Reserved.</p>
              <Link
                to="/privacy"
                className="underline decoration-ivory/35 underline-offset-4 transition-colors hover:text-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand/60"
              >
                Privacy &amp; Terms
              </Link>
            </div>
            <p>
              Agricultural land &amp; countryside properties subject to applicable ownership and
              land-use regulations.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
