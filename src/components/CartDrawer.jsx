import { useState, useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, CheckCircle2, Truck } from 'lucide-react';
import { formatINR } from '../data/fishes';

const FREE_SHIPPING_THRESHOLD = 5000;

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNotify,
}) {
  const [orderPlaced, setOrderPlaced] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setOrderPlaced(null);
      return;
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 299;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckout = () => {
    const refId = `AQW-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({ id: refId, total, count: items.reduce((s, i) => s + i.qty, 0) });
    onClearCart();
    onNotify(`Demo order ${refId} confirmed!`);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="animate-drawer relative flex h-full w-full max-w-md flex-col border-l border-white/[0.08] bg-[#040b1a]/95 backdrop-blur-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-cyan-300" />
            <h2 className="text-lg font-bold text-white">Your Tank Cart</h2>
            <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">
              {items.reduce((s, i) => s + i.qty, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {orderPlaced ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-400/30">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Order Reserved!</h3>
            <p className="mt-2 text-sm text-slate-300">
              Your mock checkout for {orderPlaced.count} specimen{orderPlaced.count > 1 ? 's' : ''} totaling{' '}
              <span className="font-semibold text-white">{formatINR(orderPlaced.total)}</span> is confirmed.
            </p>
            <div className="mt-5 rounded-xl border border-white/[0.08] bg-slate-900/80 px-5 py-3 text-xs text-slate-400">
              Order ID: <span className="font-mono text-sm font-bold text-cyan-300">{orderPlaced.id}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="btn-ocean mt-7 rounded-xl px-6 py-3 text-sm font-semibold text-slate-950"
            >
              Continue Exploring
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/[0.08] bg-slate-900/70 text-slate-400">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-bold text-white">Your cart is empty</h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Add vibrant freshwater, saltwater, or rare collector species to start building your aquarium.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-ocean mt-6 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-950"
            >
              Browse Live Fish
            </button>
          </div>
        ) : (
          <>
            {/* Free Shipping Progress */}
            <div className="border-b border-white/[0.08] bg-slate-900/40 px-6 py-3.5">
              <div className="mb-2 flex items-center gap-2 text-xs text-slate-300">
                <Truck className="h-3.5 w-3.5 text-cyan-300" />
                {remainingForFree > 0 ? (
                  <span>
                    Add <strong className="text-white">{formatINR(remainingForFree)}</strong> more for free insulated air shipping
                  </span>
                ) : (
                  <span className="font-medium text-emerald-300">
                    Unlocked free insulated live-fish air shipping!
                  </span>
                )}
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Cart Items */}
            <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3.5 rounded-2xl border border-white/[0.07] bg-slate-900/55 p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover bg-slate-950"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-bold text-white">{item.name}</h4>
                        <p className="text-[11px] text-slate-400">{item.waterType}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-lg p-1 text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-lg border border-white/[0.1] bg-slate-950/70">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center text-slate-300 hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-white">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center text-slate-300 hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-cyan-200">
                        {formatINR(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Footer Totals */}
            <div className="border-t border-white/[0.08] bg-[#020617]/90 px-6 py-5 space-y-3">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Subtotal</span>
                <span className="font-semibold text-white">{formatINR(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Insulated Live Shipping</span>
                <span className={shipping === 0 ? 'font-semibold text-emerald-300' : 'text-white'}>
                  {shipping === 0 ? 'FREE' : formatINR(shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 text-base font-bold text-white">
                <span>Estimated Total</span>
                <span className="text-xl text-cyan-300">{formatINR(total)}</span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="btn-ocean mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-slate-950"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-center text-[11px] text-slate-500">
                Demo store — no payment is charged.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
