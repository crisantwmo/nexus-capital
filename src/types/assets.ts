export interface Asset {
  id: string;
  symbol: string;
  name: string;
  amount: number;      // Asegúrate de que esto exista
  currentPrice: number; // Antes era 'value' o similar
  priceChange24h: number;
}