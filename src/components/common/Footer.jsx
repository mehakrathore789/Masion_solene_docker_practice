import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, CheckCircle2, MapPin, Mail, Instagram } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function Footer() {
  const { addToast } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    addToast('Subscribed! Code FIRSTFLAME15 unlocked.');
    setEmail('');
  };

  return (
    <footer className="border-t border-[#E7DDD0] bg-[#1F1A17] text-[#E7DDD0]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4A3F35] bg-[#2D2520] text-[#D48C46]">
                <Flame className="h-4 w-4" />
              </div>
              <div>
                <span className="block font-serif text-2xl font-semibold tracking-wider text-[#FAF7F2]">
                  MAISON SOLÈNE
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E8D7B]">
                  Hand-Poured in Portland & Kyoto Spirit
                </span>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#B9AA99]">
              Small-batch botanical coconut-soy and apiary beeswax candles poured
              into kiln-fired stoneware. Formulated without paraffin, phthalates,
              or synthetic dyes.
            </p>

            {/* Newsletter */}
            <div className="mt-7 max-w-md">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D48C46]">
                Join The Atelier Dispatch
              </p>
              <p className="mt-1 text-xs text-[#9E8D7B]">
                Receive seasonal batch releases and 15% off your first order.
              </p>

              {subscribed ? (
                <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-[#5E6B58]/50 bg-[#5E6B58]/15 px-4 py-3 text-xs text-[#D5E1CE]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9BB28E]" />
                  <span>
                    Welcome to the Atelier. Use{' '}
                    <strong className="font-mono text-[#FAF7F2]">FIRSTFLAME15</strong>{' '}
                    in your bag.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3">
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="you@domain.com"
                      className="w-full rounded-full border border-[#4A3F35] bg-[#2A231F] px-4 py-2.5 text-sm text-[#FAF7F2] placeholder-[#7A6D61] focus:border-[#D48C46] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#B86B35] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] transition hover:bg-[#D48C46]"
                    >
                      <span>Join</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h4 className="font-serif text-lg font-medium text-[#FAF7F2]">
                Collection
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B9AA99]">
                <li>
                  <Link to="/shop" className="hover:text-[#D48C46] transition">
                    All Candles & Mists
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Signature%20Jars"
                    className="hover:text-[#D48C46] transition"
                  >
                    Signature Ceramic Jars
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Sculptural%20Pillars"
                    className="hover:text-[#D48C46] transition"
                  >
                    Fluted Beeswax Pillars
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Diffusers%20%26%20Mists"
                    className="hover:text-[#D48C46] transition"
                  >
                    Reed Diffusers & Mists
                  </Link>
                </li>
                <li>
                  <Link to="/custom-studio" className="hover:text-[#D48C46] transition">
                    Custom Blend Studio
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-medium text-[#FAF7F2]">
                Atelier
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B9AA99]">
                <li>
                  <Link to="/about" className="hover:text-[#D48C46] transition">
                    Our Story & Sourcing
                  </Link>
                </li>
                <li>
                  <Link to="/journal" className="hover:text-[#D48C46] transition">
                    Candle Care Guide
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="hover:text-[#D48C46] transition">
                    Vessel Refill Program
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#D48C46] transition">
                    Hospitality & Wholesale
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-[#D48C46] transition">
                    Collector Sign In
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-serif text-lg font-medium text-[#FAF7F2]">
                Flagship Studios
              </h4>
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#B9AA99]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D48C46]" />
                  <span>
                    <strong className="text-[#FAF7F2]">Portland Pour House</strong>
                    <br />
                    418 NW 11th Ave, Pearl District
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D48C46]" />
                  <span>
                    <strong className="text-[#FAF7F2]">Brooklyn Scent Bar</strong>
                    <br />
                    92 Wythe Ave, Williamsburg
                  </span>
                </p>
                <p className="flex items-center gap-2 pt-1">
                  <Mail className="h-3.5 w-3.5 text-[#D48C46]" />
                  <span>concierge@maisonsolene.com</span>
                </p>
                <p className="flex items-center gap-2">
                  <Instagram className="h-3.5 w-3.5 text-[#D48C46]" />
                  <span>@maisonsolene.atelier</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#342B26] pt-8 text-xs text-[#7A6D61] sm:flex-row">
          <p>© {new Date().getFullYear()} Maison Solène Botanical Wax Atelier. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>IFRA 51st Certified</span>
            <span>·</span>
            <span>100% Paraffin-Free</span>
            <span>·</span>
            <span>Carbon-Neutral Fulfillment</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
