import {
  ArrowRight,
  BadgeCheck,
  Compass,
  IndianRupee,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { HERO_HIGHLIGHTS, INSTITUTE_INFO } from '../data/instituteData';
import DynamicIcon from './DynamicIcon';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white"
    >
      {/* Subtle Ambient Blue Glows & Architectural Grid */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-blue-100/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-[400px] w-[400px] rounded-full bg-amber-100/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(#1e2d7d 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="animate-fade-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-4 py-1.5 text-xs font-bold tracking-wide text-[#1e2d7d] shadow-2xs sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-600 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-700" />
              </span>
              7-Day Job Readiness Program • US Healthcare
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              START YOUR CAREER IN{' '}
              <span className="relative inline-block bg-gradient-to-r from-[#1e2d7d] via-blue-700 to-blue-600 bg-clip-text text-transparent">
                US HEALTHCARE!
                <span
                  className="mt-1 block h-1.5 w-28 rounded-full bg-amber-400"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="mt-5 text-lg font-bold text-slate-900 sm:text-xl">
              Become Job-Ready in Just 7 Days with {INSTITUTE_INFO.name}.
            </p>
            <p className="mt-2.5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Learn professional communication, interview skills, US Healthcare fundamentals and corporate working culture.
            </p>

            {/* Core Highlighted Message */}
            <blockquote className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50/90 via-slate-50 to-white p-4 shadow-xs sm:p-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1e2d7d] text-amber-300">
                  <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold leading-relaxed text-slate-800 sm:text-base">
                  “{INSTITUTE_INFO.coreMessage}”
                </p>
              </div>
            </blockquote>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#1e2d7d] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-xl"
              >
                Apply for Training
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#job-roles"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-900 shadow-xs transition-all hover:border-[#1e2d7d] hover:bg-blue-50/60 hover:text-[#1e2d7d]"
              >
                <Compass className="h-4 w-4 text-blue-700" aria-hidden="true" />
                Explore Career Opportunities
              </a>
            </div>

            {/* 4 Key Hero Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {HERO_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1e2d7d]">
                    <DynamicIcon name={item.iconName} className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-800">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Showcase Column */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Top-left Floating Tagline Pill */}
              <div className="mb-3 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 shadow-sm lg:absolute lg:-top-4 lg:left-5 lg:z-20 lg:mb-0">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="font-display text-xs font-extrabold tracking-wider text-[#1e2d7d] uppercase">
                  {INSTITUTE_INFO.tagline}
                </span>
              </div>

              {/* Main Framed Editorial Corporate Photo */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-100 shadow-2xl shadow-blue-950/15">
                <img
                  src="./images/hero-graduates.jpg"
                  alt="Graduates training for US Healthcare careers in a modern corporate workspace"
                  className="aspect-[4/3] w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent"
                  aria-hidden="true"
                />

                {/* Bottom Overlay Caption inside Photo */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white sm:bottom-5 sm:left-6 sm:right-6">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                      All Streams Welcome
                    </p>
                    <p className="font-display text-base font-bold sm:text-lg">
                      From Graduation to Corporate US Healthcare
                    </p>
                  </div>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                    Freshers & Experienced
                  </span>
                </div>
              </div>

              {/* Elevated Metrics Bar Below Photo */}
              <div className="relative z-10 mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/50">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <IndianRupee className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    Expected Salary
                  </div>
                  <p className="mt-1 font-display text-base font-extrabold text-slate-950">
                    ₹15k – ₹22k<span className="text-xs font-medium text-slate-500"> / mo</span>
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/50">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    Upfront Fee
                  </div>
                  <p className="mt-1 font-display text-base font-extrabold text-slate-950">
                    ₹0 Before Selection
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/50">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <MapPin className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    Hiring Hubs
                  </div>
                  <p className="mt-1 font-display text-base font-extrabold text-slate-950">
                    6 Major Cities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Royal Blue 3-Step Journey Strip */}
      <div className="border-y border-blue-900/20 bg-[#1e2d7d] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-blue-800/80 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          <div className="flex items-start gap-3.5 py-5 md:pr-6">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 font-display text-xs font-extrabold text-amber-300">
              01
            </span>
            <div>
              <h2 className="font-display text-sm font-bold text-white">
                Learn US Healthcare & RCM
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-blue-100">
                Terminology, billing lifecycle, EVBV, Prior Auth, AR & Coding basics.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-5 md:px-6">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 font-display text-xs font-extrabold text-amber-300">
              02
            </span>
            <div>
              <h2 className="font-display text-sm font-bold text-white">
                Train on Communication & Mock Interviews
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-blue-100">
                English fluency, HR prep, corporate etiquette & practical software demos.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-5 md:pl-6">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-400 font-display text-xs font-extrabold text-slate-950">
              03
            </span>
            <div>
              <h2 className="font-display text-sm font-bold text-white">
                Get Placed with Confidence
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-blue-100">
                Resume building & interview scheduling across top Indian healthcare hubs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
