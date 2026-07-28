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

export type UserRole = 'admin' | 'user' | 'guest';

export interface AuthUser {
  documentId?: string;
  firstName?: string;
  lastName?: string;
  fullName: string;
  role: UserRole;
}