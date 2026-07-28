import type { Transaction } from '../context/AssetsContext';
import { ArrowUpRight, ArrowDownLeft, RefreshCw, AlertTriangle } from 'lucide-react';

interface Props {
  history: Transaction[];
}

export const TransactionHistory = ({ history }: Props) => {
  return (
    <div className="bg-[#0d0d1a]/80 backdrop-blur-md border border-purple-500/20 rounded-2xl p-4 shadow-2xl shadow-purple-950/5 h-full max-h-[460px]">
      <h2 className="text-[9px] font-black text-purple-400/70 uppercase mb-3 tracking-widest">
        Historial de Operaciones
      </h2>

      <div className="overflow-y-auto max-h-[400px] pr-1 space-y-2 custom-scrollbar">
        {history.length === 0 ? (
          <div className="border border-dashed border-purple-500/10 bg-[#040408]/20 rounded-xl p-6 text-center">
            <p className="text-purple-300/20 text-xs italic font-mono">No hay registros en el libro contable.</p>
          </div>
        ) : (
          history.map((tx) => (
            <div 
              key={tx.id} 
              className={`flex justify-between items-center bg-[#040408]/40 p-2.5 rounded-xl border transition-all ${
                tx.status === 'FAILED' ? 'border-red-500/20 bg-red-950/5' : 'border-purple-900/20'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`p-1.5 rounded-lg border ${
                  tx.status === 'FAILED' ? 'bg-red-500/10 border-red-500/30 text-red-400' :
                  tx.type === 'DEPOSIT' ? 'bg-purple-500/10 border-purple-500/20 text-fuchsia-400' :
                  tx.type === 'TRANSFER' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' :
                  'bg-violet-500/10 border-violet-500/20 text-violet-400'
                }`}>
                  {tx.status === 'FAILED' ? <AlertTriangle size={12} /> :
                   tx.type === 'DEPOSIT' ? <ArrowDownLeft size={12} /> :
                   tx.type === 'TRANSFER' ? <ArrowUpRight size={12} /> :
                   <RefreshCw size={12} />}
                </div>

                <div>
                  <p className={`text-[11px] font-bold tracking-wide ${tx.status === 'FAILED' ? 'text-red-400' : 'text-white'}`}>
                    {tx.description}
                  </p>
                  <p className="text-[8px] text-purple-300/40 font-mono mt-0.5 uppercase">
                    {tx.timestamp} • ID: {tx.id}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className={`text-[11px] font-extrabold font-mono ${
                  tx.status === 'FAILED' ? 'text-red-400/70 line-through' :
                  tx.type === 'DEPOSIT' ? 'text-fuchsia-400' : 'text-purple-300'
                }`}>
                  {tx.type === 'DEPOSIT' ? '+' : '-'}{tx.currency === 'USD' ? '$' : '₡'}{tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
                <p className={`text-[7px] font-black tracking-widest uppercase ${
                  tx.status === 'FAILED' ? 'text-red-500' :
                  tx.status === 'PROCESSING' ? 'text-amber-400' : 'text-purple-400/40'
                }`}>
                  {tx.status}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};