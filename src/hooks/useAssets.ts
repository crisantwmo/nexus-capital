import { useState, useMemo, useEffect } from 'react';
import axios from 'axios';
import type { Asset, ChartDataPoint } from '../types';

export const useAssets = () => {
  const [assets, setAssets] = useState<Asset[]>(() => {
    const saved = localStorage.getItem('nexus_assets');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "BTC", percentage: 45, color: "bg-emerald-500", text: "text-emerald-500" },
    ];
  });

  const [realPrices, setRealPrices] = useState<Record<string, number>>({});
  const [currency, setCurrency] = useState<'USD' | 'CRC'>('USD');
  const [exchangeRate, setExchangeRate] = useState(515);
  const [isLoading, setIsLoading] = useState(true);
  const [isPrivate, setIsPrivate] = useState(false);

  useEffect(() => {
    localStorage.setItem('nexus_assets', JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const cryptoRes = await axios.get(
          'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd'
        );
        setRealPrices({
          BTC: cryptoRes.data.bitcoin?.usd || 65000,
          ETH: cryptoRes.data.ethereum?.usd || 3200,
          SOL: cryptoRes.data.solana?.usd || 140,
        });
        // Aquí podrías conectar una API de tipo de cambio real
        setExchangeRate(515);
      } catch (e) {
        console.error("Error al sincronizar datos financieros");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, []);

  const totalBalanceNumeric = useMemo(() => {
    return assets.reduce((acc, asset) => {
      const price = realPrices[asset.name.toUpperCase()] || (asset.percentage * 150);
      return acc + price;
    }, 0);
  }, [assets, realPrices]);

  const totalBalance = useMemo(() => {
    const value = currency === 'USD' ? totalBalanceNumeric : totalBalanceNumeric * exchangeRate;
    return new Intl.NumberFormat(currency === 'USD' ? 'en-US' : 'es-CR', {
      style: 'currency',
      currency: currency,
    }).format(value);
  }, [totalBalanceNumeric, currency, exchangeRate]);

  const totalPercentage = useMemo(() => {
    return assets.reduce((acc, asset) => acc + asset.percentage, 0);
  }, [assets]);

  const chartData: ChartDataPoint[] = useMemo(() => {
    const base = totalBalanceNumeric > 0 ? totalBalanceNumeric : 5000;
    return [
      { month: 'P1', total: base * 0.8 },  // Cambiamos 'name' por 'month'
      { month: 'P2', total: base * 0.95 },
      { month: 'Hoy', total: base },
    ];
  }, [totalBalanceNumeric]);

  const addAsset = (name: string) => {
    const cleanName = name.trim().toUpperCase();
    if (assets.some(a => a.name.toUpperCase() === cleanName)) {
      throw new Error("Ese activo ya existe");
    }
    const newAsset: Asset = {
      id: Date.now(),
      name: cleanName,
      percentage: Math.floor(Math.random() * 25) + 5,
      color: "bg-emerald-500",
      text: "text-emerald-500"
    };
    setAssets(prev => [...prev, newAsset]);
  };

  const deleteAsset = (id: number) => setAssets(prev => prev.filter(a => a.id !== id));

  return {
    assets, totalBalance, totalPercentage, chartData,
    addAsset, deleteAsset, currency, setCurrency,
    isLoading, isPrivate, setIsPrivate
  };
};