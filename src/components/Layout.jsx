import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  MapPin,
  Clock,
  Calendar,
  AlertCircle,
  Type,
  Lock,
} from 'lucide-react';
import { CLINIC_INFO, SITE_SWITCHES } from '../data/clinicData';
import { ClinicMonogram } from './DentalDiagrams';
import { SchemaMarkup } from './SchemaMarkup';

export function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [textSize, setTextSize] = useState(() => {
    try {
      return localStorage.getItem('ds_text_size') || 'md';
    } catch {
      return 'md';
    }
  });
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', textSize);
    try {
      localStorage.setItem('ds_text_size', textSize);
    } catch {
      // ignore storage errors
    }
  }, [textSize]);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'About & Dentists', to: '/about' },
    { label: 'Treatments', to: '/treatments' },
    ...(SITE_SWITCHES.showVideoConsult ? [{ label: 'Video Consult', to: '/video-consultation' }] : []),
    { label: 'Patient Guide', to: '/patient-guide' },
    { label: 'Health Tips', to: '/health-tips' },
    { label: 'Location', to: '/location' },
    { label: 'Contact', to: '/contact' },
  ];

  const isOwnerRoute = location.pathname.startsWith('/owner');
  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.name}, I would like to enquire about an appointment.`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-cream text-navy">
      <SchemaMarkup />

      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-navy focus:text-cream focus:px-4 focus:py-2 focus:rounded-sm focus:text-sm"
      >
        Skip to main content
      </a>

      {/* Demo Mode Banner */}
      {SITE_SWITCHES.demoMode && (
        <div
          role="banner"
          className="bg-brass-soft text-espresso hairline-b px-4 py-1.5 text-center text-xs font-medium tracking-wide"
        >
          <span className="font-mono uppercase tracking-[0.08em] text-brass-dark mr-2">Demo preview</span>
          Demo preview, not the official website. Placeholder details &amp; sample images are clearly labelled.
        </div>
      )}

      {/* Slim Utility Bar */}
      <div className="hidden md:block bg-navy text-cream/90 text-xs">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide">
              <Clock className="w-3.5 h-3.5 text-brass-soft" aria-hidden="true" />
              {CLINIC_INFO.timingsSummary}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide">
              <MapPin className="w-3.5 h-3.5 text-brass-soft" aria-hidden="true" />
              8th Floor, Skyline WealthSpace, Vidyavihar
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link
              to="/dental-emergency"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-amber-200 hover:text-white transition-colors"
            >
              <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
              Dental Emergency · Dial 112 / 108
            </Link>
            {/* Text size toggle */}
            <div className="flex items-center gap-1 border-l border-cream/20 pl-4" aria-label="Text size">
              <Type className="w-3.5 h-3.5 text-cream/70 mr-1" aria-hidden="true" />
              {[
                { key: 'sm', label: 'A-' },
                { key: 'md', label: 'A' },
                { key: 'lg', label: 'A+' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setTextSize(opt.key)}
                  aria-pressed={textSize === opt.key}
                  className={`px-1.5 py-0.5 text-[11px] font-mono rounded-sm transition-colors ${
                    textSize === opt.key
                      ? 'bg-cream text-navy font-semibold'
                      : 'text-cream/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Architectural Header */}
      <header className="sticky top-0 z-40 bg-cream-paper/95 backdrop-blur-sm hairline-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-18 py-3 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <ClinicMonogram className="w-9 h-9 shrink-0" />
            <div className="leading-tight">
              <span className="block font-display text-[17px] sm:text-lg font-medium text-navy tracking-tight group-hover:text-brass-dark transition-colors">
                Dr. Sampat&apos;s
              </span>
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-stone-ink">
                Multispeciality Dental
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-[13px] font-medium transition-colors py-1 border-b-2 whitespace-nowrap ${
                    isActive
                      ? 'text-navy border-brass'
                      : 'text-stone-ink border-transparent hover:text-navy hover:border-stone-line'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-navy border border-stone-line rounded-sm hover:border-navy transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-brass-dark" aria-hidden="true" />
              {CLINIC_INFO.phoneDisplay}
            </a>
            <Link
              to="/book"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium bg-navy text-cream rounded-sm hover:bg-navy-muted transition-colors whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              Book Visit
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Compact Mobile Text Size Toggle */}
            <div className="flex items-center border border-stone-line rounded-sm overflow-hidden" aria-label="Text size">
              {['sm', 'md', 'lg'].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTextSize(key)}
                  aria-pressed={textSize === key}
                  className={`px-1.5 py-1 text-[10px] font-mono ${
                    textSize === key ? 'bg-navy text-cream font-semibold' : 'text-stone-ink bg-cream-paper'
                  }`}
                >
                  {key === 'sm' ? 'A-' : key === 'md' ? 'A' : 'A+'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 border border-stone-line rounded-sm text-navy hover:bg-cream-warm"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden bg-cream-paper hairline-t px-5 py-4 space-y-1 shadow-soft"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block py-2.5 px-3 text-sm font-medium rounded-sm ${
                    isActive ? 'bg-navy-soft text-navy' : 'text-stone-ink hover:bg-cream-warm hover:text-navy'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 hairline-t flex flex-col gap-2">
              <Link
                to="/dental-emergency"
                className="flex items-center gap-2 py-2.5 px-3 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-sm"
              >
                <AlertCircle className="w-4 h-4" aria-hidden="true" />
                Dental Emergency (Dial 112 / 108)
              </Link>
              <Link
                to="/owner-login"
                className="flex items-center gap-2 py-2 px-3 text-xs font-mono uppercase tracking-wider text-stone-ink hover:text-navy"
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                Owner Login (Demo)
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1 pb-24 lg:pb-0">
        {children}
      </main>

      {/* Deep Navy Architectural Footer */}
      <footer className="bg-navy text-cream/90 hairline-t">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Identity */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ClinicMonogram className="w-9 h-9" />
              <div>
                <p className="font-display text-lg text-cream leading-tight">
                  Dr. Sampat&apos;s
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brass-soft">
                  Multispeciality Dental Clinic
                </p>
              </div>
            </div>
            <p className="text-xs text-cream/70 mb-2">{CLINIC_INFO.nameDevanagari}</p>
            <p className="text-sm text-cream/80 leading-relaxed">
              {CLINIC_INFO.address.formatted}
            </p>
            <p className="mt-2 font-mono text-[11px] text-brass-soft">
              Plus code: {CLINIC_INFO.address.plusCode}
            </p>
          </div>

          {/* Col 2: Timings & Contact */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-soft mb-4">
              Hours &amp; Contact
            </h3>
            <ul className="space-y-2 text-sm text-cream/85">
              <li>Monday – Saturday: 10:00 AM – 9:00 PM</li>
              <li>Sunday: 10:00 AM – 2:00 PM</li>
              <li className="pt-2">
                <a href={CLINIC_INFO.phoneHref} className="hover:text-white underline underline-offset-4">
                  {CLINIC_INFO.phoneIntl}
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-4"
                >
                  Open on Google Maps
                </a>
              </li>
              <li className="text-xs text-cream/65 pt-1">
                Appointments recommended · Wheelchair-accessible entrance
              </li>
            </ul>
          </div>

          {/* Col 3: Clinic Pages */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-soft mb-4">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-cream/80">
              <li><Link to="/about" className="hover:text-white">About &amp; Dentists</Link></li>
              <li><Link to="/treatments" className="hover:text-white">Treatments</Link></li>
              {SITE_SWITCHES.showVideoConsult && (
                <li><Link to="/video-consultation" className="hover:text-white">Video Consultation</Link></li>
              )}
              <li><Link to="/patient-guide" className="hover:text-white">Patient Guide &amp; Hygiene</Link></li>
              <li><Link to="/health-tips" className="hover:text-white">Dental Health Tips</Link></li>
              <li><Link to="/dental-emergency" className="hover:text-amber-200">Dental Emergency</Link></li>
            </ul>
          </div>

          {/* Col 4: Policies & Owner */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-soft mb-4">
              Patient Notices
            </h3>
            <ul className="space-y-2 text-sm text-cream/80">
              <li><Link to="/book" className="hover:text-white">Book Appointment</Link></li>
              <li><Link to="/location" className="hover:text-white">Location &amp; Directions</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact &amp; New Patient Form</Link></li>
              <li><Link to="/privacy-disclaimer" className="hover:text-white">Privacy Policy &amp; Disclaimer</Link></li>
              <li className="pt-2">
                <Link
                  to="/owner-login"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cream/70 hover:text-white"
                >
                  <Lock className="w-3 h-3" aria-hidden="true" />
                  Owner Login (Demo)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/65">
            <p>
              © {new Date().getFullYear()} {CLINIC_INFO.name}. Informational website demo preview.
            </p>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.08em]">
              Medical Emergency in India: 112 / 108
            </p>
          </div>
        </div>
      </footer>

      {/* Non-overlapping Floating Call / WhatsApp Pill (Hidden on owner dashboard) */}
      {!isOwnerRoute && (
        <div
          className="fixed right-4 bottom-20 lg:bottom-6 z-30 flex items-center gap-2"
          aria-label="Quick contact actions"
        >
          <a
            href={CLINIC_INFO.phoneHref}
            aria-label={`Call ${CLINIC_INFO.phoneDisplay}`}
            className="inline-flex items-center gap-2 rounded-full bg-cream-paper text-navy border border-stone-line px-3.5 py-2.5 shadow-soft hover:border-navy transition-colors text-xs font-medium"
          >
            <Phone className="w-4 h-4 text-brass-dark" aria-hidden="true" />
            <span className="hidden sm:inline">Call</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message on WhatsApp (clinic to confirm number)"
            className="inline-flex items-center gap-2 rounded-full bg-navy text-cream px-4 py-2.5 shadow-soft hover:bg-navy-muted transition-colors text-xs font-medium"
          >
            <MessageCircle className="w-4 h-4 text-brass-soft" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      )}

      {/* Sticky Mobile Book Bar (Phone & Tablet only — never overlaps floating buttons) */}
      {!isOwnerRoute && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-cream-paper/95 backdrop-blur-sm hairline-t px-4 py-2.5 flex items-center gap-2.5 shadow-soft">
          <a
            href={CLINIC_INFO.phoneHref}
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 border border-navy text-navy rounded-sm text-sm font-medium"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call Clinic
          </a>
          <Link
            to="/book"
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-navy text-cream rounded-sm text-sm font-medium"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            Book Visit
          </Link>
        </div>
      )}
    </div>
  );
}
