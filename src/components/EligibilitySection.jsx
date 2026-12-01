import { CheckCircle2, GraduationCap, Info } from 'lucide-react';
import { BASIC_REQUIREMENTS, ELIGIBLE_DEGREES } from '../data/instituteData';

export default function EligibilitySection() {
  return (
    <section id="eligibility" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#1e2d7d] uppercase">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            Eligibility Criteria
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Who Can Apply?
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            All graduates from any recognized educational background are eligible.
          </p>
        </div>

        {/* Highlight Banner */}
        <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-blue-200 bg-gradient-to-r from-[#1e2d7d] to-blue-800 px-6 py-4 text-center text-white shadow-md">
          <p className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold sm:text-base">
            <Info className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            No specific healthcare degree is compulsory. Graduates from Engineering, Commerce, Arts, Science & Medical streams are welcome.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Eligible Educational Backgrounds */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Eligible Educational Backgrounds
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Graduates and postgraduates across all academic disciplines can enroll:
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ELIGIBLE_DEGREES.map((degree) => (
                <div
                  key={degree.title}
                  className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1e2d7d] transition-colors group-hover:text-blue-600"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-display text-sm font-bold text-slate-900">
                      {degree.title}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600">{degree.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Basic Requirements Card */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-xs sm:p-8 lg:col-span-5">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Basic Requirements
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Simple prerequisites to begin your 7-day career transformation:
            </p>

            <ol className="mt-6 space-y-4">
              {BASIC_REQUIREMENTS.map((req, index) => (
                <li
                  key={req}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1e2d7d] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="pt-0.5 text-sm font-medium leading-snug text-slate-800">
                    {req}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
              Freshers and experienced candidates from non-healthcare industries are equally eligible to apply.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
