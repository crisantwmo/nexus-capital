import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  amount: number;
  currentPrice: number;
  priceChange24h: number;
}

interface AssetsContextType {
  assets: Asset[];
  totalBalance: string;
  totalPercentage: number;
  isLoading: boolean;
  addAsset: (amount: number) => void;
  deleteAsset: (id: string) => void;
  currency: 'USD' | 'CRC';
  setCurrency: (c: 'USD' | 'CRC') => void;
  isPrivate: boolean;
  setIsPrivate: (v: boolean) => void;
}

const AssetsContext = createContext<AssetsContextType | undefined>(undefined);

export const AssetsProvider = ({ children }: { children: ReactNode }) => {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [currency, setCurrency] = useState<'USD' | 'CRC'>('USD');
  const [isPrivate, setIsPrivate] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const exchangeRate = 515; // Tipo de cambio USD a CRC

  const addAsset = (amount: number) => {
    const newAsset: Asset = { 
      id: Math.random().toString(36).substr(2, 9), 
      symbol: "NEW", 
      name: "New Asset", 
      amount, 
      currentPrice: 25000, 
      priceChange24h: 1.5 
    };
    setAssets(prev => [...prev, newAsset]);
  };

  const deleteAsset = (id: string) => setAssets(prev => prev.filter(a => a.id !== id));

  const rawTotal = assets.reduce((acc, curr) => acc + (curr.currentPrice * curr.amount), 0);
  const displayTotal = currency === 'USD' ? rawTotal : rawTotal * exchangeRate;
  
  const totalBalance = displayTotal.toLocaleString(currency === 'USD' ? 'en-US' : 'es-CR', { 
    minimumFractionDigits: 2, maximumFractionDigits: 2 
  });

  const totalPercentage = assets.length > 0 ? assets.reduce((acc, curr) => acc + curr.priceChange24h, 0) / assets.length : 0;

  return (
    <AssetsContext.Provider value={{ 
      assets, totalBalance, totalPercentage, isLoading, 
      addAsset, deleteAsset, currency, setCurrency, isPrivate, setIsPrivate 
    }}>
      {children}
    </AssetsContext.Provider>
  );
};

export const useGlobalAssets = () => {
  const context = useContext(AssetsContext);
  if (!context) throw new Error("useGlobalAssets must be used within AssetsProvider");
  return context;
};