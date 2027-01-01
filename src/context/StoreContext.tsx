import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  FLAT_SHIPPING_RATE,
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  PROMO_CODES,
} from '../data/products';
import type { CartItem, Product } from '../types/store';

const CART_STORAGE_KEY = 'nestora_cart_v1';
const WISHLIST_STORAGE_KEY = 'nestora_wishlist_v1';
const PROMO_STORAGE_KEY = 'nestora_promo_v1';

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  promoCode: string | null;
  promoLabel: string | null;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  toast: ToastMessage | null;
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  amountToFreeShipping: number;
  addToCart: (productId: string, variantId: string, quantity?: number, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyPromoCode: (rawCode: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  openQuickView: (product: Product | null) => void;
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => safeReadStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    safeReadStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [promoCode, setPromoCode] = useState<string | null>(() =>
    safeReadStorage<string | null>(PROMO_STORAGE_KEY, null)
  );
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, openQuickView] = useState<Product | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(promoCode));
    } catch {
      // Ignore storage quota errors
    }
  }, [promoCode]);

  const showToast = (text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 2600);
  };

  const addToCart = (
    productId: string,
    variantId: string,
    quantity = 1,
    openDrawer = false
  ) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const validVariant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.variantId === validVariant.id
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: Math.min(20, next[idx].quantity + quantity) };
        return next;
      }
      return [...prev, { productId, variantId: validVariant.id, quantity: Math.min(20, quantity) }];
    });

    if (openDrawer) {
      setCartOpen(true);
    } else {
      showToast(`Added ${product.name} to bag`);
    }
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity: Math.min(20, quantity) }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode(null);
  };

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (product) {
        showToast(exists ? `Removed ${product.name} from saved` : `Saved ${product.name}`);
      }
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const applyPromoCode = (rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Enter a promo code to apply.' };
    }
    const found = PROMO_CODES[normalized];
    if (!found) {
      return { ok: false, message: 'Code not recognized. Try NESTORA10.' };
    }
    setPromoCode(normalized);
    return { ok: true, message: `Applied ${normalized} (${found.label}).` };
  };

  const removePromoCode = () => {
    setPromoCode(null);
  };

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    const activePromo = promoCode ? PROMO_CODES[promoCode] : undefined;
    const discount = activePromo ? Math.round(subtotal * activePromo.discountRate * 100) / 100 : 0;
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const shippingCost =
      cart.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_RATE;
    const total = Math.max(0, discountedSubtotal + shippingCost);
    const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return {
      subtotal,
      discount,
      shippingCost,
      total,
      amountToFreeShipping,
      cartCount,
      promoLabel: activePromo?.label ?? null,
    };
  }, [cart, promoCode]);

  const value: StoreContextValue = {
    cart,
    wishlist,
    promoCode,
    promoLabel: totals.promoLabel,
    isCartOpen,
    isSearchOpen,
    quickViewProduct,
    toast,
    cartCount: totals.cartCount,
    wishlistCount: wishlist.length,
    subtotal: totals.subtotal,
    discount: totals.discount,
    shippingCost: totals.shippingCost,
    total: totals.total,
    amountToFreeShipping: totals.amountToFreeShipping,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    applyPromoCode,
    removePromoCode,
    setCartOpen,
    setSearchOpen,
    openQuickView,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
