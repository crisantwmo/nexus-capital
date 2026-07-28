import { Trash2 } from 'lucide-react';
import type { Asset } from '../context/AssetsContext';

interface AssetsCardProps {
  assets: Asset[];
  onDelete: (id: string) => void;
}

export const AssetsCard = ({ assets, onDelete }: AssetsCardProps) => {
  return (
    <div className="bg-[#0d0d1a]/80 backdrop-blur-md border border-purple-500/20 rounded-3xl p-6 h-full max-h-[220px] overflow-y-auto shadow-2xl shadow-purple-950/5">
      
      {/* Título unificado con contador en tonos morados */}
      <h2 className="text-[10px] font-black text-purple-400/70 uppercase mb-6 tracking-widest flex items-center justify-between">
        Tus Activos 
        <span className="bg-[#040408] border border-purple-900/50 px-2 py-0.5 rounded-md text-fuchsia-400 font-bold">
          {assets.length}
        </span>
      </h2>

      <div className="space-y-3">
        {assets.length === 0 ? (
          /* Caja de estado vacío purgada con bordes violeta sutiles */
          <div className="border border-dashed border-purple-500/20 bg-[#040408]/30 rounded-2xl p-12 text-center">
            <p className="text-purple-300/30 text-xs italic font-mono tracking-wide">
              Terminal vacía. Esperando órdenes...
            </p>
          </div>
        ) : (
          assets.map(asset => (
            /* Tarjetas de activos individuales con hover fucsia cósmico */
            <div 
              key={asset.id} 
              className="flex justify-between items-center bg-[#040408]/60 p-4 rounded-2xl border border-purple-900/30 hover:border-fuchsia-500/40 transition-all group"
            >
              <div>
                <h3 className="text-xs font-bold text-white tracking-wider uppercase">{asset.symbol}</h3>
                <p className="text-[9px] text-purple-300/40 font-mono mt-0.5">
                  {asset.amount.toLocaleString()} UNIDADES
                </p>
              </div>
              
              {/* Botón de eliminación estilizado */}
              <button 
                onClick={() => onDelete(asset.id)} 
                className="text-purple-400/40 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-red-500/10 cursor-pointer"
                title="Eliminar Activo"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};