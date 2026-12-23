import { Thermometer, Droplets, Utensils, Gauge, Check, Box } from 'lucide-react';
import { CARE_GUIDES, TANK_SPECS } from '../data/fishes';

const ICONS = {
  Thermometer,
  Droplets,
  Utensils,
  Gauge,
};

const ACCENT_STYLES = {
  cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25',
  teal: 'bg-teal-500/15 text-teal-300 border-teal-400/25',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
  sky: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
};

export default function CareGuide() {
  return (
    <>
      {/* Tank Setup Tiers */}
      <section id="tank-setup" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/25 bg-teal-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-300">
            <Box className="h-3.5 w-3.5" />
            Tank Setup
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Curated Aquarium Builds
          </h2>
          <p className="mt-3 text-slate-300">
            Complete rimless glass setups engineered for optimal clarity, silent filtration, and vibrant coloration.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TANK_SPECS.map((spec) => (
            <div key={spec.tier} className="glass-card flex flex-col rounded-2xl p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-white">{spec.tier}</h3>
                <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-cyan-300">
                  {spec.volume}
                </span>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="border-b border-white/[0.06] pb-2.5">
                  <dt className="text-xs uppercase tracking-wider text-slate-500">Ideal For</dt>
                  <dd className="mt-0.5 font-medium text-slate-200">{spec.idealFor}</dd>
                </div>
                <div className="border-b border-white/[0.06] pb-2.5">
                  <dt className="text-xs uppercase tracking-wider text-slate-500">Lighting</dt>
                  <dd className="mt-0.5 font-medium text-slate-200">{spec.lighting}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-500">Filtration</dt>
                  <dd className="mt-0.5 font-medium text-slate-200">{spec.filter}</dd>
                </div>
              </dl>
              <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                <span className="text-xs text-slate-400">Turnkey Range</span>
                <span className="text-sm font-extrabold text-white">{spec.priceRange}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Care Guide Cards */}
      <section id="care-guide" className="border-y border-white/[0.06] bg-slate-950/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <Droplets className="h-3.5 w-3.5" />
              Care Guide
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Essential Parameters for Thriving Fish
            </h2>
            <p className="mt-3 text-slate-300">
              Keep your ecosystem crystal clear and stress-free with biologist-backed temperature, pH, and feeding standards.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CARE_GUIDES.map((guide) => {
              const Icon = ICONS[guide.icon] || Droplets;
              const accentClass = ACCENT_STYLES[guide.accent] || ACCENT_STYLES.cyan;

              return (
                <article key={guide.id} className="glass-card flex flex-col rounded-2xl p-6">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accentClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-lg border border-white/[0.08] bg-slate-900/80 px-2.5 py-1 text-xs font-bold text-cyan-200">
                      {guide.metric}
                    </span>
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {guide.badge}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">{guide.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{guide.summary}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4 text-xs text-slate-300">
                    {guide.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
