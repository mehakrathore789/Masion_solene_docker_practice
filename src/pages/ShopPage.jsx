import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  Check,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, SCENT_FAMILIES } from '../data/products';
import ProductCard from '../components/common/ProductCard';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';
  const initialFamily = searchParams.get('family') || 'All';

  const [category, setCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [family, setFamily] = useState(
    SCENT_FAMILIES.includes(initialFamily) ? initialFamily : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [maxPrice, setMaxPrice] = useState(80);
  const [isFiltering, setIsFiltering] = useState(false);

  useEffect(() => {
    const urlCat = searchParams.get('category');
    const urlFam = searchParams.get('family');
    if (urlCat && CATEGORIES.includes(urlCat)) setCategory(urlCat);
    if (urlFam && SCENT_FAMILIES.includes(urlFam)) setFamily(urlFam);
  }, [searchParams]);

  // Brief tactile loading pulse when switching major category filters
  const triggerFilterFeedback = () => {
    setIsFiltering(true);
    setTimeout(() => setIsFiltering(false), 180);
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    triggerFilterFeedback();
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const handleFamilyChange = (fam) => {
    setFamily(fam);
    triggerFilterFeedback();
    const next = new URLSearchParams(searchParams);
    if (fam === 'All') next.delete('family');
    else next.set('family', fam);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setCategory('All');
    setFamily('All');
    setSearchQuery('');
    setSortBy('featured');
    setOnlyInStock(false);
    setMaxPrice(80);
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (family !== 'All' && p.scentFamily !== family) return false;
      if (onlyInStock && !p.inStock) return false;
      if (p.price > maxPrice) return false;

      if (q) {
        const searchable = [
          p.name,
          p.subtitle,
          p.description,
          p.scentFamily,
          p.mood,
          ...p.notes.top,
          ...p.notes.heart,
          ...p.notes.base,
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'bestseller') return Number(b.bestseller) - Number(a.bestseller);
      return Number(b.featured) - Number(a.featured);
    });
  }, [category, family, searchQuery, sortBy, onlyInStock, maxPrice]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-[#E7DDD0] pb-8">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
          Botanical Fragrance Catalog
        </span>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
              Candles, Diffusers & Ritual Care
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#4A3F35]">
              Hand-poured in small numbered batches. Filter by vessel type, scent
              family, or search directly for botanical notes like hinoki, fig, or
              cardamom.
            </p>
          </div>
          <p className="font-mono text-xs text-[#7A6D61]">
            Showing <strong className="text-[#1F1A17]">{filteredProducts.length}</strong> of{' '}
            {PRODUCTS.length} studio pieces
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-7 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                category === cat
                  ? 'bg-[#1F1A17] text-[#FAF7F2]'
                  : 'border border-[#D4C5B3] bg-[#FAF7F2] text-[#4A3F35] hover:border-[#1F1A17]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#E7DDD0] bg-[#F2ECE1]/70 p-4 lg:grid-cols-12 lg:items-center">
        {/* Search */}
        <div className="relative lg:col-span-4">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A6D61]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by scent, mood, or botanical note..."
            className="w-full rounded-full border border-[#D4C5B3] bg-[#FAF7F2] py-2.5 pl-10 pr-4 text-xs text-[#1F1A17] placeholder-[#9E8D7B] focus:border-[#B86B35] focus:outline-none"
          />
        </div>

        {/* Scent Family Pills */}
        <div className="flex flex-wrap items-center gap-1.5 lg:col-span-5">
          <span className="mr-1 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
            <SlidersHorizontal className="h-3 w-3" />
            Notes:
          </span>
          {SCENT_FAMILIES.map((fam) => (
            <button
              key={fam}
              type="button"
              onClick={() => handleFamilyChange(fam)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                family === fam
                  ? 'bg-[#B86B35] text-white'
                  : 'bg-[#FAF7F2] text-[#4A3F35] hover:bg-white'
              }`}
            >
              {fam}
            </button>
          ))}
        </div>

        {/* Sort & Stock */}
        <div className="flex flex-wrap items-center justify-between gap-3 lg:col-span-3 lg:justify-end">
          <button
            type="button"
            onClick={() => setOnlyInStock((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
              onlyInStock
                ? 'border-[#5E6B58] bg-[#5E6B58] text-white'
                : 'border-[#D4C5B3] bg-[#FAF7F2] text-[#4A3F35]'
            }`}
          >
            {onlyInStock && <Check className="h-3 w-3" />}
            <span>In Stock Only</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="rounded-full border border-[#D4C5B3] bg-[#FAF7F2] px-3.5 py-2 text-xs text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="bestseller">Sort: Bestsellers</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Max Price Slider */}
        <div className="flex items-center justify-between gap-4 border-t border-[#E7DDD0] pt-3 lg:col-span-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
              Max Price: <strong className="text-[#1F1A17]">${maxPrice}</strong>
            </span>
            <input
              type="range"
              min="30"
              max="80"
              step="2"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="h-1.5 w-36 accent-[#B86B35]"
            />
          </div>

          {(category !== 'All' ||
            family !== 'All' ||
            searchQuery ||
            onlyInStock ||
            maxPrice < 80) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B86B35] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid or Loading/Empty State */}
      {isFiltering ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-[420px] animate-pulse rounded-2xl border border-[#E7DDD0] bg-[#F2ECE1]"
            />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="mt-14 flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#D4C5B3] bg-[#F2ECE1]/40 px-6 py-16 text-center">
          <Sparkles className="h-8 w-8 text-[#B86B35]" />
          <h2 className="mt-4 font-serif text-3xl font-semibold text-[#1F1A17]">
            No vessels match those exact notes
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#7A6D61]">
            Try broadening your scent family or price ceiling, or compose your exact
            botanical blend inside our Custom Candle Studio.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F1A17] px-6 py-3 text-xs font-medium text-[#FAF7F2] hover:bg-[#B86B35] transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
