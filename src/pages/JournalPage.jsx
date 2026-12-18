import React, { useState } from 'react';
import { Clock, BookOpen, X, Flame, Scissors, Wind } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { JOURNAL_ARTICLES } from '../data/journal';

export default function JournalPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);

  const categories = ['All', 'Burn Rituals', 'Care Guide', 'Scent Architecture', 'Sustainability'];

  const visibleArticles =
    selectedCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E7DDD0] pb-8">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
          Atelier Field Notes
        </span>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
          Candle Care & Scent Journal
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4A3F35]">
          Practical rituals to prevent wax tunneling, eliminate soot, zone your
          home by fragrance family, and give spent ceramic vessels a second life.
        </p>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'bg-[#1F1A17] text-[#FAF7F2]'
                  : 'border border-[#D4C5B3] bg-[#FAF7F2] text-[#4A3F35] hover:border-[#1F1A17]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Quick 3-Rule Burn Guide Banner */}
      <div className="mt-8 grid grid-cols-1 gap-4 rounded-3xl border border-[#E7DDD0] bg-[#F2ECE1] p-6 md:grid-cols-3">
        {[
          {
            icon: Flame,
            title: '1. The 3-Hour First Burn',
            text: 'Allow melted wax to reach the stoneware edge on burn #1 to establish clean thermal memory.',
          },
          {
            icon: Scissors,
            title: '2. Trim to 1/4 Inch',
            text: 'Trim cool cotton wicks before every lighting for a steady, soot-free golden flame.',
          },
          {
            icon: Wind,
            title: '3. Snuff, Never Blow',
            text: 'Use a bell snuffer to extinguish cleanly without smoke displacing delicate heart notes.',
          },
        ].map((rule) => (
          <div key={rule.title} className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[#B86B35]">
              <rule.icon className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#1F1A17]">
                {rule.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#4A3F35]">
                {rule.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleArticles.map((art) => (
          <article
            key={art.id}
            className="flex flex-col justify-between rounded-3xl border border-[#E7DDD0] bg-white/80 p-7 transition hover:border-[#B86B35] hover:shadow-warm"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
                <span
                  className="rounded-full px-2.5 py-0.5 text-white"
                  style={{ backgroundColor: art.accent }}
                >
                  {art.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {art.readTime} · {art.date}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-semibold leading-snug text-[#1F1A17]">
                {art.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A3F35]">
                {art.excerpt}
              </p>
            </div>

            <div className="mt-6 border-t border-[#E7DDD0] pt-4">
              <button
                type="button"
                onClick={() => setActiveArticle(art)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#B86B35] hover:text-[#1F1A17] transition"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Read Full Guide</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 bg-[#1F1A17]/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E7DDD0] bg-[#FAF7F2] p-7 sm:p-10 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute right-5 top-5 rounded-full p-2 text-[#4A3F35] hover:bg-[#F2ECE1]"
                aria-label="Close article"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B86B35]">
                {activeArticle.category} · {activeArticle.readTime}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1F1A17] sm:text-4xl">
                {activeArticle.title}
              </h2>
              <p className="mt-2 text-xs text-[#7A6D61]">{activeArticle.date}</p>

              <div className="mt-6 space-y-4 border-t border-[#E7DDD0] pt-6 text-sm leading-relaxed text-[#4A3F35]">
                {activeArticle.sections.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
