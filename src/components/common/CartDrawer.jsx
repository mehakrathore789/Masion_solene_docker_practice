import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Tag, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import CandleArtwork from './CandleArtwork';

export default function CartDrawer() {
  const {
    cart,
    cartTotals,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    promoCode,
    applyPromoCode,
    setPromoCode,
    giftNote,
    setGiftNote,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const navigate = useNavigate();

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    if (res.ok) setPromoInput('');
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#1F1A17]/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF7F2] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E7DDD0] px-6 py-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1F1A17]">
                  Your Ritual Bag
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
                  {cartTotals.itemCount} {cartTotals.itemCount === 1 ? 'Vessel' : 'Vessels'} Selected
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full p-2 text-[#4A3F35] transition hover:bg-[#F2ECE1]"
                aria-label="Close bag"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Meter */}
            <div className="border-b border-[#E7DDD0] bg-[#F2ECE1]/70 px-6 py-3">
              <div className="flex items-center justify-between text-xs text-[#4A3F35]">
                {cartTotals.amountToFreeShipping === 0 && cart.length > 0 ? (
                  <span className="font-medium text-[#5E6B58]">
                    ✓ Complimentary carbon-neutral shipping unlocked
                  </span>
                ) : (
                  <span>
                    Add <strong>${cartTotals.amountToFreeShipping.toFixed(2)}</strong> more for free shipping
                  </span>
                )}
                <span className="font-mono text-[10px] text-[#7A6D61]">
                  {cartTotals.freeShippingProgress}%
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E7DDD0]">
                <div
                  className="h-full rounded-full bg-[#B86B35] transition-all duration-500"
                  style={{ width: `${cartTotals.freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F2ECE1] text-[#B86B35]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1F1A17]">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#7A6D61]">
                    Explore our small-batch botanical candles or blend your own bespoke vessel in the Custom Studio.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setCartOpen(false);
                        navigate('/shop');
                      }}
                      className="rounded-full bg-[#1F1A17] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] transition hover:bg-[#B86B35]"
                    >
                      Explore Collection
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCartOpen(false);
                        navigate('/custom-studio');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C5B3] px-5 py-2.5 text-xs font-medium text-[#1F1A17] transition hover:bg-[#F2ECE1]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#B86B35]" />
                      Custom Studio
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.cartKey}
                      className="flex gap-4 rounded-2xl border border-[#E7DDD0] bg-white/70 p-3.5"
                    >
                      <div className="shrink-0 rounded-xl bg-[#F2ECE1] p-1">
                        <CandleArtwork
                          shape={item.shape}
                          vesselColor={item.vesselColor}
                          waxColor={item.waxColor}
                          accentColor={item.accentColor}
                          lit={false}
                          size="sm"
                          labelTitle={item.name.split(' ')[0]}
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif text-lg font-semibold leading-tight text-[#1F1A17]">
                              {item.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.cartKey)}
                              className="text-[#9E8D7B] hover:text-red-600 transition"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-[#7A6D61]">
                            {item.variantLabel}
                          </p>
                          {item.isCustom && item.customSpec && (
                            <p className="mt-1 font-mono text-[10px] text-[#B86B35]">
                              Custom: {item.customSpec.notesSummary}
                            </p>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#E7DDD0] bg-[#FAF7F2]">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.cartKey, -1)}
                              className="p-1.5 text-[#4A3F35] hover:text-[#1F1A17]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[24px] text-center font-mono text-xs font-medium">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.cartKey, 1)}
                              className="p-1.5 text-[#4A3F35] hover:text-[#1F1A17]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#1F1A17]">
                            ${(item.price * item.qty).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Gift Note */}
                  <div className="pt-2">
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
                      Handwritten Gift Card (Complimentary)
                    </label>
                    <textarea
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Add a personal note printed on cotton stock..."
                      className="mt-1.5 w-full rounded-xl border border-[#E7DDD0] bg-white px-3 py-2 text-xs text-[#1F1A17] placeholder-[#9E8D7B] focus:border-[#B86B35] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="border-t border-[#E7DDD0] bg-[#F2ECE1]/70 px-6 py-5">
                {/* Promo Code */}
                <form onSubmit={handlePromoSubmit} className="mb-4 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A6D61]" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (FIRSTFLAME15)"
                      className="w-full rounded-full border border-[#D4C5B3] bg-[#FAF7F2] py-2 pl-9 pr-3 text-xs text-[#1F1A17] placeholder-[#9E8D7B] focus:border-[#B86B35] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full border border-[#1F1A17] px-4 py-2 text-xs font-medium text-[#1F1A17] transition hover:bg-[#1F1A17] hover:text-[#FAF7F2]"
                  >
                    Apply
                  </button>
                </form>

                {promoCode && (
                  <div className="mb-3 flex items-center justify-between rounded-lg bg-[#5E6B58]/15 px-3 py-1.5 text-xs text-[#4A5645]">
                    <span>
                      Code <strong className="font-mono">{promoCode}</strong> active
                    </span>
                    <button
                      type="button"
                      onClick={() => setPromoCode('')}
                      className="text-[11px] underline hover:text-[#1F1A17]"
                    >
                      Remove
                    </button>
                  </div>
                )}

                <div className="space-y-1.5 text-xs text-[#4A3F35]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${cartTotals.subtotal.toFixed(2)}</span>
                  </div>
                  {cartTotals.discount > 0 && (
                    <div className="flex justify-between text-[#5E6B58]">
                      <span>Atelier Savings</span>
                      <span>−${cartTotals.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>
                      {cartTotals.shipping === 0
                        ? 'Complimentary'
                        : `$${cartTotals.shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#D4C5B3] pt-2 text-base font-semibold text-[#1F1A17]">
                    <span>Estimated Total</span>
                    <span>${cartTotals.total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    navigate('/checkout');
                  }}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1A17] py-3.5 text-sm font-medium text-[#FAF7F2] transition hover:bg-[#B86B35]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
