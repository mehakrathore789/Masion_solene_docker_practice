import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag, Star, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import CandleArtwork from './CandleArtwork';
import { useStore } from '../../context/StoreContext';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, wishlist, setQuickViewProduct } = useStore();
  const [hovered, setHovered] = useState(false);
  const isSaved = wishlist.includes(product.id);
  const defaultVariant = product.variants[1] || product.variants[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col rounded-2xl border border-[#E7DDD0] bg-[#FAF7F2] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4C5B3] hover:shadow-warm"
    >
      {/* Visual Stage */}
      <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-b from-[#F2ECE1] to-[#ECE3D4] p-4 pt-6">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A6D61]">
            {product.scentFamily}
          </span>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF7F2]/85 text-[#4A3F35] backdrop-blur transition hover:scale-105 hover:bg-white"
          >
            <Heart
              className={`h-4 w-4 transition ${
                isSaved ? 'fill-[#B86B35] text-[#B86B35]' : 'text-[#4A3F35]'
              }`}
            />
          </button>
        </div>

        <Link to={`/product/${product.slug}`} className="block">
          <CandleArtwork
            shape={product.shape}
            vesselColor={product.vesselColor}
            waxColor={product.waxColor}
            accentColor={product.accentColor}
            wickType={product.wickType.toLowerCase().includes('wood') ? 'cedar' : 'cotton'}
            lit={hovered || product.bestseller}
            labelTitle={product.name.split('&')[0].trim()}
            labelSub={product.burnTime}
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Badges */}
        <div className="absolute bottom-3 left-4 flex flex-wrap gap-1.5">
          {!product.inStock ? (
            <span className="rounded-full bg-[#1F1A17] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#FAF7F2]">
              Batch Resting
            </span>
          ) : product.bestseller ? (
            <span className="rounded-full bg-[#B86B35]/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#8E4D22]">
              Bestseller
            </span>
          ) : null}
        </div>

        {/* Quick View Pill on Hover */}
        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-[#FAF7F2]/95 px-3 py-1.5 text-xs font-medium text-[#1F1A17] shadow-sm backdrop-blur transition-all duration-200 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 hover:bg-[#1F1A17] hover:text-[#FAF7F2]"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Product Copy & Actions */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="text-xs text-[#7A6D61]">{product.category}</span>
            <span className="flex items-center gap-1 text-xs font-medium text-[#4A3F35]">
              <Star className="h-3.5 w-3.5 fill-[#D48C46] text-[#D48C46]" />
              {product.rating.toFixed(1)}
              <span className="text-[#9E8D7B]">({product.reviewCount})</span>
            </span>
          </div>

          <Link to={`/product/${product.slug}`}>
            <h3 className="font-serif text-xl font-semibold text-[#1F1A17] transition group-hover:text-[#B86B35]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-xs leading-relaxed text-[#7A6D61] line-clamp-2">
            {product.subtitle}
          </p>

          {/* Key Scent Notes */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[...product.notes.top.slice(0, 1), ...product.notes.heart.slice(0, 1), ...product.notes.base.slice(0, 1)].map(
              (note) => (
                <span
                  key={note}
                  className="rounded-md bg-[#F2ECE1] px-2 py-0.5 text-[11px] text-[#4A3F35]"
                >
                  {note}
                </span>
              )
            )}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#E7DDD0] pt-4">
          <div>
            <p className="text-base font-semibold text-[#1F1A17]">
              ${defaultVariant.price}
            </p>
            <p className="flex items-center gap-1 font-mono text-[10px] text-[#7A6D61]">
              <Clock className="h-3 w-3" />
              {defaultVariant.burnTime}
            </p>
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() =>
              addToCart(product, defaultVariant.label, defaultVariant.price, 1)
            }
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
              product.inStock
                ? 'bg-[#1F1A17] text-[#FAF7F2] hover:bg-[#B86B35]'
                : 'cursor-not-allowed bg-[#E7DDD0] text-[#7A6D61]'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{product.inStock ? 'Add to Bag' : 'Sold Out'}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
