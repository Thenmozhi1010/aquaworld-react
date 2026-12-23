import { ArrowRight, ShieldCheck, Sparkles, Truck, Droplets } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-cyan-500/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-72 w-72 rounded-full bg-teal-500/12 blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ethically Bred &bull; Live Arrival Guaranteed</span>
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
            Bring Living <span className="ocean-text-gradient">Ocean Art</span> Into Your Space
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Curated freshwater gems, radiant saltwater reef fish, and rare collector species —
            quarantined by aquatic biologists and delivered safely across India.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="btn-ocean inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-950"
            >
              <span>Explore Live Fish</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#care-guide"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:border-cyan-400/40 hover:bg-slate-800/70"
            >
              <Droplets className="h-4 w-4 text-cyan-300" />
              <span>Care Guide</span>
            </a>
          </div>

          {/* Trust Micro-bar */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-7 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-sm text-slate-300">
              <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-teal-400" />
              <span>14-Day Quarantine</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-300">
              <Truck className="h-4.5 w-4.5 shrink-0 text-cyan-400" />
              <span>Insulated Pan-India Air</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-300">
              <Sparkles className="h-4.5 w-4.5 shrink-0 text-sky-400" />
              <span>120+ Rare Species</span>
            </div>
          </div>
        </div>

        {/* Right Showcase Visual */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-slate-950 shadow-[0_32px_90px_-24px_rgba(6,182,212,0.32)]">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src="/images/hero-aquarium.jpg"
                alt="Luxury deep-ocean coral reef aquarium featuring vibrant Clownfish, Blue Tang, and glowing Neon Tetras"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Subtle bottom vignette */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#020617]/90 via-[#020617]/40 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
              <div className="glass-panel rounded-2xl px-4 py-2.5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-cyan-300">
                  Featured Gallery
                </p>
                <p className="text-sm font-semibold text-white">Indo-Pacific Reef &amp; Planted Editions</p>
              </div>
              <div className="glass-panel hidden rounded-2xl px-4 py-2.5 text-right sm:block">
                <p className="text-lg font-extrabold leading-none text-white">99.4%</p>
                <p className="mt-1 text-[11px] text-slate-300">Live Arrival Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
