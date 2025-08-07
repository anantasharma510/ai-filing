'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface CoinContextType {
  coinCount: number;
  updateCoinCount: (newCount: number) => void;
}

const CoinContext = createContext<CoinContextType | undefined>(undefined);

export function useCoinCount() {
  const context = useContext(CoinContext);
  if (context === undefined) {
    throw new Error('useCoinCount must be used within a CoinProvider');
  }
  return context;
}

interface CoinProviderProps {
  children: ReactNode;
  initialCoinCount?: number;
}

export function CoinProvider({
  children,
  initialCoinCount = 0,
}: CoinProviderProps) {
  const [coinCount, setCoinCount] = useState(initialCoinCount);

  const updateCoinCount = (newCount: number) => {
    setCoinCount(newCount);
  };

  return (
    <CoinContext.Provider value={{ coinCount, updateCoinCount }}>
      {children}
    </CoinContext.Provider>
  );
}
