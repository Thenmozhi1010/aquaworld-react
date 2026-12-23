import { useEffect, useState } from 'react';
import { Fish, Search, ShoppingBag, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop Fish', href: '#shop' },
  { label: 'Tank Setup', href: '#tank-setup' },
  { label: 'Care Guide', href: '#care-guide' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ searchQuery, onSearchChange, cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchInput = (e) => {
    onSearchChange(e.target.value);
    const shopEl = document.getElementById('shop');
    if (e.target.value.trim().length === 1 && shopEl) {
      const rect = shopEl.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.85) {
        shopEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass-panel-strong shadow-[0_8px_32px_rgba(2,6,23,0.65)]'
          : 'bg-[#020617]/65 backdrop-blur-xl border-b border-white/[0.08]'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <a href="#home" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 text-slate-950 shadow-[0_6px_20px_-6px_rgba(34,211,238,0.65)] transition-transform duration-200 group-hover:scale-105">
            <Fish className="h-5 w-5 stroke-[2.3]" />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-white">
            Aqua<span className="ocean-text-gradient">World</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Search + Cart + Mobile Menu */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchInput}
              placeholder="Search species..."
              aria-label="Search fish species"
              className="w-48 lg:w-56 rounded-full border border-white/[0.1] bg-slate-900/75 py-2 pl-9 pr-8 text-sm text-slate-100 placeholder-slate-400 outline-none transition-all duration-200 focus:w-64 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="relative flex h-10 items-center gap-2 rounded-full border border-white/[0.1] bg-slate-900/75 px-3.5 text-sm font-medium text-slate-100 transition-all duration-200 hover:border-cyan-400/40 hover:bg-slate-800/80"
          >
            <ShoppingBag className="h-[18px] w-[18px] text-cyan-300" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold transition-transform duration-200 ${
                cartCount > 0
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 scale-100'
                  : 'bg-slate-700/80 text-slate-300'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-slate-900/75 text-slate-200 lg:hidden hover:border-cyan-400/40"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#020617]/95 backdrop-blur-xl lg:hidden">
          <div className="mx-auto max-w-7xl space-y-3 px-5 py-4">
            <div className="relative md:hidden">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search species (e.g. Betta, Tang)..."
                aria-label="Search fish species"
                className="w-full rounded-xl border border-white/[0.1] bg-slate-900/80 py-2.5 pl-9 pr-4 text-sm text-slate-100 placeholder-slate-400 outline-none focus:border-cyan-400/50"
              />
            </div>
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-cyan-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
