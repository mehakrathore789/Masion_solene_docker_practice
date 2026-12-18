import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  Heart,
  Star,
  Clock,
  Flame,
  ChevronDown,
  Plus,
  Minus,
  Check,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import CandleArtwork from '../components/common/CandleArtwork';
import ProductCard from '../components/common/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [litPreview, setLitPreview] = useState(true);
  const [openAccordion, setOpenAccordion] = useState('ingredients');

  useEffect(() => {
    if (product) {
      setSelectedVariantIdx(product.variants.length > 1 ? 1 : 0);
      setQty(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-[#1F1A17]">
          Vessel Not Found
        </h1>
        <p className="mt-3 text-sm text-[#7A6D61]">
          That candle batch may have been retired or moved.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F1A17] px-6 py-3 text-xs font-medium text-[#FAF7F2]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalog
        </Link>
      </div>
    );
  }

  const variant = product.variants[selectedVariantIdx] || product.variants[0];
  const isSaved = wishlist.includes(product.id);
  const pairings = PRODUCTS.filter((p) => product.pairings?.includes(p.id));

  const accordions = [
    {
      id: 'ingredients',
      title: 'Wax Blend & Botanical Formulation',
      body: `${product.waxBlend}. Scented at a 11% botanical oil load with ${product.wickType}. Completely free of paraffin, phthalates, parabens, and synthetic dyes.`,
    },
    {
      id: 'care',
      title: 'Studio Burn Care & Memory Ring',
      body: `${product.burnTip} Always trim cotton wicks to 1/4 inch before lighting and discontinue use when 1/4 inch of wax remains at the bottom of the vessel.`,
    },
    {
      id: 'refill',
      title: 'Shipping & $12 Refill Program',
      body: 'Orders ship carbon-neutral within 24–48 hours. Save 3 clean empty stoneware vessels and return them via your Collector Dashboard for $36 in refill studio credit.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#7A6D61] hover:text-[#1F1A17] transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to All Vessels</span>
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Gallery / Interactive Flame Stage */}
        <div className="lg:col-span-6">
          <div className="sticky top-28 rounded-[2rem] border border-[#E7DDD0] bg-gradient-to-b from-[#F2ECE1] to-[#E9DFCE] p-8 sm:p-12">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A6D61]">
                {product.batchCode}
              </span>
              <button
                type="button"
                onClick={() => setLitPreview((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C5B3] bg-[#FAF7F2] px-3 py-1 text-[11px] font-medium text-[#4A3F35] hover:border-[#B86B35]"
              >
                <Flame
                  className={`h-3.5 w-3.5 ${
                    litPreview ? 'text-[#B86B35]' : 'text-[#9E8D7B]'
                  }`}
                />
                <span>{litPreview ? 'Flame Lit' : 'Extinguished'}</span>
              </button>
            </div>

            <div className="my-6">
              <CandleArtwork
                shape={product.shape}
                vesselColor={product.vesselColor}
                waxColor={product.waxColor}
                accentColor={product.accentColor}
                wickType={product.wickType.toLowerCase().includes('wood') ? 'cedar' : 'cotton'}
                lit={litPreview}
                size="lg"
                labelTitle={product.name.split('&')[0].trim()}
                labelSub={variant.burnTime}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D4C5B3]/70 pt-4 text-xs text-[#4A3F35]">
              <span>Finish: {product.vesselFinish}</span>
              <span className="font-mono">{product.weight}</span>
            </div>
          </div>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#F2ECE1] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#B86B35]">
              {product.scentFamily}
            </span>
            <span className="text-xs text-[#7A6D61]">{product.category}</span>
            <span className="ml-auto flex items-center gap-1 text-xs font-medium text-[#1F1A17]">
              <Star className="h-3.5 w-3.5 fill-[#D48C46] text-[#D48C46]" />
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-1 text-base text-[#7A6D61]">{product.subtitle}</p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-serif text-3xl font-semibold text-[#1F1A17]">
              ${variant.price}
            </span>
            <span className="flex items-center gap-1 font-mono text-xs text-[#7A6D61]">
              <Clock className="h-3.5 w-3.5" />
              {variant.burnTime} burn time
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#4A3F35]">
            {product.description}
          </p>

          {/* Scent Architecture Pyramid */}
          <div className="mt-7 rounded-2xl border border-[#E7DDD0] bg-[#F2ECE1]/60 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7A6D61]">
                Olfactory Architecture
              </span>
              {product.intensity > 0 && (
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] text-[#7A6D61]">Throw:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <span
                        key={lvl}
                        className={`h-2 w-4 rounded-full ${
                          lvl <= product.intensity ? 'bg-[#B86B35]' : 'bg-[#D4C5B3]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { label: 'Top Notes', items: product.notes.top },
                { label: 'Heart Notes', items: product.notes.heart },
                { label: 'Base Notes', items: product.notes.base },
              ].map((tier) => (
                <div key={tier.label} className="rounded-xl bg-[#FAF7F2] p-3">
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-[#B86B35]">
                    {tier.label}
                  </span>
                  <p className="mt-1 text-xs font-medium text-[#1F1A17]">
                    {tier.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Vessel Size Variant Selector */}
          <div className="mt-7">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
              Choose Size & Vessel
            </span>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {product.variants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                    selectedVariantIdx === idx
                      ? 'border-[#1F1A17] bg-[#1F1A17] text-[#FAF7F2]'
                      : 'border-[#D4C5B3] bg-white text-[#1F1A17] hover:border-[#1F1A17]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold">{v.label}</span>
                    {selectedVariantIdx === idx && <Check className="h-3.5 w-3.5 text-[#D48C46]" />}
                  </div>
                  <span className="mt-2 font-mono text-[11px] opacity-80">
                    ${v.price} · {v.burnTime}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add to Bag */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-[#D4C5B3] bg-white px-2 py-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2 text-[#4A3F35] hover:text-[#1F1A17]"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[28px] text-center font-mono text-sm font-semibold">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="p-2 text-[#4A3F35] hover:text-[#1F1A17]"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product, variant.label, variant.price, qty)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-sm font-medium transition ${
                product.inStock
                  ? 'bg-[#1F1A17] text-[#FAF7F2] hover:bg-[#B86B35]'
                  : 'cursor-not-allowed bg-[#E7DDD0] text-[#7A6D61]'
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>
                {product.inStock
                  ? `Add to Bag — $${(variant.price * qty).toFixed(2)}`
                  : 'Currently Resting Between Batches'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4C5B3] bg-white text-[#4A3F35] transition hover:border-[#1F1A17]"
              aria-label="Save to wishlist"
            >
              <Heart
                className={`h-4 w-4 ${
                  isSaved ? 'fill-[#B86B35] text-[#B86B35]' : ''
                }`}
              />
            </button>
          </div>

          {/* Accordions */}
          <div className="mt-8 divide-y divide-[#E7DDD0] border-y border-[#E7DDD0]">
            {accordions.map((acc) => {
              const isOpen = openAccordion === acc.id;
              return (
                <div key={acc.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                    className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-[#1F1A17]"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#7A6D61] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-xs leading-relaxed text-[#4A3F35]">
                      {acc.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pairings */}
      {pairings.length > 0 && (
        <section className="mt-20 border-t border-[#E7DDD0] pt-14">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B86B35]">
            Scent Layering
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1F1A17]">
            Complementary Vessels
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pairings.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
