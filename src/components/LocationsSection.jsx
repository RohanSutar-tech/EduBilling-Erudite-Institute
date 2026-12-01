import { MapPin } from 'lucide-react';
import { PLACEMENT_LOCATIONS } from '../data/instituteData';

export default function LocationsSection() {
  return (
    <section id="locations" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#1e2d7d] uppercase">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Pan-India Hubs
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Placement Locations
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Interview coordination and career opportunities across India’s fastest-growing US Healthcare & ITES cities.
          </p>
        </div>

        {/* City Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PLACEMENT_LOCATIONS.map((loc) => (
            <article
              key={loc.city}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="relative aspect-video overflow-hidden bg-slate-100">
                <img
                  src={loc.image}
                  alt={`${loc.city}, ${loc.state} corporate business hub`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <span className="text-[11px] font-semibold tracking-wider text-blue-200 uppercase">
                      {loc.state}
                    </span>
                    <h3 className="font-display text-xl font-extrabold leading-tight">
                      {loc.city}
                    </h3>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs">
                    <MapPin className="h-4 w-4 text-white" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
