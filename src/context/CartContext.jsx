import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';
import { clampQuantity } from '../utils/formatters';
import { useToast } from './ToastContext';

const CART_STORAGE_KEY = 'fuzer_cart_v1';
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { showToast } = useToast();
  const [items, setItems] = useState(() => readStorage(CART_STORAGE_KEY, []));

  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, items);
  }, [items]);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      if (!product || !product.inStock) {
        showToast('This piece is currently unavailable for immediate dispatch.', {
          type: 'warning',
        });
        return;
      }
      const safeQty = clampQuantity(quantity, 1, product.stockCount || 20);
      setItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          const nextQty = clampQuantity(
            existing.quantity + safeQty,
            1,
            product.stockCount || 20
          );
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: nextQty } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            sku: product.sku,
            name: product.name,
            categoryName: product.categoryName,
            price: product.price,
            image: product.images[0],
            stockCount: product.stockCount || 20,
            quantity: safeQty,
          },
        ];
      });
      showToast(`${product.name} added to your shopping bag.`, {
        title: 'Added to Bag',
        type: 'success',
      });
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId) => {
      setItems((prev) => prev.filter((item) => item.id !== productId));
      showToast('Piece removed from your shopping bag.', { type: 'info' });
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId, nextQuantity) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id !== productId) return item;
          const clamped = clampQuantity(nextQuantity, 0, item.stockCount || 20);
          return clamped === 0 ? null : { ...item, quantity: clamped };
        })
        .filter(Boolean)
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal === 0 ? 0 : subtotal >= 1000 ? 0 : 35;
    const tax = Math.round(subtotal * 0.08 * 100) / 100;
    const total = Math.round((subtotal + shipping + tax) * 100) / 100;
    return { itemCount, subtotal, shipping, tax, total };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      ...totals,
    }),
    [items, addToCart, removeFromCart, updateQuantity, clearCart, totals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
