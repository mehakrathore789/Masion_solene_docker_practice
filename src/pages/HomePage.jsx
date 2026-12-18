import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Flame,
  Leaf,
  Recycle,
  ShieldCheck,
  Star,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import heroCandleImg from '../assets/images/hero-candle.jpg';
import amberCandleImg from '../assets/images/amber-candle.jpg';
import { PRODUCTS } from '../data/products';
import { SCENT_COLLECTIONS, CRAFT_PILLARS } from '../data/collections';
import { JOURNAL_ARTICLES } from '../data/journal';
import ProductCard from '../components/common/ProductCard';
import CandleArtwork from '../components/common/CandleArtwork';
import { useStore } from '../context/StoreContext';

const TESTIMONIALS = [
  {
    name: 'Elena Rostova',
    city: 'Seattle, WA',
    scent: 'Hinoki & Smoked Cypress',
    quote:
      'Finally a cedar candle that smells like damp Pacific Northwest forest rather than synthetic cologne. The stoneware vessel now holds my morning espresso.',
  },
  {
    name: 'Marcus Sterling',
    city: 'Brooklyn, NY',
    scent: 'Roasted Cardamom & Labdanum',
    quote:
      'The crackling wood wick fills our reading room with a gentle hearth sound. Burns evenly edge-to-edge with zero soot on the amber glass.',
  },
  {
    name: 'Sora Takahashi',
    city: 'San Francisco, CA',
    scent: 'Custom Blend · Bergamot & Hinoki',
    quote:
      'Used the Custom Studio to blend our wedding favor candles with our monogram. Guests still ask where we commissioned them.',
  },
];

export default function HomePage() {
  const [activeCraftIdx, setActiveCraftIdx] = useState(0);
  const { addToCart } = useStore();
  const navigate = useNavigate();

  const bestsellers = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const activeCraft = CRAFT_PILLARS[activeCraftIdx];
  const heroFeatured = PRODUCTS[0];

  return (
    <div className="overflow-x-hidden">
      {/* 1. EDITORIAL HERO */}
      <section className="relative border-b border-[#E7DDD0] bg-[#FAF7F2]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4C5B3] bg-[#F2ECE1] px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#B86B35]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#4A3F35]">
                Winter Pour · Batch No. 26-044 Live
              </span>
            </div>

            <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.03] tracking-tight text-[#1F1A17] sm:text-6xl lg:text-[4.25rem]">
              Botanical wax, <br />
              <span className="italic font-normal text-[#B86B35]">
                architecture of stillness.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4A3F35] sm:text-lg">
              Hand-poured in small batches using virgin coconut-soy, wildflower
              apiary beeswax, and IFRA-certified cold-pressed botanicals inside
              refillable kiln-fired stoneware.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F1A17] px-7 py-3.5 text-sm font-medium text-[#FAF7F2] shadow-warm transition hover:bg-[#B86B35]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/custom-studio"
                className="inline-flex items-center gap-2 rounded-full border border-[#C7B9A8] bg-[#FAF7F2] px-6 py-3.5 text-sm font-medium text-[#1F1A17] transition hover:border-[#1F1A17] hover:bg-[#F2ECE1]"
              >
                <Sparkles className="h-4 w-4 text-[#B86B35]" />
                <span>Blend Custom Candle</span>
              </Link>
            </div>

            {/* Trust Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E7DDD0] pt-6 sm:max-w-lg">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#1F1A17]">65 hrs</p>
                <p className="text-xs text-[#7A6D61]">Clean Slow Burn</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#1F1A17]">100%</p>
                <p className="text-xs text-[#7A6D61]">Paraffin & Dye Free</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#1F1A17]">$12</p>
                <p className="text-xs text-[#7A6D61]">Vessel Refill Credit</p>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Photography Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-[#E7DDD0] bg-[#EFE6D8] shadow-warm-lg">
              <img
                src={heroCandleImg}
                alt="Hand-poured matte stoneware candle burning beside eucalyptus and cedar bark"
                className="h-[440px] w-full object-cover sm:h-[520px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A17]/65 via-transparent to-transparent" />

              {/* Floating Quick-Add Editorial Card */}
              <div className="absolute bottom-5 left-5 right-5 flex flex-col justify-between gap-4 rounded-2xl border border-white/20 bg-[#FAF7F2]/92 p-4 backdrop-blur-md sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B86B35]">
                    Signature Pour · 12 oz
                  </span>
                  <h2 className="font-serif text-xl font-semibold text-[#1F1A17]">
                    {heroFeatured.name}
                  </h2>
                  <p className="text-xs text-[#4A3F35]">
                    Cypress · Japanese Hinoki · Smoked Vetiver
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-[#1F1A17]">
                    ${heroFeatured.price}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart(
                        heroFeatured,
                        heroFeatured.variants[1].label,
                        heroFeatured.variants[1].price,
                        1
                      )
                    }
                    className="rounded-full bg-[#1F1A17] px-4 py-2 text-xs font-medium text-[#FAF7F2] transition hover:bg-[#B86B35]"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. VALUE PILLARS STRIP */}
      <section className="border-b border-[#E7DDD0] bg-[#F2ECE1]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Leaf, title: 'Coconut-Soy & Beeswax', sub: 'Zero petroleum paraffin' },
            { icon: Flame, title: '14-Day Cedar Cure', sub: 'Deep edge-to-edge throw' },
            { icon: Recycle, title: 'Refillable Stoneware', sub: '$12 credit per clean jar' },
            { icon: ShieldCheck, title: 'IFRA 51st Certified', sub: 'Phthalate & CMR free' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4C5B3] bg-[#FAF7F2] text-[#B86B35]">
                <item.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1F1A17] sm:text-sm">
                  {item.title}
                </p>
                <p className="text-[11px] text-[#7A6D61]">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OLFACTORY SCENT FAMILIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
              Olfactory Directory
            </span>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
              Explore by Scent Family
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F1A17] hover:text-[#B86B35] transition"
          >
            <span>Browse all 12 vessels</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SCENT_COLLECTIONS.map((col, idx) => (
            <motion.button
              key={col.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => navigate(`/shop?family=${col.family}`)}
              className="group flex flex-col justify-between rounded-2xl border border-[#E7DDD0] p-6 text-left transition-all hover:-translate-y-1 hover:shadow-warm"
              style={{ backgroundColor: col.bgTint }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="h-5 w-5 rounded-full border border-black/15"
                    style={{ backgroundColor: col.swatch }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
                    {col.notesCount}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1F1A17] group-hover:text-[#B86B35] transition">
                  {col.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#4A3F35]">{col.subtitle}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#7A6D61]">
                  {col.description}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[#1F1A17] group-hover:text-[#B86B35]">
                <span>Shop {col.family}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 4. BESTSELLING VESSELS */}
      <section className="border-y border-[#E7DDD0] bg-[#F2ECE1]/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
                Small-Batch Favorites
              </span>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
                Most-Collected Pours
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-[#1F1A17] px-5 py-2.5 text-xs font-medium text-[#1F1A17] transition hover:bg-[#1F1A17] hover:text-[#FAF7F2]"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE CRAFT ARCHITECTURE TABS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#E7DDD0] bg-[#1F1A17] shadow-warm-lg">
              <img
                src={amberCandleImg}
                alt="Lit amber apothecary glass candle with bergamot and brass wick trimmer"
                className="h-[460px] w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A17]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF7F2]">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D48C46]">
                  Atelier Standard
                </span>
                <p className="mt-1 font-serif text-2xl font-medium">
                  Every pour tested across 12 thermal burn cycles before release.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
              Anatomy of a Clean Burn
            </span>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
              Crafted Without Shortcuts
            </h2>

            {/* Interactive Tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CRAFT_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveCraftIdx(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    activeCraftIdx === idx
                      ? 'bg-[#1F1A17] text-[#FAF7F2]'
                      : 'border border-[#D4C5B3] bg-[#FAF7F2] text-[#4A3F35] hover:border-[#1F1A17]'
                  }`}
                >
                  {pillar.tabLabel}
                </button>
              ))}
            </div>

            <motion.div
              key={activeCraft.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-6 rounded-3xl border border-[#E7DDD0] bg-[#F2ECE1]/70 p-6 sm:p-8"
            >
              <h3 className="font-serif text-2xl font-semibold text-[#1F1A17] sm:text-3xl">
                {activeCraft.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A3F35]">
                {activeCraft.summary}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[#D4C5B3] py-4">
                {activeCraft.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-serif text-xl font-semibold text-[#B86B35] sm:text-2xl">
                      {m.value}
                    </p>
                    <p className="text-[11px] text-[#7A6D61]">{m.label}</p>
                  </div>
                ))}
              </div>

              <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-[#4A3F35]">
                {activeCraft.details.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B86B35]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. BESPOKE CUSTOM STUDIO BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#1F1A17] px-6 py-12 text-[#FAF7F2] sm:px-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-16">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D48C46]/40 bg-[#D48C46]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D48C46]">
              <Sparkles className="h-3 w-3" />
              Interactive Scent Atelier
            </span>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Commission Your Signature Blend
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C7B9A8] sm:text-base">
              Select your mood, layer custom Top, Heart, and Base botanical oils,
              choose your kiln-fired stoneware glaze, pick a cotton or crackling
              cedar wood wick, and emboss a custom monogram on cotton paper.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/custom-studio"
                className="inline-flex items-center gap-2 rounded-full bg-[#B86B35] px-7 py-3.5 text-sm font-medium text-[#FAF7F2] transition hover:bg-[#D48C46]"
              >
                <span>Open Custom Studio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#4A3F35] px-6 py-3.5 text-sm font-medium text-[#E7DDD0] transition hover:border-[#FAF7F2]"
              >
                <span>Wedding & Bespoke Events</span>
              </Link>
            </div>
          </div>

          <div className="mt-10 flex justify-center lg:col-span-5 lg:mt-0">
            <div className="w-full max-w-xs rounded-3xl border border-[#4A3F35] bg-[#29221E] p-6 text-center">
              <CandleArtwork
                shape="ceramic-jar"
                vesselColor="#5E6B58"
                waxColor="#F3EAD8"
                accentColor="#D48C46"
                wickType="cedar"
                monogram="M · S"
                labelTitle="BESPOKE POUR"
                labelSub="65 HRS · CEDAR"
                lit={true}
              />
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#9E8D7B]">
                Live Vessel Preview · Ready in 3–4 Days
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. COLLECTOR STORIES & JOURNAL PREVIEW */}
      <section className="border-t border-[#E7DDD0] bg-[#F2ECE1]/50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
              Verified Collector Notes
            </span>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17]">
              Rituals Across Every Home
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-[#E7DDD0] bg-[#FAF7F2] p-6 shadow-sm"
              >
                <div>
                  <div className="flex gap-1 text-[#D48C46]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#1F1A17]">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 border-t border-[#E7DDD0] pt-4">
                  <p className="text-xs font-semibold text-[#1F1A17]">{t.name}</p>
                  <p className="text-[11px] text-[#7A6D61]">
                    {t.city} · Collected {t.scent}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Journal Strip */}
          <div className="mt-16 border-t border-[#E7DDD0] pt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
                  From The Atelier Journal
                </span>
                <h3 className="mt-1 font-serif text-3xl font-semibold text-[#1F1A17]">
                  Burn Care & Scent Architecture
                </h3>
              </div>
              <Link
                to="/journal"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F1A17] hover:text-[#B86B35]"
              >
                <span>Read All Guides</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {JOURNAL_ARTICLES.slice(0, 2).map((art) => (
                <Link
                  key={art.id}
                  to="/journal"
                  className="group rounded-2xl border border-[#E7DDD0] bg-[#FAF7F2] p-6 transition hover:border-[#B86B35] hover:shadow-warm"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
                    <span className="text-[#B86B35]">{art.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {art.readTime}
                    </span>
                  </div>
                  <h4 className="mt-3 font-serif text-2xl font-semibold text-[#1F1A17] group-hover:text-[#B86B35] transition">
                    {art.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A3F35]">
                    {art.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
