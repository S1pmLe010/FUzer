import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

const USER_PROFILE_KEY = 'fuzer_user_profile_v1';
const USER_ORDERS_KEY = 'fuzer_local_orders_v1';

const DEFAULT_PROFILE = {
  fullName: 'Julian Vance',
  email: 'julian.vance@atelier-client.com',
  phone: '+1 (212) 555-0194',
  tier: 'Private Client',
  preferredCurrency: 'USD ($)',
  shippingAddress: {
    street: '480 Mercer Street, Suite 6B',
    city: 'New York',
    state: 'NY',
    postalCode: '10013',
    country: 'United States',
  },
};

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [profile, setProfile] = useState(() =>
    readStorage(USER_PROFILE_KEY, DEFAULT_PROFILE)
  );
  const [orders, setOrders] = useState(() => readStorage(USER_ORDERS_KEY, []));

  useEffect(() => {
    writeStorage(USER_PROFILE_KEY, profile);
  }, [profile]);

  useEffect(() => {
    writeStorage(USER_ORDERS_KEY, orders);
  }, [orders]);

  const updateProfile = useCallback((updates) => {
    setProfile((prev) => ({
      ...prev,
      ...updates,
      shippingAddress: updates.shippingAddress
        ? { ...prev.shippingAddress, ...updates.shippingAddress }
        : prev.shippingAddress,
    }));
  }, []);

  const addLocalOrder = useCallback((orderDraft) => {
    setOrders((prev) => [orderDraft, ...prev]);
  }, []);

  const value = useMemo(
    () => ({
      profile,
      orders,
      updateProfile,
      addLocalOrder,
    }),
    [profile, orders, updateProfile, addLocalOrder]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within a UserProvider');
  return ctx;
}
