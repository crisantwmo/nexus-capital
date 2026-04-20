export interface Asset {
  id: string;
  symbol: string;
  name: string;
  amount: number;       // Antes no existía
  currentPrice: number; // Antes era 'value'
  priceChange24h: number;
}

export interface ChartDataPoint {
  month: string;
  total: number;
}