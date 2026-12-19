import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  size?: number;
  quantity: number;
}

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
}

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: WishlistItem[];
  isBagOpen: boolean;
  isWishlistOpen: boolean;
  isStoreModalOpen: boolean;
  toast: ToastMessage | null;
  cartCount: number;
  cartTotal: number;
  setIsBagOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setIsStoreModalOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, 'quantity'>, silentToast?: boolean) => void;
  addManyToCart: (items: Omit<CartItem, 'quantity'>[], label: string) => void;
  removeFromCart: (id: string, size?: number) => void;
  updateQuantity: (id: string, delta: number, size?: number) => void;
  clearCart: () => void;
  toggleWishlist: (item: WishlistItem) => void;
  isWishlisted: (id: string) => boolean;
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, 'quantity'>, silentToast = false) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (c) => c.id === item.id && c.size === item.size
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + 1,
          };
          return updated;
        }
        return [...prev, { ...item, quantity: 1 }];
      });
      if (!silentToast) {
        showToast(`Added "${item.name}" to your bag`);
      }
    },
    [showToast]
  );

  const addManyToCart = useCallback(
    (items: Omit<CartItem, 'quantity'>[], label: string) => {
      setCart((prev) => {
        const next = [...prev];
        for (const item of items) {
          const idx = next.findIndex(
            (c) => c.id === item.id && c.size === item.size
          );
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          } else {
            next.push({ ...item, quantity: 1 });
          }
        }
        return next;
      });
      showToast(label);
    },
    [showToast]
  );

  const removeFromCart = useCallback((id: string, size?: number) => {
    setCart((prev) => prev.filter((c) => !(c.id === id && c.size === size)));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number, size?: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.id === id && c.size === size
            ? { ...c, quantity: c.quantity + delta }
            : c
        )
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (item: WishlistItem) => {
      setWishlist((prev) => {
        const exists = prev.some((w) => w.id === item.id);
        if (exists) {
          showToast(`Removed "${item.name}" from wishlist`);
          return prev.filter((w) => w.id !== item.id);
        }
        showToast(`Saved "${item.name}" to wishlist`);
        return [...prev, item];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (id: string) => wishlist.some((w) => w.id === id),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      isBagOpen,
      isWishlistOpen,
      isStoreModalOpen,
      toast,
      cartCount,
      cartTotal,
      setIsBagOpen,
      setIsWishlistOpen,
      setIsStoreModalOpen,
      addToCart,
      addManyToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      showToast,
    }),
    [
      cart,
      wishlist,
      isBagOpen,
      isWishlistOpen,
      isStoreModalOpen,
      toast,
      cartCount,
      cartTotal,
      addToCart,
      addManyToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
