import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ShoppingBag, Heart, Flame, Clock, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import CandleArtwork from './CandleArtwork';

export default function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    wishlist,
  } = useStore();

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedVariantIdx(quickViewProduct.variants.length > 1 ? 1 : 0);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const variant = product.variants[selectedVariantIdx] || product.variants[0];
  const isSaved = wishlist.includes(product.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-[#1F1A17]/60 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl border border-[#E7DDD0] bg-[#FAF7F2] shadow-2xl md:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            className="absolute right-4 top-4 z-20 rounded-full bg-[#FAF7F2]/90 p-2 text-[#4A3F35] hover:bg-[#1F1A17] hover:text-white transition"
            aria-label="Close quick view"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left Visual */}
          <div className="flex flex-col items-center justify-center bg-gradient-to-b from-[#F2ECE1] to-[#E9DFCE] p-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A6D61]">
              {product.batchCode}
            </span>
            <CandleArtwork
              shape={product.shape}
              vesselColor={product.vesselColor}
              waxColor={product.waxColor}
              accentColor={product.accentColor}
              wickType={product.wickType.toLowerCase().includes('wood') ? 'cedar' : 'cotton'}
              lit={true}
              size="lg"
              labelTitle={product.name.split('&')[0].trim()}
              labelSub={variant.burnTime}
            />
            <p className="mt-2 text-center text-xs text-[#7A6D61]">
              {product.vesselFinish}
            </p>
          </div>

          {/* Right Details */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#F2ECE1] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#B86B35]">
                  {product.scentFamily}
                </span>
                <span className="text-xs text-[#7A6D61]">{product.mood} Mood</span>
              </div>

              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1F1A17]">
                {product.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A3F35]">
                {product.description}
              </p>

              {/* Scent Pyramid Compact */}
              <div className="mt-4 rounded-xl border border-[#E7DDD0] bg-[#F2ECE1]/60 p-3.5 text-xs">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <span className="block font-mono text-[9px] uppercase text-[#7A6D61]">
                      Top
                    </span>
                    <span className="font-medium text-[#1F1A17]">
                      {product.notes.top[0]}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] uppercase text-[#7A6D61]">
                      Heart
                    </span>
                    <span className="font-medium text-[#1F1A17]">
                      {product.notes.heart[0]}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] uppercase text-[#7A6D61]">
                      Base
                    </span>
                    <span className="font-medium text-[#1F1A17]">
                      {product.notes.base[0]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Variant Selector */}
              <div className="mt-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
                  Select Vessel Size
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                        selectedVariantIdx === idx
                          ? 'border-[#1F1A17] bg-[#1F1A17] text-[#FAF7F2]'
                          : 'border-[#D4C5B3] bg-white text-[#4A3F35] hover:border-[#1F1A17]'
                      }`}
                    >
                      <span className="block font-medium">{v.label}</span>
                      <span className="font-mono text-[10px] opacity-80">
                        ${v.price} · {v.burnTime}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 space-y-3 border-t border-[#E7DDD0] pt-4">
              <div className="flex items-center justify-between text-xs text-[#7A6D61]">
                <span className="flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-[#B86B35]" />
                  {product.wickType}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Clock className="h-3.5 w-3.5" />
                  {variant.burnTime}
                </span>
              </div>

              <div className="flex gap-2.5">
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => {
                    addToCart(product, variant.label, variant.price, 1);
                    setQuickViewProduct(null);
                  }}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-xs font-medium transition ${
                    product.inStock
                      ? 'bg-[#1F1A17] text-[#FAF7F2] hover:bg-[#B86B35]'
                      : 'cursor-not-allowed bg-[#E7DDD0] text-[#7A6D61]'
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>
                    {product.inStock ? `Add to Bag — $${variant.price}` : 'Batch Resting'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4C5B3] text-[#4A3F35] transition hover:border-[#1F1A17]"
                  aria-label="Toggle wishlist"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isSaved ? 'fill-[#B86B35] text-[#B86B35]' : ''
                    }`}
                  />
                </button>
              </div>

              <Link
                to={`/product/${product.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#B86B35] hover:underline"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>View Full Scent Architecture & Burn Guide</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
