import { BriefcaseBusiness, Info } from 'lucide-react';
import { JOB_ROLES } from '../data/instituteData';
import DynamicIcon from './DynamicIcon';

export default function JobRolesSection() {
  return (
    <section id="job-roles" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#1e2d7d] uppercase">
            <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
            Career Pathways
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Job Opportunities in US Healthcare
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Explore high-growth operational and analytical departments across the US Revenue Cycle Management (RCM) lifecycle.
          </p>
        </div>

        {/* 8 Department Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {JOB_ROLES.map((role) => (
            <article
              key={role.title}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1e2d7d] transition-colors group-hover:bg-[#1e2d7d] group-hover:text-white">
                    <DynamicIcon name={role.iconName} className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                    {role.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                  {role.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {role.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Role Selection Transparency Note */}
        <div className="mx-auto mt-10 max-w-4xl rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
          <p className="flex items-start gap-3 text-sm text-slate-700">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1e2d7d]" aria-hidden="true" />
            <span>
              <strong>Role Allocation Note:</strong> The final job role and department assigned to a candidate depend on individual skills, communication assessment, interview performance, and the hiring company’s current operational requirements.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
