import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight, Flame } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { JOURNAL_ARTICLES } from '../../data/journal';

const POPULAR_NOTES = ['Hinoki', 'Cardamom', 'Fig', 'Beeswax', 'Cedar', 'Sea Salt'];

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { products: PRODUCTS.slice(0, 4), articles: [] };

    const matchingProducts = PRODUCTS.filter((p) => {
      const hay = [
        p.name,
        p.subtitle,
        p.scentFamily,
        p.mood,
        p.category,
        ...p.notes.top,
        ...p.notes.heart,
        ...p.notes.base,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    const matchingArticles = JOURNAL_ARTICLES.filter((a) =>
      `${a.title} ${a.category} ${a.excerpt}`.toLowerCase().includes(q)
    );

    return { products: matchingProducts, articles: matchingArticles };
  }, [query]);

  const goToProduct = (slug) => {
    setSearchOpen(false);
    setQuery('');
    navigate(`/product/${slug}`);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-[#1F1A17]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E7DDD0] bg-[#FAF7F2] shadow-2xl"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-[#E7DDD0] px-5 py-4">
              <Search className="h-5 w-5 text-[#B86B35]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search scents, notes (hinoki, cardamom, fig), or vessel types..."
                className="w-full bg-transparent text-sm text-[#1F1A17] placeholder-[#9E8D7B] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-full p-1.5 text-[#7A6D61] hover:bg-[#F2ECE1] hover:text-[#1F1A17]"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Popular Tags */}
            <div className="border-b border-[#E7DDD0] bg-[#F2ECE1]/60 px-5 py-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
                  Popular Notes:
                </span>
                {POPULAR_NOTES.map((note) => (
                  <button
                    key={note}
                    type="button"
                    onClick={() => setQuery(note)}
                    className="rounded-full border border-[#D4C5B3] bg-[#FAF7F2] px-2.5 py-0.5 text-xs text-[#4A3F35] transition hover:border-[#B86B35] hover:text-[#B86B35]"
                  >
                    {note}
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-5">
              {results.products.length === 0 && results.articles.length === 0 ? (
                <div className="py-10 text-center">
                  <Flame className="mx-auto h-7 w-7 text-[#C7B9A8]" />
                  <p className="mt-2 font-serif text-xl text-[#1F1A17]">
                    No scents matched "{query}"
                  </p>
                  <p className="mt-1 text-xs text-[#7A6D61]">
                    Try searching by botanical note or craft your own blend in Custom Studio.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
                      {query ? `Matching Vessels (${results.products.length})` : 'Curated Favorites'}
                    </p>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {results.products.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => goToProduct(p.slug)}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7DDD0] bg-white/80 p-3 text-left transition hover:border-[#B86B35] hover:bg-white"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="h-8 w-8 shrink-0 rounded-lg border border-black/10"
                              style={{ backgroundColor: p.vesselColor }}
                            />
                            <div>
                              <p className="font-serif text-base font-semibold text-[#1F1A17]">
                                {p.name}
                              </p>
                              <p className="text-xs text-[#7A6D61]">
                                ${p.price} · {p.scentFamily}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-[#9E8D7B]" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {results.articles.length > 0 && (
                    <div>
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
                        Journal & Burn Care
                      </p>
                      <div className="space-y-2">
                        {results.articles.map((art) => (
                          <button
                            key={art.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              navigate('/journal');
                            }}
                            className="flex w-full items-center justify-between rounded-xl border border-[#E7DDD0] bg-[#F2ECE1]/60 px-4 py-2.5 text-left text-xs hover:border-[#B86B35]"
                          >
                            <span className="font-medium text-[#1F1A17]">{art.title}</span>
                            <span className="font-mono text-[10px] text-[#7A6D61]">
                              {art.readTime}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
