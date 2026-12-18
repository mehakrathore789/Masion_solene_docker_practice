import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  User,
  Heart,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Flame,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../../context/StoreContext';
import { SCENT_COLLECTIONS } from '../../data/collections';

export default function Navbar() {
  const { cartTotals, setCartOpen, setSearchOpen, wishlist, user } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `text-sm tracking-wide transition-colors ${
      isActive
        ? 'text-[#B86B35] font-medium'
        : 'text-[#4A3F35] hover:text-[#1F1A17]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DDD0]/90 bg-[#FAF7F2]/90 backdrop-blur-md">
      {/* Announcement Strip */}
      <div className="bg-[#1F1A17] px-4 py-2 text-center text-[11px] tracking-[0.16em] text-[#FAF7F2] uppercase">
        <span>Complimentary Carbon-Neutral Shipping Over $75 · Use Code </span>
        <span className="font-mono text-[#D48C46] font-medium">FIRSTFLAME15</span>
        <span> For 15% Off</span>
      </div>

      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-[#1F1A17] hover:bg-[#F2ECE1] lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link to="/" className="group flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4C5B3] bg-[#F2ECE1] text-[#B86B35] transition group-hover:bg-[#1F1A17] group-hover:text-[#FAF7F2]">
              <Flame className="h-4 w-4" />
            </div>
            <div>
              <span className="block font-serif text-xl font-semibold tracking-[0.06em] text-[#1F1A17] leading-none">
                MAISON SOLÈNE
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#7A6D61] mt-1">
                Botanical Wax Atelier
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          <NavLink to="/shop" className={navLinkClass}>
            Shop All
          </NavLink>

          {/* Collections Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCollectionsOpen(true)}
            onMouseLeave={() => setCollectionsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCollectionsOpen((prev) => !prev)}
              className="flex items-center gap-1 text-sm tracking-wide text-[#4A3F35] transition hover:text-[#1F1A17]"
            >
              <span>Scent Families</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  collectionsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {collectionsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full mt-3 w-[520px] -translate-x-1/2 rounded-2xl border border-[#E7DDD0] bg-[#FAF7F2] p-5 shadow-warm-lg"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-[#E7DDD0] pb-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7A6D61]">
                      Browse By Olfactory Profile
                    </span>
                    <Link
                      to="/shop"
                      onClick={() => setCollectionsOpen(false)}
                      className="text-xs font-medium text-[#B86B35] hover:underline"
                    >
                      View Full Catalog →
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {SCENT_COLLECTIONS.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => {
                          setCollectionsOpen(false);
                          navigate(`/shop?family=${col.family}`);
                        }}
                        className="flex items-start gap-3 rounded-xl p-2.5 text-left transition hover:bg-[#F2ECE1]"
                      >
                        <span
                          className="mt-1 h-4 w-4 shrink-0 rounded-full border border-black/10"
                          style={{ backgroundColor: col.swatch }}
                        />
                        <div>
                          <p className="font-serif text-base font-semibold text-[#1F1A17]">
                            {col.title}
                          </p>
                          <p className="text-xs text-[#7A6D61] line-clamp-1">
                            {col.subtitle}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/custom-studio" className={navLinkClass}>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#B86B35]" />
              Custom Studio
            </span>
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            Our Craft
          </NavLink>
          <NavLink to="/journal" className={navLinkClass}>
            Care & Journal
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4A3F35] transition hover:bg-[#F2ECE1] hover:text-[#1F1A17]"
            aria-label="Search candles and notes"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            to="/dashboard?tab=wishlist"
            className="relative hidden h-9 w-9 items-center justify-center rounded-full text-[#4A3F35] transition hover:bg-[#F2ECE1] hover:text-[#1F1A17] sm:flex"
            aria-label="Saved wishlist"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#5E6B58] text-[9px] font-semibold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to={user ? '/dashboard' : '/login'}
            className="flex h-9 items-center gap-2 rounded-full px-2.5 text-xs font-medium text-[#4A3F35] transition hover:bg-[#F2ECE1] hover:text-[#1F1A17]"
            aria-label="Account or Member Dashboard"
          >
            <User className="h-4 w-4" />
            <span className="hidden md:inline">
              {user ? user.name.split(' ')[0] : 'Sign In'}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 rounded-full bg-[#1F1A17] px-3.5 py-2 text-xs font-medium text-[#FAF7F2] transition hover:bg-[#B86B35]"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Bag</span>
            <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FAF7F2]/20 px-1 font-mono text-[10px]">
              {cartTotals.itemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#1F1A17]/50 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="relative flex h-full w-80 max-w-[85vw] flex-col justify-between bg-[#FAF7F2] p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E7DDD0] pb-4">
                  <span className="font-serif text-xl font-semibold tracking-wider">
                    MAISON SOLÈNE
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg p-1.5 text-[#4A3F35] hover:bg-[#F2ECE1]"
                    aria-label="Close mobile menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  {[
                    { to: '/', label: 'Home' },
                    { to: '/shop', label: 'Shop All Candles' },
                    { to: '/custom-studio', label: 'Custom Candle Studio' },
                    { to: '/about', label: 'Our Craft & Refill Program' },
                    { to: '/journal', label: 'Care Guide & Journal' },
                    { to: '/contact', label: 'Contact & Wholesale' },
                    {
                      to: user ? '/dashboard' : '/login',
                      label: user ? 'Collector Dashboard' : 'Sign In / Join',
                    },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1F1A17] transition hover:bg-[#F2ECE1]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[#F2ECE1] p-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#7A6D61]">
                  Atelier Offer
                </p>
                <p className="mt-1 text-xs text-[#4A3F35]">
                  Enjoy 15% off your inaugural pour with code{' '}
                  <span className="font-mono font-semibold text-[#B86B35]">
                    FIRSTFLAME15
                  </span>
                  .
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
