import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'maison_solene_cart_v1',
  WISHLIST: 'maison_solene_wishlist_v1',
  USER: 'maison_solene_user_v1',
  ORDERS: 'maison_solene_orders_v1',
  CUSTOM_CANDLES: 'maison_solene_custom_v1',
  PROMO: 'maison_solene_promo_v1',
  GIFT_NOTE: 'maison_solene_gift_v1',
};

const SEED_ORDERS = [
  {
    id: 'MS-2026-8419',
    date: '2026-11-18',
    status: 'Delivered',
    total: 98.0,
    subtotal: 98.0,
    discount: 0,
    shipping: 0,
    trackingNumber: '1Z999AA101928374',
    items: [
      {
        productId: 'sol-01',
        name: 'Hinoki & Smoked Cypress',
        variantLabel: '12 oz Signature Vessel',
        price: 48,
        qty: 1,
        vesselColor: '#E8E0D5',
      },
      {
        productId: 'sol-03',
        name: 'Roasted Cardamom & Labdanum',
        variantLabel: '12 oz Signature Glass',
        price: 52,
        qty: 1,
        vesselColor: '#B86B35',
      },
    ],
  },
  {
    id: 'MS-2026-7904',
    date: '2026-09-29',
    status: 'Delivered',
    total: 68.0,
    subtotal: 68.0,
    discount: 0,
    shipping: 0,
    trackingNumber: '1Z999AA101782210',
    items: [
      {
        productId: 'sol-11',
        name: 'The Collector’s Discovery Trio',
        variantLabel: 'Signature Trio + Match Vial',
        price: 68,
        qty: 1,
        vesselColor: '#D8C7B4',
      },
    ],
  },
];

const DEMO_USER = {
  id: 'usr-clara-01',
  name: 'Clara Vance',
  email: 'clara.vance@atelier.co',
  memberSince: 'March 2025',
  tier: 'Atelier Collector',
  refillCredits: 24,
  preferredFamilies: ['Woody', 'Spiced'],
  burnReminder: 'Monthly',
  newsletterSubscribed: true,
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState(() =>
    readStorage(STORAGE_KEYS.WISHLIST, ['sol-01', 'sol-03'])
  );
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, null));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, SEED_ORDERS));
  const [customCandles, setCustomCandles] = useState(() =>
    readStorage(STORAGE_KEYS.CUSTOM_CANDLES, [])
  );
  const [promoCode, setPromoCode] = useState(() => readStorage(STORAGE_KEYS.PROMO, ''));
  const [giftNote, setGiftNote] = useState(() => readStorage(STORAGE_KEYS.GIFT_NOTE, ''));

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_CANDLES, JSON.stringify(customCandles));
  }, [customCandles]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROMO, JSON.stringify(promoCode));
  }, [promoCode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GIFT_NOTE, JSON.stringify(giftNote));
  }, [giftNote]);

  const addToast = (message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (product, variantLabel, price, qty = 1, customSpec = null) => {
    const cartKey = customSpec
      ? `custom-${customSpec.id || Date.now()}`
      : `${product.id}-${variantLabel}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          slug: product.slug || 'custom-studio',
          name: product.name,
          variantLabel,
          price,
          qty,
          shape: product.shape || 'ceramic-jar',
          vesselColor: product.vesselColor || '#EAE2D6',
          waxColor: product.waxColor || '#F3EAD8',
          accentColor: product.accentColor || '#B86B35',
          isCustom: Boolean(customSpec),
          customSpec,
        },
      ];
    });

    addToast(`Added "${product.name}" to your bag`);
    setCartOpen(true);
  };

  const updateCartQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
    setGiftNote('');
  };

  const toggleWishlist = (productId) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast(`Removed ${prod?.name || 'item'} from saved rituals`, 'info');
        return prev.filter((id) => id !== productId);
      }
      addToast(`Saved ${prod?.name || 'item'} to your wishlist`);
      return [...prev, productId];
    });
  };

  const applyPromoCode = (code) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === 'FIRSTFLAME15' || normalized === 'SOLENE10') {
      setPromoCode(normalized);
      addToast(
        normalized === 'FIRSTFLAME15'
          ? 'Promo applied: 15% off your order'
          : 'Promo applied: 10% off your order'
      );
      return { ok: true, code: normalized };
    }
    addToast('Code not recognized. Try FIRSTFLAME15 or SOLENE10.', 'error');
    return { ok: false };
  };

  const loginDemo = () => {
    setUser(DEMO_USER);
    addToast(`Welcome back, ${DEMO_USER.name}`);
  };

  const loginUser = ({ email, name }) => {
    const nextUser = {
      ...DEMO_USER,
      email,
      name: name || email.split('@')[0].replace(/[._]/g, ' '),
    };
    setUser(nextUser);
    addToast(`Signed in as ${nextUser.name}`);
    return nextUser;
  };

  const signupUser = ({ name, email }) => {
    const nextUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      memberSince: 'December 2026',
      tier: 'Founding Member',
      refillCredits: 12,
      preferredFamilies: ['Woody', 'Botanical'],
      burnReminder: 'Monthly',
      newsletterSubscribed: true,
    };
    setUser(nextUser);
    addToast(`Welcome to Maison Solène, ${name}`);
    return nextUser;
  };

  const logoutUser = () => {
    setUser(null);
    addToast('You have signed out cleanly', 'info');
  };

  const updateUserPreferences = (patch) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...patch };
      return updated;
    });
    addToast('Ritual preferences saved');
  };

  const saveCustomCandle = (candleSpec) => {
    const entry = {
      ...candleSpec,
      id: `custom-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setCustomCandles((prev) => [entry, ...prev]);
    addToast(`Saved "${entry.name}" to your formulations`);
    return entry;
  };

  const deleteCustomCandle = (id) => {
    setCustomCandles((prev) => prev.filter((c) => c.id !== id));
    addToast('Removed saved formulation', 'info');
  };

  const placeOrder = (shippingDetails) => {
    const newOrder = {
      id: `MS-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Hand-Pouring',
      subtotal: cartTotals.subtotal,
      discount: cartTotals.discount,
      shipping: cartTotals.shipping,
      total: cartTotals.total,
      trackingNumber: `1Z999MS${Math.floor(1000000 + Math.random() * 9000000)}`,
      shippingDetails,
      giftNote,
      items: cart.map((item) => ({ ...item })),
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    addToast(`Order ${newOrder.id} confirmed!`);
    return newOrder;
  };

  const cartTotals = useMemo(() => {
    const itemCount = cart.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const discountRate =
      promoCode === 'FIRSTFLAME15' ? 0.15 : promoCode === 'SOLENE10' ? 0.1 : 0;
    const discount = Number((subtotal * discountRate).toFixed(2));
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 || afterDiscount >= 75 ? 0 : 9;
    const total = Number((afterDiscount + shipping).toFixed(2));
    const freeShippingProgress = Math.min(100, Math.round((afterDiscount / 75) * 100));
    const amountToFreeShipping = Math.max(0, Number((75 - afterDiscount).toFixed(2)));

    return {
      itemCount,
      subtotal,
      discount,
      shipping,
      total,
      freeShippingProgress,
      amountToFreeShipping,
    };
  }, [cart, promoCode]);

  const value = {
    cart,
    cartTotals,
    wishlist,
    user,
    orders,
    customCandles,
    promoCode,
    giftNote,
    setGiftNote,
    cartOpen,
    setCartOpen,
    searchOpen,
    setSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    toasts,
    addToast,
    removeToast,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    applyPromoCode,
    setPromoCode,
    loginDemo,
    loginUser,
    signupUser,
    logoutUser,
    updateUserPreferences,
    saveCustomCandle,
    deleteCustomCandle,
    placeOrder,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
