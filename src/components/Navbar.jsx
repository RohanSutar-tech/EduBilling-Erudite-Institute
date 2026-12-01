import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { INSTITUTE_INFO, NAV_LINKS } from '../data/instituteData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex shrink-0 items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          aria-label={INSTITUTE_INFO.name}
        >
          <img
            src={INSTITUTE_INFO.logoPath}
            alt="EduBilling Erudite Institute Official Logo"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-[#1e2d7d]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-lg bg-[#1e2d7d] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-800 hover:shadow md:inline-flex"
          >
            Apply Now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 transition-colors hover:bg-slate-100 xl:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg xl:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-blue-50 hover:text-[#1e2d7d]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1e2d7d] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800"
            >
              Apply Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
