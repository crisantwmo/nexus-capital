import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

interface BalanceProps {
  amount: string;
  percentage: string;
  chartData: any[]; // Recibe los datos dinámicos desde App.tsx
}

export const BalanceCard = ({ amount, percentage, chartData }: BalanceProps) => {
  return (
    <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-xl shadow-2xl flex flex-col h-full overflow-hidden">
      {/* Encabezado de la Tarjeta */}
      <div>
        <p className="text-slate-500 text-xs uppercase tracking-[0.2em] font-bold">
          Patrimonio Neto Total
        </p>
        <h2 className="text-5xl font-black mt-2 tracking-tighter text-white italic">
          {amount}
        </h2>
        <div className="flex items-center gap-2 mt-4">
          <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase">
            ↑ {percentage}
          </span>
          <span className="text-slate-600 text-[10px] uppercase font-bold tracking-widest">
            vs. mes anterior
          </span>
        </div>
      </div>

      {/* Gráfica de Área Dinámica */}
      <div className="h-32 w-full mt-8 -mb-4 -mx-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0f172a', 
                border: '1px solid #1e293b', 
                borderRadius: '12px',
                fontSize: '12px' 
              }}
              itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
              cursor={{ stroke: '#1e293b', strokeWidth: 2 }}
            />
            <Area 
              type="monotone" 
              dataKey="total" 
              stroke="#10b981"
              fill="url(#colorTotal)" 
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};