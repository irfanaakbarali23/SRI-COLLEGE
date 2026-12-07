import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowUp,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { INSTITUTION_INFO } from '../data/institutionData';
import { CollegeLogo } from './CollegeLogo';

interface DropdownGroup {
  label: string;
  to: string;
  items: { label: string; to: string }[];
}

const ABOUT_GROUP: DropdownGroup = {
  label: 'About Us',
  to: '/about',
  items: [
    { label: 'About Our Institution', to: '/about' },
    { label: 'Vandavasi Sambuvarayar Trust', to: '/management' },
  ],
};

const DEPARTMENTS_GROUP: DropdownGroup = {
  label: 'Departments',
  to: '/departments/pharmacy',
  items: [
    { label: 'Pharmacy Departments', to: '/departments/pharmacy' },
    { label: 'Polytechnic Departments', to: '/departments/polytechnic' },
  ],
};

const GALLERY_GROUP: DropdownGroup = {
  label: 'Gallery',
  to: '/gallery',
  items: [
    { label: 'Photo Gallery', to: '/gallery' },
    { label: 'Events & Activities', to: '/events' },
  ],
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = (isActive: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
      isActive
        ? 'text-[#102B50] border-[#E5B54A]'
        : 'text-slate-700 border-transparent hover:text-[#102B50] hover:border-[#16845B]/50'
    }`;

  const isGroupActive = (group: DropdownGroup) =>
    group.items.some((item) => location.pathname === item.to);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333333]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#102B50] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      {/* Sticky 3-Zone Header */}
      <header
        ref={navRef}
        className={`sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b transition-shadow duration-200 ${
          isScrolled ? 'border-slate-200 shadow-sm' : 'border-slate-200/80'
        }`}
      >
        <div className="max-w-[1400px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 xl:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 min-w-0 group"
            aria-label={INSTITUTION_INFO.officialName}
          >
            <CollegeLogo size={38} />
            <span className="font-heading text-xs sm:text-sm xl:text-[15px] font-bold tracking-tight text-[#102B50] whitespace-nowrap truncate max-w-[220px] sm:max-w-[330px] xl:max-w-none group-hover:text-[#16845B] transition-colors">
              {INSTITUTION_INFO.officialNameUpper}
            </span>
          </Link>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-5"
          >
            <NavLink to="/" className={({ isActive }) => navLinkClass(isActive)}>
              Home
            </NavLink>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'about' ? null : 'about')
                }
                aria-expanded={openDropdown === 'about'}
                className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                  isGroupActive(ABOUT_GROUP)
                )}`}
              >
                <span>About Us</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'about' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <div className="rounded-xl border border-slate-200 bg-white shadow-lg py-1.5">
                    {ABOUT_GROUP.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          location.pathname === item.to
                            ? 'bg-[#F2F7FC] font-semibold text-[#102B50]'
                            : 'text-slate-700 hover:bg-[#F2F7FC] hover:text-[#102B50]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/academics"
              className={({ isActive }) => navLinkClass(isActive)}
            >
              Academics
            </NavLink>

            {/* Departments Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('departments')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === 'departments' ? null : 'departments'
                  )
                }
                aria-expanded={openDropdown === 'departments'}
                className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                  isGroupActive(DEPARTMENTS_GROUP)
                )}`}
              >
                <span>Departments</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'departments' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openDropdown === 'departments' && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="rounded-xl border border-slate-200 bg-white shadow-lg py-1.5">
                    {DEPARTMENTS_GROUP.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          location.pathname === item.to
                            ? 'bg-[#F2F7FC] font-semibold text-[#102B50]'
                            : 'text-slate-700 hover:bg-[#F2F7FC] hover:text-[#102B50]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/facilities"
              className={({ isActive }) => navLinkClass(isActive)}
            >
              Facilities
            </NavLink>

            <NavLink
              to="/admissions"
              className={({ isActive }) => navLinkClass(isActive)}
            >
              Admissions
            </NavLink>

            {/* Gallery Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('gallery')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'gallery' ? null : 'gallery')
                }
                aria-expanded={openDropdown === 'gallery'}
                className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                  isGroupActive(GALLERY_GROUP)
                )}`}
              >
                <span>Gallery</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'gallery' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openDropdown === 'gallery' && (
                <div className="absolute left-0 top-full pt-2 w-52 z-50">
                  <div className="rounded-xl border border-slate-200 bg-white shadow-lg py-1.5">
                    {GALLERY_GROUP.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          location.pathname === item.to
                            ? 'bg-[#F2F7FC] font-semibold text-[#102B50]'
                            : 'text-slate-700 hover:bg-[#F2F7FC] hover:text-[#102B50]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) => navLinkClass(isActive)}
            >
              Contact Us
            </NavLink>
          </nav>

          {/* Zone 3: Highlighted Apply Now CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/admissions"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#16845B] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#106444] transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              Apply Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#102B50] hover:bg-[#F2F7FC] transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileOpen && (
          <div className="xl:hidden fixed inset-x-0 top-16 bottom-0 bg-white border-t border-slate-200 z-40 overflow-y-auto px-5 py-6">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Trust & Management', to: '/management' },
                { label: 'Academics', to: '/academics' },
                { label: 'Pharmacy Departments', to: '/departments/pharmacy' },
                {
                  label: 'Polytechnic Departments',
                  to: '/departments/polytechnic',
                },
                { label: 'Facilities', to: '/facilities' },
                { label: 'Admissions', to: '/admissions' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Events & Activities', to: '/events' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] px-3.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#102B50] text-white'
                        : 'text-[#102B50] hover:bg-[#F2F7FC]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="pt-4 mt-3 border-t border-slate-200 flex flex-col gap-3">
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center min-h-[44px] rounded-lg bg-[#16845B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#106444] transition-colors"
                >
                  Apply Now
                </Link>
                <a
                  href={INSTITUTION_INFO.mobileHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-[#102B50]"
                >
                  <Phone className="w-4 h-4 text-[#16845B]" aria-hidden="true" />
                  {INSTITUTION_INFO.mobileDisplay}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Multi-Column Institutional Footer */}
      <footer className="bg-[#102B50] text-slate-200 border-t border-[#1A3F73]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1: Institution Branding */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CollegeLogo size={42} variant="light" />
                <div>
                  <h2 className="font-heading text-base font-bold text-white leading-snug">
                    {INSTITUTION_INFO.officialNameUpper}
                  </h2>
                  <p className="text-xs text-[#E5B54A] mt-1 font-medium">
                    Managed by {INSTITUTION_INFO.trustName}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Established in {INSTITUTION_INFO.trustEstablished}. Committed to
                quality pharmacy and technical education, practical learning,
                and community welfare in Vandavasi, Tamil Nadu.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-heading text-base font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Management', to: '/management' },
                  { label: 'Academics', to: '/academics' },
                  { label: 'Departments', to: '/departments/pharmacy' },
                  { label: 'Facilities', to: '/facilities' },
                  { label: 'Admissions', to: '/admissions' },
                  { label: 'Gallery', to: '/gallery' },
                  { label: 'Contact Us', to: '/contact' },
                ].map((item) => (
                  <li key={item.to + item.label}>
                    <Link
                      to={item.to}
                      className="text-slate-300 hover:text-[#E5B54A] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Academic Links */}
            <div>
              <h3 className="font-heading text-base font-semibold text-white mb-4">
                Academic Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Pharmacy Education', to: '/academics?track=pharmacy' },
                  {
                    label: 'Polytechnic Education',
                    to: '/academics?track=polytechnic',
                  },
                  {
                    label: 'Pharmacy Departments',
                    to: '/departments/pharmacy',
                  },
                  {
                    label: 'Polytechnic Departments',
                    to: '/departments/polytechnic',
                  },
                  { label: 'Events & Activities', to: '/events' },
                  { label: 'Admissions & Enquiry', to: '/admissions' },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-slate-300 hover:text-[#E5B54A] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Information */}
            <div>
              <h3 className="font-heading text-base font-semibold text-white mb-4">
                Contact Information
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="w-4 h-4 text-[#E5B54A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={INSTITUTION_INFO.mobileHref}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {INSTITUTION_INFO.mobileDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="w-4 h-4 text-[#E5B54A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <a
                      href={`mailto:${INSTITUTION_INFO.primaryEmail}`}
                      className="hover:text-white transition-colors break-all"
                    >
                      {INSTITUTION_INFO.primaryEmail}
                    </a>
                    <a
                      href={`mailto:${INSTITUTION_INFO.secondaryEmail}`}
                      className="hover:text-white transition-colors break-all"
                    >
                      {INSTITUTION_INFO.secondaryEmail}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#E5B54A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{INSTITUTION_INFO.locationShort}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom Copyright */}
          <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300 text-center sm:text-left">
            <p>© 2026 SRI College of Pharmacy and Polytechnic. All Rights Reserved.</p>
            <p>Managed by Vandavasi Sambuvarayar Educational Trust.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp & Back-to-Top Controls */}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2.5">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#102B50] text-white shadow-md border border-white/20 flex items-center justify-center hover:bg-[#0A1E3A] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
        <a
          href={INSTITUTION_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Admissions"
          title="WhatsApp Admissions: +91 99 623 623 99"
          className="w-12 h-12 rounded-full bg-[#16845B] text-white shadow-lg flex items-center justify-center hover:bg-[#106444] transition-transform hover:scale-105"
        >
          <MessageCircle className="w-6 h-6" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
