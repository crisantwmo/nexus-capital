import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldAlert, User, DollarSign, Check, Shield } from 'lucide-react';
import { useGlobalAssets, type UserProfile } from '../context/AssetsContext';
import { toast } from 'sonner';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal = ({ isOpen, onClose }: Props) => {
  const { userProfile, updateProfile, todaySpent, currency } = useGlobalAssets();
  const [name, setName] = useState(userProfile.name);
  const [role, setRole] = useState<UserProfile['role']>(userProfile.role);
  const [dailyLimit, setDailyLimit] = useState(userProfile.dailyLimit.toString());

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const limitNum = Number(dailyLimit);
    
    if (!name.trim()) {
      toast.error('El nombre de usuario no puede estar vacío');
      return;
    }

    if (isNaN(limitNum) || limitNum <= 0) {
      toast.error('Ingresá un límite diario válido');
      return;
    }

    updateProfile({
      name: name.trim(),
      role,
      dailyLimit: limitNum
    });

    toast.success('Perfil y permisos actualizados');
    onClose();
  };

  const formattedSpent = currency === 'USD' 
    ? `$${todaySpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
    : `₡${(todaySpent * 515).toLocaleString('es-CR', { minimumFractionDigits: 2 })}`;

  const formattedLimit = currency === 'USD'
    ? `$${userProfile.dailyLimit.toLocaleString('en-US')}`
    : `₡${(userProfile.dailyLimit * 515).toLocaleString('es-CR')}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#0d0d1a] border border-purple-500/30 rounded-2xl w-full max-w-md p-5 shadow-2xl text-slate-200 font-mono"
        >
          {/* Header del Modal */}
          <div className="flex items-center justify-between border-b border-purple-900/40 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <User size={16} className="text-fuchsia-400" />
              <h3 className="text-xs font-black uppercase text-white tracking-widest">
                Perfil & Control de Acceso
              </h3>
            </div>
            <button 
              type="button"
              onClick={onClose}
              className="text-purple-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Monitor de Límite Diario */}
          <div className="bg-[#040408] border border-purple-900/50 p-3 rounded-xl mb-4 space-y-2">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-purple-400 flex items-center gap-1">
                <ShieldAlert size={12} className="text-amber-400" /> Gasto Diario Actual
              </span>
              <span className="text-white font-bold">{formattedSpent} / {formattedLimit}</span>
            </div>
            
            <div className="w-full h-1.5 bg-purple-950 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-500 transition-all duration-300"
                style={{ width: `${Math.min(100, (todaySpent / userProfile.dailyLimit) * 100)}%` }}
              />
            </div>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSave} className="space-y-3">
            <div>
              <label className="block text-[9px] font-bold text-purple-300 uppercase tracking-wider mb-1">
                Nombre de Usuario / Operator ID
              </label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#040408] border border-purple-900/40 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500/60 transition-all"
              />
            </div>

            {/* SELECCIÓN DE ROL */}
            <div>
              <label className="block text-[9px] font-bold text-purple-300 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Shield size={10} className="text-fuchsia-400" /> Tipo de Usuario / Nivel de Acceso
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['ADMIN', 'VIP', 'OPERATOR'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-1.5 text-[9px] font-extrabold uppercase rounded-lg border transition-all cursor-pointer ${
                      role === r
                        ? 'bg-purple-600/30 border-fuchsia-500 text-fuchsia-300'
                        : 'bg-[#040408] border-purple-900/40 text-purple-400/50 hover:text-purple-300'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[9px] font-bold text-purple-300 uppercase tracking-wider mb-1">
                Límite Diario Operativo (USD)
              </label>
              <div className="relative">
                <DollarSign size={12} className="absolute left-3 top-2.5 text-purple-400" />
                <input 
                  type="number" 
                  value={dailyLimit}
                  onChange={(e) => setDailyLimit(e.target.value)}
                  className="w-full bg-[#040408] border border-purple-900/40 rounded-lg pl-8 pr-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500/60 transition-all"
                />
              </div>
            </div>

            {/* BOTONES DE ACCIÓN */}
            <div className="pt-3 border-t border-purple-900/40 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 text-[9px] font-bold uppercase rounded-lg border border-purple-900/40 text-purple-300 hover:bg-purple-900/20 transition-all cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 text-[9px] font-black uppercase rounded-lg bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-lg shadow-purple-950/50 cursor-pointer flex items-center gap-1"
              >
                <Check size={12} /> Guardar
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};