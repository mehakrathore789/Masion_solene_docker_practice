import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Package,
  Heart,
  Sparkles,
  Settings,
  LayoutDashboard,
  LogOut,
  Recycle,
  ShoppingBag,
  Trash2,
  RotateCw,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, SCENT_FAMILIES } from '../data/products';
import ProductCard from '../components/common/ProductCard';
import CandleArtwork from '../components/common/CandleArtwork';

export default function DashboardPage() {
  const {
    user,
    loginDemo,
    logoutUser,
    orders,
    wishlist,
    customCandles,
    deleteCustomCandle,
    addToCart,
    updateUserPreferences,
    addToast,
  } = useStore();

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialTab = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [refillRequested, setRefillRequested] = useState(false);

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t) setActiveTab(t);
  }, [searchParams]);

  const switchTab = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId }, { replace: true });
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="rounded-3xl border border-[#E7DDD0] bg-white/85 p-10 shadow-warm">
          <Sparkles className="mx-auto h-10 w-10 text-[#B86B35]" />
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#1F1A17]">
            Collector Dashboard
          </h1>
          <p className="mt-2 text-sm text-[#4A3F35]">
            Sign in to view your order history, wishlist, custom formulations, and
            refill studio credits—or preview immediately with our demo collector
            account.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={loginDemo}
              className="rounded-full bg-[#B86B35] px-6 py-3 text-xs font-medium text-white transition hover:bg-[#1F1A17]"
            >
              Launch Demo Collector Dashboard
            </button>
            <Link
              to="/login"
              className="rounded-full border border-[#1F1A17] px-6 py-3 text-xs font-medium text-[#1F1A17] transition hover:bg-[#F2ECE1]"
            >
              Go to Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));
  const totalSpent = orders.reduce((acc, o) => acc + o.total, 0);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
    { id: 'wishlist', label: `Wishlist (${wishlistProducts.length})`, icon: Heart },
    { id: 'custom', label: `Saved Blends (${customCandles.length})`, icon: Sparkles },
    { id: 'preferences', label: 'Ritual Preferences', icon: Settings },
  ];

  const handleToggleFamilyPref = (fam) => {
    const current = user.preferredFamilies || [];
    const next = current.includes(fam)
      ? current.filter((f) => f !== fam)
      : [...current, fam];
    updateUserPreferences({ preferredFamilies: next });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#E7DDD0] bg-[#1F1A17] p-6 text-[#FAF7F2] sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D48C46]">
            {user.tier} · Member Since {user.memberSince}
          </span>
          <h1 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
            Welcome back, {user.name}
          </h1>
          <p className="mt-1 text-xs text-[#B9AA99]">{user.email}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/custom-studio"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#B86B35] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#D48C46] transition"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Blend Custom Candle</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              logoutUser();
              navigate('/');
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#4A3F35] px-4 py-2.5 text-xs font-medium text-[#E7DDD0] hover:border-white transition"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Dashboard Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-[#E7DDD0] pb-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => switchTab(t.id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
              activeTab === t.id
                ? 'bg-[#1F1A17] text-[#FAF7F2]'
                : 'border border-[#D4C5B3] bg-[#FAF7F2] text-[#4A3F35] hover:border-[#1F1A17]'
            }`}
          >
            <t.icon className="h-3.5 w-3.5" />
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="mt-8 space-y-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total Orders', value: orders.length, sub: 'Carbon-neutral shipped' },
              { label: 'Studio Refill Credit', value: `$${user.refillCredits}`, sub: '2 vessels returned' },
              { label: 'Lifetime Collected', value: `$${totalSpent.toFixed(0)}`, sub: 'Atelier tier active' },
              { label: 'Saved Blends', value: customCandles.length, sub: 'Custom Studio formulas' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#E7DDD0] bg-white/80 p-5"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A6D61]">
                  {stat.label}
                </span>
                <p className="mt-2 font-serif text-3xl font-semibold text-[#1F1A17]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#7A6D61]">{stat.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Vessel Refill Action Card */}
            <div className="rounded-3xl border border-[#E7DDD0] bg-[#F2ECE1]/70 p-6 lg:col-span-6">
              <div className="flex items-center gap-2.5 text-[#5E6B58]">
                <Recycle className="h-5 w-5" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                  Circular Refill Loop
                </span>
              </div>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1F1A17]">
                Ready to return empty stoneware?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4A3F35]">
                Once you have 3 clean empty Maison Solène jars, request a prepaid
                pulp return mailer to unlock $36 in studio refill credit.
              </p>

              {refillRequested ? (
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#5E6B58]/15 px-4 py-3 text-xs text-[#4A5645]">
                  <Check className="h-4 w-4" />
                  <span>
                    Prepaid return label emailed to <strong>{user.email}</strong>.
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setRefillRequested(true);
                    addToast('Prepaid Vessel Return Label dispatched to your inbox');
                  }}
                  className="mt-5 rounded-full bg-[#1F1A17] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] hover:bg-[#B86B35] transition"
                >
                  Request Prepaid Return Mailer
                </button>
              )}
            </div>

            {/* Recent Order Summary */}
            <div className="rounded-3xl border border-[#E7DDD0] bg-white/80 p-6 lg:col-span-6">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-[#1F1A17]">
                  Latest Order
                </h2>
                <button
                  type="button"
                  onClick={() => switchTab('orders')}
                  className="text-xs font-medium text-[#B86B35] hover:underline"
                >
                  View All →
                </button>
              </div>
              {orders[0] ? (
                <div className="mt-4 rounded-2xl border border-[#E7DDD0] bg-[#FAF7F2] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#1F1A17]">
                      {orders[0].id}
                    </span>
                    <span className="rounded-full bg-[#5E6B58]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#4A5645]">
                      {orders[0].status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#7A6D61]">
                    Placed {orders[0].date} · ${orders[0].total.toFixed(2)}
                  </p>
                  <p className="mt-2 text-xs text-[#4A3F35]">
                    {orders[0].items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                  </p>
                </div>
              ) : (
                <p className="mt-4 text-xs text-[#7A6D61]">No orders yet.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS */}
      {activeTab === 'orders' && (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-3xl border border-[#E7DDD0] bg-white/85 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7DDD0] pb-4">
                <div>
                  <span className="font-mono text-sm font-semibold text-[#1F1A17]">
                    {order.id}
                  </span>
                  <p className="text-xs text-[#7A6D61]">
                    Ordered {order.date} · Tracking:{' '}
                    <span className="font-mono">{order.trackingNumber}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#5E6B58]/15 px-3 py-1 text-xs font-medium text-[#4A5645]">
                    {order.status}
                  </span>
                  <span className="font-serif text-xl font-semibold text-[#1F1A17]">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs text-[#4A3F35]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-4 w-4 rounded-full border border-black/10"
                        style={{ backgroundColor: item.vesselColor || '#EAE2D6' }}
                      />
                      <span className="font-medium text-[#1F1A17]">
                        {item.qty}× {item.name}
                      </span>
                      <span className="text-[#7A6D61]">({item.variantLabel})</span>
                    </div>
                    <span className="font-mono">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    order.items.forEach((item) => {
                      const found = PRODUCTS.find((p) => p.id === item.productId);
                      if (found) {
                        addToCart(found, item.variantLabel, item.price, item.qty);
                      }
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1F1A17] px-4 py-2 text-xs font-medium text-[#1F1A17] hover:bg-[#1F1A17] hover:text-white transition"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>Reorder Vessels</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: WISHLIST */}
      {activeTab === 'wishlist' && (
        <div className="mt-8">
          {wishlistProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#D4C5B3] bg-[#F2ECE1]/40 py-14 text-center">
              <Heart className="mx-auto h-8 w-8 text-[#C7B9A8]" />
              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1F1A17]">
                No saved candles yet
              </h2>
              <p className="mt-1 text-xs text-[#7A6D61]">
                Tap the heart on any candle in the catalog to curate your ritual list.
              </p>
              <Link
                to="/shop"
                className="mt-5 inline-block rounded-full bg-[#1F1A17] px-6 py-2.5 text-xs font-medium text-[#FAF7F2]"
              >
                Browse Collection
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {wishlistProducts.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: SAVED CUSTOM BLENDS */}
      {activeTab === 'custom' && (
        <div className="mt-8">
          {customCandles.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#D4C5B3] bg-[#F2ECE1]/40 py-14 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-[#B86B35]" />
              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1F1A17]">
                No saved custom formulations
              </h2>
              <p className="mt-1 text-xs text-[#7A6D61]">
                Visit the Custom Candle Studio to compose and save your bespoke scent
                pyramid.
              </p>
              <Link
                to="/custom-studio"
                className="mt-5 inline-block rounded-full bg-[#B86B35] px-6 py-2.5 text-xs font-medium text-white"
              >
                Open Custom Studio
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {customCandles.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#E7DDD0] bg-white/85 p-5"
                >
                  <div>
                    <div className="rounded-2xl bg-[#F2ECE1] py-3">
                      <CandleArtwork
                        shape="ceramic-jar"
                        vesselColor={c.vesselColor}
                        wickType={c.wickId}
                        monogram={c.monogram}
                        labelTitle={c.name}
                        labelSub={c.burnTime}
                        lit={true}
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1F1A17]">
                      {c.name}
                    </h3>
                    <p className="text-xs text-[#7A6D61]">
                      {c.sizeLabel} · {c.vesselName}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-[#B86B35]">
                      {c.notesSummary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#E7DDD0] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(
                          {
                            id: 'custom-candle',
                            slug: 'custom-studio',
                            name: c.name,
                            shape: 'ceramic-jar',
                            vesselColor: c.vesselColor,
                            waxColor: '#F3EAD8',
                            accentColor: '#B86B35',
                          },
                          `${c.sizeLabel} · ${c.vesselName}`,
                          c.price,
                          1,
                          c
                        )
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1F1A17] py-2.5 text-xs font-medium text-white hover:bg-[#B86B35]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Pour — ${c.price}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCustomCandle(c.id)}
                      className="rounded-full border border-[#E7DDD0] p-2.5 text-[#7A6D61] hover:text-red-600"
                      aria-label="Delete saved blend"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: PREFERENCES */}
      {activeTab === 'preferences' && (
        <div className="mt-8 max-w-2xl rounded-3xl border border-[#E7DDD0] bg-white/85 p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-[#1F1A17]">
            Scent & Dispatch Preferences
          </h2>
          <p className="mt-1 text-xs text-[#7A6D61]">
            Saved automatically to your local Collector Profile.
          </p>

          <div className="mt-6">
            <p className="text-xs font-semibold text-[#4A3F35]">
              Preferred Scent Families
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {SCENT_FAMILIES.filter((f) => f !== 'All').map((fam) => {
                const active = (user.preferredFamilies || []).includes(fam);
                return (
                  <button
                    key={fam}
                    type="button"
                    onClick={() => handleToggleFamilyPref(fam)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      active
                        ? 'bg-[#B86B35] text-white'
                        : 'border border-[#D4C5B3] bg-[#FAF7F2] text-[#4A3F35]'
                    }`}
                  >
                    {fam}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-xs font-semibold text-[#4A3F35]">
              Seasonal Refill Reminder Cadence
            </label>
            <select
              value={user.burnReminder || 'Monthly'}
              onChange={(e) =>
                updateUserPreferences({ burnReminder: e.target.value })
              }
              className="mt-2 w-full max-w-xs rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
            >
              <option value="Monthly">Monthly Dispatch</option>
              <option value="Seasonal">Quarterly Seasonal Drops</option>
              <option value="None">Only Order Updates</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
