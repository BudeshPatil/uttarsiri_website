"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import * as cartService from "@/services/cart.service";
import type { CartItem, LocalizedProduct, ProductVariant } from "@/types/commerce";
import type { CartTotals, ServerCart } from "@/types/customer";

type ShopContextValue = {
  cart: CartItem[];
  wishlist: LocalizedProduct[];
  pincode: string;
  cartCount: number;
  addToCart: (product: LocalizedProduct, variant: ProductVariant, quantity?: number) => Promise<void> | void;
  updateQty: (variantId: string, quantity: number) => Promise<void> | void;
  removeFromCart: (variantId: string) => Promise<void> | void;
  toggleWishlist: (product: LocalizedProduct) => void;
  isWishlisted: (productId: string) => boolean;
  setPincode: (value: string) => void;
  cartSubtotal: number;
  isPending: boolean;
  /** Totals from the server cart (discount/tax/delivery) — null for guests or before first load */
  serverTotals: CartTotals | null;
  couponCode: string | null;
  /** true when the cart is backed by the server (customer is logged in) */
  isServerCart: boolean;
  cartLoading: boolean;
  cartError: string | null;
  refreshCart: () => Promise<void>;
  applyCoupon: (code: string) => Promise<void>;
  removeCoupon: () => Promise<void>;
};

const ShopContext = createContext<ShopContextValue | null>(null);

const CART_KEY = "uttarsiri_cart";
const WISH_KEY = "uttarsiri_wishlist";
const PIN_KEY = "uttarsiri_pincode";

function normalizeWishlist(raw: unknown): LocalizedProduct[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (typeof item === "string") return null;
      if (item && typeof item === "object" && "product_id" in item) {
        return item as LocalizedProduct;
      }
      return null;
    })
    .filter(Boolean) as LocalizedProduct[];
}

function readGuestCart(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong. Please try again.";

export function ShopProvider({ children }: { children: ReactNode }) {
  const params = useParams();
  const lang = String(params?.locale || "en");
  const { isAuthenticated, authLoading } = useAuth();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<LocalizedProduct[]>([]);
  const [pincode, setPincodeState] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [serverTotals, setServerTotals] = useState<CartTotals | null>(null);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [cartLoading, setCartLoading] = useState(false);
  const [cartError, setCartError] = useState<string | null>(null);
  /** true once the guest cart has been merged / server cart loaded for the current login session */
  const serverSyncedRef = useRef(false);

  const hydrate = useEffectEvent(() => {
    try {
      const storedWish = localStorage.getItem(WISH_KEY);
      const storedPin = localStorage.getItem(PIN_KEY);
      setCart(readGuestCart());
      if (storedWish) setWishlist(normalizeWishlist(JSON.parse(storedWish)));
      if (storedPin) setPincodeState(storedPin);
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  });

  useEffect(() => {
    hydrate();
  }, []);

  const applyServerCart = useCallback((server: ServerCart) => {
    setCart(server.items);
    setServerTotals(server.totals);
    setCouponCode(server.coupon_code ?? null);
  }, []);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) return;
    setCartLoading(true);
    setCartError(null);
    try {
      applyServerCart(await cartService.getServerCart(lang));
    } catch (error) {
      setCartError(errorMessage(error));
    } finally {
      setCartLoading(false);
    }
  }, [isAuthenticated, lang, applyServerCart]);

  // Sync server cart when authenticated; merge guest items on login
  const syncCart = useEffectEvent(async () => {
    setCartLoading(true);
    setCartError(null);
    try {
      if (!serverSyncedRef.current) {
        const guestItems = readGuestCart();
        if (guestItems.length > 0) {
          try {
            await cartService.mergeGuestCart(
              guestItems.map((item) => ({ variant_id: item.variant_id, quantity: item.quantity })),
            );
            localStorage.removeItem(CART_KEY);
          } catch (error) {
            setCartError(errorMessage(error));
          }
        }
        serverSyncedRef.current = true;
      }
      // always hydrate via GET so items are localized for the requested language
      applyServerCart(await cartService.getServerCart(lang));
    } catch (error) {
      setCartError(errorMessage(error));
    } finally {
      setCartLoading(false);
    }
  });

  const resetAfterLogout = useEffectEvent(() => {
    serverSyncedRef.current = false;
    setCart([]);
    setServerTotals(null);
    setCouponCode(null);
    setCartError(null);
    try {
      localStorage.removeItem(CART_KEY);
    } catch {
      // ignore
    }
  });

  useEffect(() => {
    if (!hydrated || authLoading) return;
    if (isAuthenticated) {
      void syncCart();
    } else if (serverSyncedRef.current) {
      resetAfterLogout();
    }
  }, [hydrated, authLoading, isAuthenticated, lang]);

  useEffect(() => {
    // guest cart only persists locally while logged out
    if (!hydrated || authLoading || isAuthenticated) return;
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, hydrated, authLoading, isAuthenticated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(PIN_KEY, pincode);
  }, [pincode, hydrated]);

  /** Runs a server cart mutation; falls back to refetching if the response has no cart. */
  const runServerMutation = async (mutation: () => Promise<ServerCart | null>) => {
    setCartLoading(true);
    setCartError(null);
    try {
      const result = (await mutation()) ?? (await cartService.getServerCart(lang));
      applyServerCart(result);
    } catch (error) {
      setCartError(errorMessage(error));
    } finally {
      setCartLoading(false);
    }
  };

  const addToCart = async (product: LocalizedProduct, variant: ProductVariant, quantity = 1) => {
    if (isAuthenticated) {
      await runServerMutation(async () => {
        await cartService.addServerItem(variant.variant_id, quantity);
        // refetch so the cart is localized with product name/image
        return null;
      });
      return;
    }
    startTransition(() => {
      setCart((prev) => {
        const existing = prev.find((item) => item.variant_id === variant.variant_id);
        if (existing) {
          return prev.map((item) =>
            item.variant_id === variant.variant_id
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }
        return [
          ...prev,
          {
            product_id: product.product_id,
            variant_id: variant.variant_id,
            product_slug: product.product_slug,
            name: product.name || product.name_en,
            image: product.product_images?.[0],
            unit_label: `${variant.weight} ${variant.unit}`,
            selling_price: Number(variant.selling_price) || 0,
            quantity,
          },
        ];
      });
    });
  };

  const updateQty = async (variantId: string, quantity: number) => {
    if (isAuthenticated) {
      await runServerMutation(async () => {
        if (quantity <= 0) return cartService.removeServerItem(variantId);
        return cartService.updateServerItem(variantId, quantity);
      });
      return;
    }
    setCart((prev) =>
      prev
        .map((item) => (item.variant_id === variantId ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = async (variantId: string) => {
    if (isAuthenticated) {
      await runServerMutation(() => cartService.removeServerItem(variantId));
      return;
    }
    setCart((prev) => prev.filter((item) => item.variant_id !== variantId));
  };

  const applyCoupon = async (code: string) => {
    if (!isAuthenticated) throw new Error("Please log in to apply a coupon.");
    const result = await cartService.applyCoupon(code.trim());
    applyServerCart(result ?? (await cartService.getServerCart(lang)));
  };

  const removeCoupon = async () => {
    if (!isAuthenticated) return;
    const result = await cartService.removeCoupon();
    applyServerCart(result ?? (await cartService.getServerCart(lang)));
  };

  const toggleWishlist = (product: LocalizedProduct) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.product_id === product.product_id);
      if (exists) return prev.filter((item) => item.product_id !== product.product_id);
      return [...prev, product];
    });
  };

  const computedSubtotal = cart.reduce((sum, item) => sum + item.selling_price * item.quantity, 0);

  const value: ShopContextValue = {
    cart,
    wishlist,
    pincode,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    addToCart,
    updateQty,
    removeFromCart,
    toggleWishlist,
    isWishlisted: (productId) => wishlist.some((item) => item.product_id === productId),
    setPincode: setPincodeState,
    cartSubtotal: isAuthenticated && serverTotals ? serverTotals.subtotal : computedSubtotal,
    isPending: isPending || cartLoading,
    serverTotals: isAuthenticated ? serverTotals : null,
    couponCode: isAuthenticated ? couponCode : null,
    isServerCart: isAuthenticated,
    cartLoading,
    cartError,
    refreshCart,
    applyCoupon,
    removeCoupon,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}
