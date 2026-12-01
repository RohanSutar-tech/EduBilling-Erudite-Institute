import { INSTITUTE_INFO, NAV_LINKS } from '../data/instituteData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      {/* Final Website Message Banner */}
      <div className="border-b border-slate-800 bg-[#1e2d7d] px-4 py-10 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            “{INSTITUTE_INFO.finalMessage}”
          </p>
          <p className="mt-3 text-sm font-bold tracking-widest text-amber-300 uppercase">
            {INSTITUTE_INFO.name} &nbsp;|&nbsp; {INSTITUTE_INFO.tagline}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <a
            href="#home"
            className="inline-flex shrink-0 items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            aria-label={INSTITUTE_INFO.name}
          >
            <img
              src={INSTITUTE_INFO.logoPath}
              alt="EduBilling Erudite Institute Official Logo"
              className="h-16 w-auto rounded-xl bg-white px-3 py-2 object-contain sm:h-20"
            />
          </a>

          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-6 flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {INSTITUTE_INFO.name}. All rights reserved.
          </p>
          <p>
            7-Day US Healthcare Training & Placement Assistance
          </p>
        </div>
      </div>
    </footer>
  );
}
