import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';
import { useToast } from './ToastContext';

const WISHLIST_STORAGE_KEY = 'fuzer_wishlist_v1';
const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { showToast } = useToast();
  const [wishlistIds, setWishlistIds] = useState(() =>
    readStorage(WISHLIST_STORAGE_KEY, [])
  );

  useEffect(() => {
    writeStorage(WISHLIST_STORAGE_KEY, wishlistIds);
  }, [wishlistIds]);

  const isWishlisted = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback(
    (product) => {
      if (!product) return;
      const exists = wishlistIds.includes(product.id);
      setWishlistIds((prev) =>
        exists ? prev.filter((id) => id !== product.id) : [...prev, product.id]
      );
      showToast(
        exists
          ? `${product.name} removed from your wishlist.`
          : `${product.name} saved to your wishlist.`,
        {
          title: exists ? 'Wishlist Updated' : 'Saved to Wishlist',
          type: exists ? 'info' : 'success',
        }
      );
    },
    [wishlistIds, showToast]
  );

  const removeFromWishlist = useCallback(
    (productId) => {
      setWishlistIds((prev) => prev.filter((id) => id !== productId));
      showToast('Removed from your wishlist.', { type: 'info' });
    },
    [showToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
  }, []);

  const value = useMemo(
    () => ({
      wishlistIds,
      wishlistCount: wishlistIds.length,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
    }),
    [wishlistIds, isWishlisted, toggleWishlist, removeFromWishlist, clearWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within a WishlistProvider');
  return ctx;
}
