import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import type { Transaction } from '../context/AssetsContext';

interface Props {
  history: Transaction[];
  currentBalance: number;
  currency: string;
}

export const AnalyticsChart = ({ history, currentBalance, currency }: Props) => {
  // 1. Filtrar solo completadas y ordenarlas desde la más antigua a la más nueva
  const completedTx = history
    .filter((tx) => tx.status === 'COMPLETED')
    .reverse();

  // 2. Calcular cuál era el saldo inicial antes de todas las transacciones registradas
  let totalNetChanges = 0;
  completedTx.forEach((tx) => {
    if (tx.type === 'DEPOSIT') {
      totalNetChanges += tx.amount;
    } else if (tx.type === 'TRANSFER') {
      totalNetChanges -= tx.amount;
    }
  });

  const startingBalance = Math.max(0, currentBalance - totalNetChanges);

  // 3. Construir la serie temporal acumulando saldo hacia adelante
  let accum = startingBalance;
  
  const chartData = [
    { time: 'Inicio', balance: startingBalance },
    ...completedTx.map((tx) => {
      if (tx.type === 'DEPOSIT') {
        accum += tx.amount;
      } else if (tx.type === 'TRANSFER') {
        accum -= tx.amount;
      }
      return {
        time: tx.timestamp,
        balance: accum,
      };
    }),
  ];

  // Helper para formatear montos grandes (K, M, B)
  const formatYAxis = (val: number) => {
    const symbol = currency === 'USD' ? '$' : '₡';
    if (val >= 1_000_000_000) return `${symbol}${(val / 1_000_000_000).toFixed(1)}B`;
    if (val >= 1_000_000) return `${symbol}${(val / 1_000_000).toFixed(1)}M`;
    if (val >= 1_000) return `${symbol}${(val / 1_000).toFixed(0)}k`;
    return `${symbol}${val}`;
  };

  return (
    <div className="bg-[#0d0d1a]/80 backdrop-blur-md border border-purple-500/20 rounded-2xl p-3 shadow-2xl shadow-purple-950/5">
      <div className="flex justify-between items-center mb-1 px-1">
        <h3 className="text-[9px] font-black text-purple-400/70 uppercase tracking-widest">
          Rendimiento & Flujo de Capital
        </h3>
        <span className="text-[9px] font-bold text-fuchsia-400 font-mono">
          LIVE METRICS
        </span>
      </div>

      <div className="h-[90px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 15, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#c084fc" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#c084fc" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="time" 
              stroke="#6b21a8" 
              tick={{ fontSize: 8, fill: '#a855f7' }} 
              tickLine={false} 
            />
            <YAxis 
              stroke="#6b21a8" 
              tick={{ fontSize: 8, fill: '#a855f7' }} 
              tickLine={false}
              width={45}
              tickFormatter={formatYAxis}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#040408', 
                borderColor: '#a855f7', 
                borderRadius: '8px', 
                fontSize: '10px',
                fontFamily: 'monospace' 
              }}
              labelStyle={{ color: '#e9d5ff' }}
              itemStyle={{ color: '#f0abfc' }}
              formatter={(val: any) => [`${currency === 'USD' ? '$' : '₡'}${Number(val).toLocaleString()}`, 'Balance']}
            />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke="#d8b4fe" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorBalance)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};