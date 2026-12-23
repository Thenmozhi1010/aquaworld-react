import { Fish, Instagram, Youtube, Twitter, Globe, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#020617]/90">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 text-slate-950">
                <Fish className="h-5 w-5 stroke-[2.3]" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Aqua<span className="ocean-text-gradient">World</span>
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              India&apos;s trusted gallery for vibrant freshwater, saltwater, and rare ornamental fish backed by biological quarantine care.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Youtube, label: 'YouTube' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Globe, label: 'Website' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-slate-900/70 text-slate-400 transition-all hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {[
                ['Home', '#home'],
                ['Shop Live Fish', '#shop'],
                ['Tank Setup Builds', '#tank-setup'],
                ['Care Guide', '#care-guide'],
                ['Contact Us', '#contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="transition-colors hover:text-cyan-300">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {['Marine Clownfish & Tangs', 'Halfmoon Betta Showcase', 'Japanese Koi Lineage', 'Planted Tank Schoolers', 'Rare Collector Specimens'].map(
                (item) => (
                  <li key={item}>
                    <a href="#shop" className="transition-colors hover:text-cyan-300">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Store Details
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>42 Marine Drive Blvd, Indiranagar, Bengaluru 560038</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>+91 80 4128 9340</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>hello@aquaworld.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} AquaWorld Aquarium &amp; Fish Store. All rights reserved.</p>
          <p>Live Arrival Guarantee &bull; Ethically Sourced Marine &amp; Freshwater Livestock</p>
        </div>
      </div>
    </footer>
  );
}
