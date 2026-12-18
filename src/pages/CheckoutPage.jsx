import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Lock,
  ArrowLeft,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CheckoutPage() {
  const { cart, cartTotals, placeOrder, user, giftNote } = useStore();
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    address: '',
    city: '',
    postalCode: '',
    country: 'United States',
    cardNumber: '',
    expiry: '',
    cvc: '',
  });

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Valid email required';
    if (form.address.trim().length < 5) next.address = 'Street address required';
    if (!form.city.trim()) next.city = 'City required';
    if (!form.postalCode.trim()) next.postalCode = 'Postal code required';
    if (form.cardNumber.replace(/\s+/g, '').length < 12)
      next.cardNumber = 'Enter simulated 16-digit card';
    if (!/^\d{2}\/\d{2}$/.test(form.expiry.trim()))
      next.expiry = 'Use MM/YY';
    if (form.cvc.trim().length < 3) next.cvc = '3-4 digits';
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
    const order = placeOrder({
      fullName: form.fullName,
      email: form.email,
      address: `${form.address}, ${form.city} ${form.postalCode}`,
    });
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-[2rem] border border-[#E7DDD0] bg-white/90 p-8 sm:p-12 shadow-warm-lg">
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#5E6B58]" />
          <span className="mt-4 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#B86B35]">
            Order Confirmed · Hand-Pouring Queued
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17]">
            Thank you, {confirmedOrder.shippingDetails.fullName}
          </h1>
          <p className="mt-2 text-sm text-[#4A3F35]">
            Order <strong className="font-mono">{confirmedOrder.id}</strong> has
            been logged to your Collector Dashboard.
          </p>

          <div className="mt-6 rounded-2xl border border-[#E7DDD0] bg-[#FAF7F2] p-5 text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-[#7A6D61]">Tracking Code</span>
              <span className="font-mono font-semibold text-[#1F1A17]">
                {confirmedOrder.trackingNumber}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7A6D61]">Shipping Destination</span>
              <span className="text-[#1F1A17]">
                {confirmedOrder.shippingDetails.address}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E7DDD0] pt-2 text-sm font-semibold text-[#1F1A17]">
              <span>Total Paid (Simulated)</span>
              <span>${confirmedOrder.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/dashboard?tab=orders"
              className="rounded-full bg-[#1F1A17] px-6 py-3 text-xs font-medium text-[#FAF7F2] hover:bg-[#B86B35] transition"
            >
              View in Collector Dashboard
            </Link>
            <Link
              to="/shop"
              className="rounded-full border border-[#D4C5B3] px-6 py-3 text-xs font-medium text-[#1F1A17] hover:bg-[#F2ECE1] transition"
            >
              Continue Exploring
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto h-10 w-10 text-[#C7B9A8]" />
        <h1 className="mt-4 font-serif text-3xl font-semibold text-[#1F1A17]">
          Your bag is currently empty
        </h1>
        <p className="mt-2 text-sm text-[#7A6D61]">
          Add candles or bespoke studio blends before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-[#1F1A17] px-6 py-3 text-xs font-medium text-[#FAF7F2]"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#7A6D61] hover:text-[#1F1A17]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return to Shop</span>
      </Link>

      <h1 className="mt-4 font-serif text-4xl font-semibold text-[#1F1A17]">
        Atelier Checkout
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-[#E7DDD0] bg-white/85 p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#1F1A17]">
              Shipping Destination
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#4A3F35]">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#B86B35] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A3F35]">
                  Email for Dispatch Updates *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#B86B35] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#4A3F35]">
                  Street Address *
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="418 NW 11th Ave, Apt 4B"
                  className="mt-1 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#B86B35] focus:outline-none"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-red-600">{errors.address}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A3F35]">
                  City *
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#B86B35] focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A3F35]">
                  Postal Code *
                </label>
                <input
                  type="text"
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#B86B35] focus:outline-none"
                />
                {errors.postalCode && (
                  <p className="mt-1 text-xs text-red-600">{errors.postalCode}</p>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E7DDD0] bg-white/85 p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1A17]">
                Simulated Payment Details
              </h2>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#5E6B58]">
                <Lock className="h-3 w-3" />
                Frontend Demo Mode
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-6">
              <div className="sm:col-span-6">
                <label className="block text-xs font-medium text-[#4A3F35]">
                  Card Number (Demo) *
                </label>
                <input
                  type="text"
                  value={form.cardNumber}
                  onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                  placeholder="4242 4242 4242 4242"
                  className="mt-1 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-3.5 py-2.5 font-mono text-sm focus:border-[#B86B35] focus:outline-none"
                />
                {errors.cardNumber && (
                  <p className="mt-1 text-xs text-red-600">{errors.cardNumber}</p>
                )}
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-medium text-[#4A3F35]">
                  Expiry (MM/YY) *
                </label>
                <input
                  type="text"
                  value={form.expiry}
                  onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                  placeholder="09/29"
                  className="mt-1 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-3.5 py-2.5 font-mono text-sm focus:border-[#B86B35] focus:outline-none"
                />
                {errors.expiry && (
                  <p className="mt-1 text-xs text-red-600">{errors.expiry}</p>
                )}
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-medium text-[#4A3F35]">
                  CVC *
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={form.cvc}
                  onChange={(e) => setForm({ ...form, cvc: e.target.value })}
                  placeholder="424"
                  className="mt-1 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-3.5 py-2.5 font-mono text-sm focus:border-[#B86B35] focus:outline-none"
                />
                {errors.cvc && (
                  <p className="mt-1 text-xs text-red-600">{errors.cvc}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1A17] py-4 text-sm font-medium text-[#FAF7F2] transition hover:bg-[#B86B35]"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Place Order — ${cartTotals.total.toFixed(2)}</span>
            </button>
          </div>
        </form>

        {/* Order Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-[#E7DDD0] bg-[#F2ECE1]/80 p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#1F1A17]">
              Order Summary
            </h2>

            <div className="mt-5 space-y-3 border-b border-[#D4C5B3] pb-5">
              {cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex items-start justify-between gap-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#1F1A17]">
                      {item.qty}× {item.name}
                    </p>
                    <p className="text-[#7A6D61]">{item.variantLabel}</p>
                  </div>
                  <span className="font-mono font-medium text-[#1F1A17]">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {giftNote && (
              <div className="mt-4 rounded-xl bg-[#FAF7F2] p-3 text-xs text-[#4A3F35]">
                <span className="font-mono text-[10px] uppercase text-[#B86B35]">
                  Gift Card Note:
                </span>
                <p className="mt-1 italic">“{giftNote}”</p>
              </div>
            )}

            <div className="mt-5 space-y-2 text-xs text-[#4A3F35]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartTotals.subtotal.toFixed(2)}</span>
              </div>
              {cartTotals.discount > 0 && (
                <div className="flex justify-between text-[#5E6B58]">
                  <span>Discount</span>
                  <span>−${cartTotals.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Carbon-Neutral Shipping</span>
                <span>
                  {cartTotals.shipping === 0
                    ? 'Complimentary'
                    : `$${cartTotals.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#D4C5B3] pt-3 text-base font-semibold text-[#1F1A17]">
                <span>Total</span>
                <span>${cartTotals.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
