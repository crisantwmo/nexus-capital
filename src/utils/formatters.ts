export const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('es-CR', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};