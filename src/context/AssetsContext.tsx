import { createContext, useContext, useState, type ReactNode } from 'react';

// ==========================================
// 1. INTERFACES Y TIPOS DE LA APLICACIÓN
// ==========================================
export interface Asset {
  id: string;
  symbol: string;
  name: string;
  amount: number;
  currentPrice: number;
  priceChange24h: number;
}

export interface Transaction {
  id: string;
  timestamp: string;
  type: 'DEPOSIT' | 'TRANSFER' | 'EXCHANGE' | 'WITHDRAW';
  description: string;
  amount: number;
  currency: 'USD' | 'CRC';
  status: 'COMPLETED' | 'FAILED' | 'PROCESSING';
}

export interface UserProfile {
  name: string;
  role: 'ADMIN' | 'VIP' | 'OPERATOR';
  dailyLimit: number;
}

export type AccountType = 'PERSONAL' | 'BUSINESS';

interface AssetsContextType {
  assets: Asset[];
  transactionHistory: Transaction[];
  totalBalance: string;
  savingsBalance: string;
  totalPercentage: number;
  isLoading: boolean;
  executeTransaction: (type: Transaction['type'], amount: number, details?: string) => Promise<boolean>;
  deleteAsset: (id: string) => void;
  currency: 'USD' | 'CRC';
  setCurrency: (c: 'USD' | 'CRC') => void;
  isPrivate: boolean;
  setIsPrivate: (v: boolean) => void;
  transferToSavings: (amount: number) => boolean;
  withdrawFromSavings: (amount: number) => boolean;
  
  userProfile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;
  activeAccount: AccountType;
  setActiveAccount: (account: AccountType) => void;
  todaySpent: number;
  logout: () => void;
}

const AssetsContext = createContext<AssetsContextType | undefined>(undefined);

// ==========================================
// 2. PROVIDER PRINCIPAL
// ==========================================
export const AssetsProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrency] = useState<'USD' | 'CRC'>('USD');
  const [isPrivate, setIsPrivate] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [savingsBalanceRaw, setSavingsBalanceRaw] = useState<number>(153000);

  const [activeAccount, setActiveAccount] = useState<AccountType>('PERSONAL');
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: localStorage.getItem('nexus_user') || 'Admin_Keny',
    role: 'ADMIN',
    dailyLimit: 2500000
  });

  const [personalAssets, setPersonalAssets] = useState<Asset[]>([
    { id: '1', symbol: 'HMDL', name: 'Heimdall Reserve', amount: 80, currentPrice: 25000, priceChange24h: 2.4 },
    { id: '2', symbol: 'HMDL', name: 'Heimdall Staking', amount: 2, currentPrice: 25000, priceChange24h: 1.1 },
  ]);

  const [businessAssets, setBusinessAssets] = useState<Asset[]>([
    { id: 'b1', symbol: 'HMDL', name: 'Corporate Vault', amount: 500, currentPrice: 25000, priceChange24h: 3.5 },
  ]);

  const [personalHistory, setPersonalHistory] = useState<Transaction[]>([
    { id: 'tx1', timestamp: '4:31', type: 'TRANSFER', description: 'sinpe 4', amount: 2000000, currency: 'USD', status: 'COMPLETED' },
    { id: 'tx2', timestamp: '4:31', type: 'TRANSFER', description: 'FONDOS INSUFICIENTES: sinpe 4', amount: 200000000, currency: 'USD', status: 'FAILED' },
    { id: 'tx3', timestamp: '4:31', type: 'TRANSFER', description: 'SINPE 3', amount: 200000, currency: 'USD', status: 'COMPLETED' },
    { id: 'tx4', timestamp: '4:30', type: 'DEPOSIT', description: 'sinpe 2', amount: 2000000, currency: 'USD', status: 'COMPLETED' },
    { id: 'tx5', timestamp: '4:30', type: 'DEPOSIT', description: 'sinpe 1', amount: 50000, currency: 'USD', status: 'COMPLETED' },
  ]);

  const [businessHistory, setBusinessHistory] = useState<Transaction[]>([]);

  const assets = activeAccount === 'PERSONAL' ? personalAssets : businessAssets;
  const setAssets = activeAccount === 'PERSONAL' ? setPersonalAssets : setBusinessAssets;
  const transactionHistory = activeAccount === 'PERSONAL' ? personalHistory : businessHistory;
  const setTransactionHistory = activeAccount === 'PERSONAL' ? setPersonalHistory : setBusinessHistory;

  const updateProfile = (updated: Partial<UserProfile>) => {
    setUserProfile(prev => {
      const newProfile = { ...prev, ...updated };
      if (updated.name) localStorage.setItem('nexus_user', updated.name);
      return newProfile;
    });
  };

  const logout = () => {
    localStorage.removeItem('nexus_user');
    setUserProfile({
      name: '',
      role: 'ADMIN',
      dailyLimit: 2500000
    });
  };

  const todaySpent = transactionHistory
    .filter(tx => (tx.type === 'TRANSFER' || tx.type === 'WITHDRAW') && tx.status === 'COMPLETED')
    .reduce((acc, curr) => {
      const amountUSD = curr.currency === 'CRC' ? curr.amount / 515 : curr.amount;
      return acc + amountUSD;
    }, 0);

  const rawTotalUSD = assets.reduce((acc, curr) => acc + (curr.currentPrice * curr.amount), 0);
  const totalBalance = currency === 'USD' 
    ? rawTotalUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : (rawTotalUSD * 515).toLocaleString('es-CR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const savingsBalance = currency === 'USD'
    ? savingsBalanceRaw.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : (savingsBalanceRaw * 515).toLocaleString('es-CR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const totalPercentage = 1.80;

  const transferToSavings = (amount: number): boolean => {
    const amountInUSD = currency === 'CRC' ? amount / 515 : amount;
    if (amountInUSD > rawTotalUSD) return false;

    setSavingsBalanceRaw(prev => prev + amountInUSD);
    const timestamp = new Date().toLocaleTimeString().slice(0, 5);
    const newTx: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp,
      type: 'TRANSFER',
      description: 'Traslado a Bolsillo Ahorros',
      amount,
      currency,
      status: 'COMPLETED'
    };
    setTransactionHistory(prev => [newTx, ...prev]);
    return true;
  };

  const withdrawFromSavings = (amount: number): boolean => {
    const amountInUSD = currency === 'CRC' ? amount / 515 : amount;
    if (amountInUSD > savingsBalanceRaw) return false;

    setSavingsBalanceRaw(prev => prev - amountInUSD);
    const timestamp = new Date().toLocaleTimeString().slice(0, 5);
    const newTx: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp,
      type: 'DEPOSIT',
      description: 'Retiro desde Bolsillo Ahorros',
      amount,
      currency,
      status: 'COMPLETED'
    };
    setTransactionHistory(prev => [newTx, ...prev]);
    return true;
  };

  const executeTransaction = async (type: Transaction['type'], amount: number, details = ""): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1200));

    const timestamp = new Date().toLocaleTimeString().slice(0, 5);
    const newId = Math.random().toString(36).substr(2, 9);
    const amountInUSD = currency === 'CRC' ? amount / 515 : amount;

    if ((type === 'TRANSFER' || type === 'WITHDRAW') && (todaySpent + amountInUSD) > userProfile.dailyLimit) {
      const failedTx: Transaction = {
        id: newId,
        timestamp,
        type,
        description: `LÍMITE DIARIO EXCEDIDO: ${details || 'Transferencia'}`,
        amount,
        currency,
        status: 'FAILED'
      };
      setTransactionHistory(prev => [failedTx, ...prev]);
      setIsLoading(false);
      return false;
    }

    if ((type === 'TRANSFER' || type === 'WITHDRAW') && amountInUSD > rawTotalUSD) {
      const failedTx: Transaction = {
        id: newId,
        timestamp,
        type,
        description: `FONDOS INSUFICIENTES: ${details || 'sinpe'}`,
        amount,
        currency,
        status: 'FAILED'
      };
      setTransactionHistory(prev => [failedTx, ...prev]);
      setIsLoading(false);
      return false;
    }

    if (type === 'DEPOSIT') {
      const assetPrice = 25000;
      const units = amountInUSD / assetPrice;
      const newAsset: Asset = {
        id: newId,
        symbol: "HMDL",
        name: activeAccount === 'PERSONAL' ? "Heimdall Core" : "Corporate Core",
        amount: units,
        currentPrice: assetPrice,
        priceChange24h: 1.5
      };
      setAssets(prev => [...prev, newAsset]);
    }

    const successTx: Transaction = {
      id: newId,
      timestamp,
      type,
      description: details || (type === 'DEPOSIT' ? 'Depósito de fondos' : 'Transferencia enviada'),
      amount,
      currency,
      status: 'COMPLETED'
    };

    setTransactionHistory(prev => [successTx, ...prev]);
    setIsLoading(false);
    return true;
  };

  const deleteAsset = (id: string) => {
    setAssets(prev => prev.filter(a => a.id !== id));
  };

  return (
    <AssetsContext.Provider value={{
      assets,
      transactionHistory,
      totalBalance,
      savingsBalance,
      totalPercentage,
      isLoading,
      executeTransaction,
      deleteAsset,
      currency,
      setCurrency,
      isPrivate,
      setIsPrivate,
      transferToSavings,
      withdrawFromSavings,
      userProfile,
      updateProfile,
      activeAccount,
      setActiveAccount,
      todaySpent,
      logout
    }}>
      {children}
    </AssetsContext.Provider>
  );
};

export const useGlobalAssets = () => {
  const context = useContext(AssetsContext);
  if (!context) {
    throw new Error('useGlobalAssets debe ser usado dentro de un AssetsProvider');
  }
  return context;
};