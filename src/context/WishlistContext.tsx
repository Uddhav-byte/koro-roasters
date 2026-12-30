import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { readStorage, writeStorage } from '@/utils/storage';
import { useToast } from '@/hooks/useToast';

const WISHLIST_STORAGE_KEY = 'koro.wishlist.v1';

interface WishlistContextValue {
  savedIds: string[];
  isSaved: (productId: string) => boolean;
  toggleSaved: (productId: string, label?: string) => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, []),
  );
  const { pushToast } = useToast();

  useEffect(() => {
    writeStorage(WISHLIST_STORAGE_KEY, savedIds);
  }, [savedIds]);

  const isSaved = useCallback(
    (productId: string) => savedIds.includes(productId),
    [savedIds],
  );

  const toggleSaved = useCallback(
    (productId: string, label?: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(productId);
        pushToast({
          title: exists ? 'Removed from saved' : 'Saved for later',
          description: label,
          tone: exists ? 'default' : 'success',
        });
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [pushToast],
  );

  const value = useMemo(
    () => ({ savedIds, isSaved, toggleSaved }),
    [isSaved, savedIds, toggleSaved],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};
