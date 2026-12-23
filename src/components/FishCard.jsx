import { useState } from 'react';
import { Check, Plus, Sparkles, Waves } from 'lucide-react';
import { formatINR } from '../data/fishes';

export default function FishCard({ fish, onAddToCart }) {
  const [justAdded, setJustAdded] = useState(false);

  const discount =
    fish.originalPrice && fish.originalPrice > fish.price
      ? Math.round(((fish.originalPrice - fish.price) / fish.originalPrice) * 100)
      : 0;

  const isSaltwater = fish.waterType === 'Saltwater';

  const handleAdd = () => {
    onAddToCart(fish);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  const temperamentStyle =
    fish.temperament === 'Aggressive'
      ? 'border-rose-400/25 bg-rose-500/10 text-rose-300'
      : fish.temperament === 'Semi-Aggressive'
        ? 'border-amber-400/25 bg-amber-500/10 text-amber-300'
        : 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300';

  return (
    <article className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl">
      {/* Image Container with Hover Zoom */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
        <img
          src={fish.image}
          alt={fish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#020617]/80 to-transparent" />

        {/* Top Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${
              isSaltwater
                ? 'border-sky-400/35 bg-sky-950/75 text-sky-200'
                : 'border-teal-400/35 bg-teal-950/75 text-teal-200'
            }`}
          >
            <Waves className="h-3 w-3" />
            {fish.waterType}
          </span>

          {fish.isRare && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-950/80 px-2.5 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur-md">
              <Sparkles className="h-3 w-3" />
              Rare
            </span>
          )}
        </div>

        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-cyan-400/95 px-2.5 py-1 text-[11px] font-bold text-slate-950 shadow-sm">
            -{discount}%
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
              {fish.name}
            </h3>
            <p className="text-xs italic text-slate-400">{fish.scientificName}</p>
          </div>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${temperamentStyle}`}
          >
            {fish.temperament}
          </span>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-slate-300/90 line-clamp-2">
          {fish.description}
        </p>

        {/* Micro Specs */}
        <div className="mb-5 flex flex-wrap gap-2 text-[11px] text-slate-400">
          <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1">
            {fish.temp}
          </span>
          <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1">
            pH {fish.ph}
          </span>
          <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1">
            Min {fish.minTank}
          </span>
        </div>

        {/* Price + Action */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-white">{formatINR(fish.price)}</span>
              {fish.originalPrice && fish.originalPrice > fish.price && (
                <span className="text-xs text-slate-500 line-through">
                  {formatINR(fish.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 ${
              justAdded
                ? 'bg-emerald-500 text-slate-950 shadow-[0_6px_20px_-6px_rgba(16,185,129,0.65)]'
                : 'btn-ocean text-slate-950'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[3]" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5 stroke-[2.6]" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
