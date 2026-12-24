import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpDown, CheckCircle2, Search, Server, Sparkles } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FishCard from './components/FishCard';
import CartDrawer from './components/CartDrawer';
import CareGuide from './components/CareGuide';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { FISH_DATA } from './data/fishes';

const FILTER_PILLS = ['All', 'Freshwater', 'Saltwater', 'Rare'];
const CART_STORAGE_KEY = 'aquaworld-cart-v1';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [backendStatus, setBackendStatus] = useState('checking'); // 'checking' | 'connected' | 'offline'
  const [apiFishCount, setApiFishCount] = useState(0);
  const toastTimer = useRef(null);

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  // Connect to Node.js/Express Backend API
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const healthRes = await fetch(`${API_URL}/api/health`);
        if (healthRes.ok) {
          const healthData = await healthRes.json();
          console.log('Backend Health:', healthData);
          setBackendStatus('connected');
        } else {
          setBackendStatus('offline');
        }

        const fishRes = await fetch(`${API_URL}/api/fishes`);
        if (fishRes.ok) {
          const fishData = await fishRes.json();
          console.log('Backend Fishes API:', fishData);
          setApiFishCount(Array.isArray(fishData) ? fishData.length : 0);
        }
      } catch (err) {
        console.error('Backend connection error:', err);
        setBackendStatus('offline');
      }
    };

    checkBackend();
  }, []);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2800);
  };

  const handleAddToCart = (fish) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === fish.id);
      if (existing) {
        return prev.map((item) =>
          item.id === fish.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...fish, qty: 1 }];
    });
    showToast(`${fish.name} added to your cart`);
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => setCartItems([]);

  const filteredFishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = FISH_DATA.filter((fish) => {
      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'Rare' ? fish.isRare : fish.waterType === activeFilter);
      const matchesSearch =
        !q ||
        fish.name.toLowerCase().includes(q) ||
        fish.scientificName.toLowerCase().includes(q) ||
        fish.waterType.toLowerCase().includes(q) ||
        fish.temperament.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeFilter, searchQuery, sortBy]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen text-slate-100">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero />

        {/* Colorful Fish Marketplace */}
        <section id="shop" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Live Fish Marketplace
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${backendStatus === 'connected'
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                      : backendStatus === 'checking'
                        ? 'border-amber-400/30 bg-amber-500/10 text-amber-300'
                        : 'border-rose-400/30 bg-rose-500/10 text-rose-300'
                    }`}
                >
                  <Server className="h-3.5 w-3.5" />
                  {backendStatus === 'connected'
                    ? `API Connected (${apiFishCount} items synced)`
                    : backendStatus === 'checking'
                      ? 'Connecting to API...'
                      : 'API Offline'}
                </span>
              </div>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Shop Vibrant Species
              </h2>
              <p className="mt-2 max-w-xl text-slate-300">
                Every fish is quarantined, conditioned to balanced water chemistry, and photographed under crisp spectrum lighting.
              </p>
            </div>

            {/* Filter Pills + Sort */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.08] bg-slate-900/60 p-1.5 backdrop-blur-md"
                role="tablist"
                aria-label="Filter fish by category"
              >
                {FILTER_PILLS.map((pill) => {
                  const active = activeFilter === pill;
                  return (
                    <button
                      key={pill}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(pill)}
                      className={`rounded-xl px-4 py-2 text-xs font-bold transition-all duration-200 ${active
                          ? 'btn-ocean text-slate-950'
                          : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                        }`}
                    >
                      {pill}
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-cyan-300" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort fish"
                  className="appearance-none rounded-xl border border-white/[0.1] bg-slate-900/80 py-2.5 pl-9 pr-8 text-xs font-semibold text-slate-100 outline-none transition-colors focus:border-cyan-400/50 cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Count / Grid */}
          {filteredFishes.length === 0 ? (
            <div className="glass-card flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center">
              <Search className="mb-3 h-8 w-8 text-slate-500" />
              <h3 className="text-lg font-bold text-white">No matching fish found</h3>
              <p className="mt-1 text-sm text-slate-400">
                Try clearing your search term or switching to another category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('All');
                }}
                className="btn-ocean mt-5 rounded-xl px-5 py-2.5 text-xs font-bold text-slate-950"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredFishes.map((fish) => (
                <FishCard key={fish.id} fish={fish} onAddToCart={handleAddToCart} />
              ))}
            </div>
          )}
        </section>

        <CareGuide />
        <Contact onNotify={showToast} />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onNotify={showToast}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-cyan-400/35 bg-[#040e24]/95 px-5 py-3 text-sm font-medium text-white shadow-[0_16px_44px_-12px_rgba(6,182,212,0.55)] backdrop-blur-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
