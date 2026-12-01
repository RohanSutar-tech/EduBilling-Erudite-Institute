import { Building2, ShieldAlert } from 'lucide-react';
import { HYDERABAD_RCM_COMPANIES, REFERENCE_COMPANIES } from '../data/instituteData';

function CompanyCard({ company }) {
  return (
    <article className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md">
      {company.logo ? (
        <div className="flex h-20 w-full items-center justify-center rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition-colors group-hover:bg-white">
          <img
            src={company.logo}
            alt={`${company.name} logo`}
            className="max-h-14 w-auto object-contain"
          />
        </div>
      ) : (
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#1e2d7d] transition-colors group-hover:bg-[#1e2d7d] group-hover:text-white">
          <Building2 className="h-7 w-7" aria-hidden="true" />
        </div>
      )}

      <h4 className="mt-3.5 font-display text-base font-bold text-slate-950">
        {company.name}
      </h4>
    </article>
  );
}

export default function HiringCompaniesSection() {
  return (
    <section id="companies" className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-bold tracking-wider text-[#1e2d7d] uppercase">
            <Building2 className="h-4 w-4" aria-hidden="true" />
            Industry Ecosystem
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Companies Hiring in US Healthcare
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Explore established US Healthcare & Revenue Cycle Management (RCM) employers hiring graduates across Hyderabad and major Indian delivery hubs.
          </p>
        </div>

        {/* Group 1: Placement Reference Companies */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Placement Reference Employers
            </h3>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
              Core Placement Reference List
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {REFERENCE_COMPANIES.map((company) => (
              <CompanyCard key={company.name} company={company} />
            ))}
          </div>
        </div>

        {/* Group 2: Hyderabad RCM Companies */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Hyderabad US Healthcare & RCM Companies
            </h3>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
              Verified Industry Examples
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HYDERABAD_RCM_COMPANIES.map((company) => (
              <CompanyCard key={company.name} company={company} />
            ))}
          </div>
        </div>

        {/* Legal & Tie-up Transparency Disclaimer */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-2xs">
          <p className="flex items-start gap-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
            <span>
              <strong>Industry Disclosure:</strong> Company names and logos are presented solely as examples of US Healthcare & RCM employers active in India. Listing a company does not indicate a confirmed institutional tie-up, official endorsement, or guaranteed hiring arrangement with every listed organization. All trademarks remain the property of their respective owners.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
