import { Trash2 } from 'lucide-react';
import type { Asset } from '../context/AssetsContext';

interface AssetsCardProps {
  assets: Asset[];
  onDelete: (id: string) => void;
}

export const AssetsCard = ({ assets, onDelete }: AssetsCardProps) => {
  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 h-full min-h-[400px]">
      <h2 className="text-[10px] font-black text-slate-500 uppercase mb-6 tracking-widest flex items-center justify-between">
        Tus Activos <span className="bg-slate-800 px-2 py-0.5 rounded-full text-emerald-500">{assets.length}</span>
      </h2>
      <div className="space-y-3">
        {assets.length === 0 ? (
          <div className="border-2 border-dashed border-slate-800 rounded-3xl p-12 text-center">
            <p className="text-slate-600 text-xs italic font-mono">Terminal vacía. Esperando órdenes...</p>
          </div>
        ) : (
          assets.map(asset => (
            <div key={asset.id} className="flex justify-between items-center bg-slate-950/40 p-4 rounded-2xl border border-slate-800/50 hover:border-emerald-500/30 transition-all">
              <div>
                <h3 className="text-xs font-bold text-white tracking-tight">{asset.symbol}</h3>
                <p className="text-[9px] text-slate-500 font-mono">{asset.amount.toLocaleString()} UNIDADES</p>
              </div>
              <button onClick={() => onDelete(asset.id)} className="text-slate-600 hover:text-red-500 transition-colors p-2">
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};