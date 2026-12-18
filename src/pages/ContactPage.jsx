import React, { useState } from 'react';
import { MapPin, Clock, Mail, Phone, CheckCircle2, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { addToast } = useStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'General & Order Concierge',
    volume: 'Under 25 vessels',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please share your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 12)
      next.message = 'Please include a short note (at least 12 characters).';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
    addToast('Inquiry received! Our concierge responds within 1 business day.');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#E7DDD0] pb-8">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
          Concierge & Trade
        </span>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
          Contact & Wholesale Atelier
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4A3F35]">
          Reach out for order guidance, custom wedding favors, boutique stockist
          partnerships, or private scent-blending workshops in Portland and Brooklyn.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Studio Locations */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-[#E7DDD0] bg-[#F2ECE1]/70 p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#1F1A17]">
              Portland Pour House & Flagship
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-[#4A3F35]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B86B35]" />
                <span>418 NW 11th Ave, Pearl District, Portland, OR 97209</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#B86B35]" />
                <span>Tue–Sun · 10:00 AM – 6:30 PM PST</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B86B35]" />
                <span>+1 (503) 555-0194</span>
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E7DDD0] bg-[#F2ECE1]/70 p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#1F1A17]">
              Brooklyn Scent Bar
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-[#4A3F35]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B86B35]" />
                <span>92 Wythe Ave, Williamsburg, Brooklyn, NY 11249</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#B86B35]" />
                <span>Wed–Sun · 11:00 AM – 7:00 PM EST</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B86B35]" />
                <span>concierge@maisonsolene.com</span>
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E7DDD0] bg-[#1F1A17] p-6 text-[#FAF7F2]">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D48C46]">
              Hospitality & Bespoke Events
            </span>
            <p className="mt-2 font-serif text-xl">
              Custom-labeled vessels start at 24 units with 10-day studio turnaround.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#E7DDD0] bg-white/85 p-6 sm:p-10 shadow-warm">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#5E6B58]" />
                <h2 className="mt-4 font-serif text-3xl font-semibold text-[#1F1A17]">
                  Thank you, {form.name}
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#4A3F35]">
                  Your inquiry regarding <strong>{form.topic}</strong> has been logged
                  with our studio concierge. Expect a thoughtful reply at{' '}
                  <strong>{form.email}</strong> within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      email: '',
                      topic: 'General & Order Concierge',
                      volume: 'Under 25 vessels',
                      message: '',
                    });
                  }}
                  className="mt-6 rounded-full border border-[#1F1A17] px-6 py-2.5 text-xs font-medium text-[#1F1A17] hover:bg-[#1F1A17] hover:text-white transition"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-serif text-3xl font-semibold text-[#1F1A17]">
                  Send Us a Note
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-[#4A3F35]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Clara Vance"
                      className="mt-1.5 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4A3F35]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="clara@domain.com"
                      className="mt-1.5 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-[#4A3F35]">
                      Inquiry Topic
                    </label>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
                    >
                      <option>General & Order Concierge</option>
                      <option>Wedding & Private Event Favors</option>
                      <option>Boutique Wholesale / Stockist</option>
                      <option>Vessel Refill Program</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4A3F35]">
                      Estimated Quantity
                    </label>
                    <select
                      value={form.volume}
                      onChange={(e) => setForm({ ...form, volume: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
                    >
                      <option>Under 25 vessels</option>
                      <option>25–100 bespoke vessels</option>
                      <option>100+ hospitality / wholesale</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#4A3F35]">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your space, event date, or preferred scent families..."
                    className="mt-1.5 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1F1A17] px-7 py-3.5 text-sm font-medium text-[#FAF7F2] transition hover:bg-[#B86B35]"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit Concierge Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
