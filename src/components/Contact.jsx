import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';

const STORE_INFO = [
  {
    icon: MapPin,
    label: 'Flagship Gallery',
    value: '42 Marine Drive Boulevard, Indiranagar, Bengaluru 560038',
  },
  {
    icon: Phone,
    label: 'Phone & WhatsApp',
    value: '+91 80 4128 9340',
  },
  {
    icon: Mail,
    label: 'Email Support',
    value: 'hello@aquaworld.in',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Tue – Sun: 10:00 AM – 8:30 PM (Closed Mondays)',
  },
];

export default function Contact({ onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onNotify(`Thanks, ${form.name.trim()}! Your inquiry has been sent to our aquarists.`);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Store Info */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <MessageSquare className="h-3.5 w-3.5" />
            Contact Us
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ask Our Aquatic Specialists
          </h2>
          <p className="mt-3 text-slate-300">
            Need compatibility advice, custom reef plumbing, or safe live-fish shipping updates?
            Reach out and we&apos;ll reply within a few hours.
          </p>

          <div className="mt-8 space-y-4">
            {STORE_INFO.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-slate-900/45 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-card rounded-3xl p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold text-white">Send an Inquiry</h3>
            <p className="mt-1 text-sm text-slate-400">
              Share your tank size, favorite species, or setup question below.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  placeholder="Rohan Mehta"
                  className={`w-full rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-500/20 ${
                    errors.name ? 'border-rose-400/70' : 'border-white/[0.1]'
                  }`}
                />
                {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                  }}
                  placeholder="rohan@example.com"
                  className={`w-full rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-500/20 ${
                    errors.email ? 'border-rose-400/70' : 'border-white/[0.1]'
                  }`}
                />
                {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                }}
                placeholder="Tell us about your aquarium setup, water type, or species you're looking for..."
                className={`w-full resize-y rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-500/20 ${
                  errors.message ? 'border-rose-400/70' : 'border-white/[0.1]'
                }`}
              />
              {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="btn-ocean mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-slate-950 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>Send Inquiry</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
