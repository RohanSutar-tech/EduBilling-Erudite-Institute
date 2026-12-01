import { BadgeIndianRupee, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PLACEMENT_PROCESS_STEPS } from '../data/instituteData';

export default function SalaryPlacementSection() {
  return (
    <section
      id="placement"
      className="border-y border-slate-200/80 bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Salary Card & Policy Clarity */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-bold tracking-wider text-[#1e2d7d] uppercase">
              <BadgeIndianRupee className="h-4 w-4" aria-hidden="true" />
              Salary & Placement Terms
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Transparent Career & Placement Process
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Built around candidate confidence and transparency—with zero upfront training or registration charges before selection.
            </p>

            {/* Salary Highlight Box */}
            <div className="mt-7 rounded-2xl bg-[#1e2d7d] p-6 text-white shadow-lg shadow-blue-900/15 sm:p-7">
              <p className="text-xs font-bold tracking-wider text-blue-200 uppercase">
                Expected Starting Salary Range
              </p>
              <div className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                ₹15,000 – ₹22,000{' '}
                <span className="text-base font-medium text-blue-100">/ month</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-blue-100">
                Salary depends on communication skills, interview performance, hiring company, and selected position.
              </p>

              <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-amber-200">
                <ShieldCheck className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                <span>No training or registration fee before selection.</span>
              </div>
            </div>

            {/* No Unconditional Guarantee Disclosure */}
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm">
              <strong>Important Note:</strong> Final job selection depends strictly on the hiring company’s interview evaluation and current requirements. EduBilling Erudite Institute delivers structured training and placement coordination and does not advertise an unconditional job guarantee.
            </div>
          </div>

          {/* Right: 5-Step Placement Process */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-slate-950">
              How Our Placement Process Works
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              From Day 1 orientation to interview coordination and post-selection terms:
            </p>

            <div className="mt-6 space-y-4">
              {PLACEMENT_PROCESS_STEPS.map((step, index) => (
                <div
                  key={step.title}
                  className="flex items-start gap-4 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 transition-colors hover:border-blue-300 hover:bg-white"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1e2d7d] text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-display text-base font-bold text-slate-900">
                        {step.title}
                      </h4>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
