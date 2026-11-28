import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  calculateCartTotals,
  CART_STORAGE_KEY,
  isUnavailableProduct,
  normalizeCartQuantity,
  readStoredCart,
} from '../utils/cart.js';

const CartContext = createContext(null);

function getLineId(item) {
  return String(item.cartLineId ?? item.id);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // The in-memory cart remains usable when browser storage is disabled or full.
    }
  }, [items]);

  const addItem = useCallback((product, quantity = 1) => {
    if (!product || isUnavailableProduct(product)) return false;

    const id = String(product.id ?? '').trim();
    const name = typeof product.name === 'string' ? product.name.trim() : '';
    const price = Number(product.price);
    if (!id || !name || !Number.isFinite(price) || price < 0) return false;

    const cartLineId = String(product.cartLineId ?? id).trim();
    if (!cartLineId) return false;

    const safeQuantity = normalizeCartQuantity(quantity);
    const cartProduct = { ...product, id, name, price, cartLineId };

    setItems((currentItems) => {
      const existing = currentItems.find((item) => getLineId(item) === cartLineId);
      if (existing) {
        return currentItems.map((item) =>
          getLineId(item) === cartLineId
            ? { ...item, quantity: normalizeCartQuantity(item.quantity + safeQuantity) }
            : item,
        );
      }
      return [...currentItems, { ...cartProduct, quantity: safeQuantity }];
    });

    return true;
  }, []);

  const removeItem = useCallback((cartLineId) => {
    const targetLineId = String(cartLineId);
    setItems((currentItems) => currentItems.filter((item) => getLineId(item) !== targetLineId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const increaseQuantity = useCallback((cartLineId) => {
    const targetLineId = String(cartLineId);
    setItems((currentItems) => currentItems.map((item) => {
      if (getLineId(item) !== targetLineId || isUnavailableProduct(item)) return item;
      return { ...item, quantity: normalizeCartQuantity(item.quantity + 1) };
    }));
  }, []);

  const decreaseQuantity = useCallback((cartLineId) => {
    const targetLineId = String(cartLineId);
    setItems((currentItems) => currentItems.map((item) => {
      if (getLineId(item) !== targetLineId) return item;
      return { ...item, quantity: Math.max(1, item.quantity - 1) };
    }));
  }, []);

  const updateQuantity = useCallback((cartLineId, quantity) => {
    const targetLineId = String(cartLineId);
    const safeQuantity = normalizeCartQuantity(quantity);
    setItems((currentItems) => currentItems.map((item) => {
      if (getLineId(item) !== targetLineId) return item;
      if (safeQuantity > item.quantity && isUnavailableProduct(item)) return item;
      return { ...item, quantity: safeQuantity };
    }));
  }, []);

  const { itemCount, subtotal } = useMemo(() => calculateCartTotals(items), [items]);
  const value = useMemo(
    () => ({ items, itemCount, subtotal, addItem, removeItem, clearCart, increaseQuantity, decreaseQuantity, updateQuantity }),
    [items, itemCount, subtotal, addItem, removeItem, clearCart, increaseQuantity, decreaseQuantity, updateQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside CartProvider.');
  }
  return context;
}
