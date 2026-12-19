import React, { createContext, useContext, useEffect, useState } from 'react';
import { SUPPORTED_CURRENCIES, type CurrencyCode } from '../lib/validation';
import { useAuth } from './AuthContext';

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
}

const STORAGE_KEY = 'montriloge_currency';

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const { profile } = useAuth();
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    if (typeof window === 'undefined') return 'USD';
    const stored = window.localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
    if (stored && SUPPORTED_CURRENCIES.includes(stored)) return stored;
    return 'USD';
  });

  useEffect(() => {
    if (profile?.preferredCurrency && SUPPORTED_CURRENCIES.includes(profile.preferredCurrency)) {
      setCurrencyState(profile.preferredCurrency);
      window.localStorage.setItem(STORAGE_KEY, profile.preferredCurrency);
    }
  }, [profile?.preferredCurrency]);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, code);
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
  return ctx;
}
