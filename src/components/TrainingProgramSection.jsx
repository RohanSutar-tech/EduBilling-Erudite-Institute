import { Calendar } from 'lucide-react';
import { TRAINING_DAYS } from '../data/instituteData';
import DynamicIcon from './DynamicIcon';

export default function TrainingProgramSection() {
  return (
    <section id="training" className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-bold tracking-wider text-[#1e2d7d] uppercase">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Structured Curriculum
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Our 7-Day Training Program
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            A step-by-step daily roadmap designed to take graduates from zero healthcare background to interview-ready professionals.
          </p>
        </div>

        {/* Complete 7-Day Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TRAINING_DAYS.map((item) => (
            <article
              key={item.day}
              className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-md ${
                item.day === 7 ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1e2d7d] text-white">
                    <DynamicIcon name={item.iconName} className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                      Day {item.day} • {item.focus}
                    </span>
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>

              <ul
                className={`mt-4 gap-2.5 ${
                  item.day === 7 ? 'grid sm:grid-cols-2 lg:grid-cols-4' : 'space-y-2.5'
                }`}
              >
                {item.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
