export interface Asset {
  id: string;
  symbol: string;
  name: string;
  amount: number; 
  currentPrice: number;  
  priceChange24h: number; 
}