import { useState } from 'react';
import { useGlobalAssets } from '../context/AssetsContext';
import { ProfileModal } from './ProfileModal';
import { User, Building2, UserCheck, LogOut } from 'lucide-react';
import { toast } from 'sonner';

export const Header = () => {
  const { activeAccount, setActiveAccount, userProfile, logout } = useGlobalAssets();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.info('Sesión cerrada correctamente');
  };

  return (
    <>
      <header className="flex justify-between items-center py-3 px-4 bg-[#0d0d1a]/80 border-b border-purple-500/20 font-mono mb-3">
        {/* LOGO */}
        <h1 className="text-base font-black tracking-widest text-fuchsia-400">
          HEIMDALL
        </h1>

        {/* CONTROLES DERECHA */}
        <div className="flex items-center gap-3">
          {/* SELECTOR DE CUENTAS */}
          <div className="flex bg-[#040408] border border-purple-900/50 p-1 rounded-xl gap-1">
            <button
              type="button"
              onClick={() => setActiveAccount('PERSONAL')}
              className={`px-2.5 py-1 text-[9px] font-extrabold uppercase rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                activeAccount === 'PERSONAL'
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-950'
                  : 'text-purple-400/60 hover:text-purple-200'
              }`}
            >
              <User size={10} /> Personal
            </button>
            <button
              type="button"
              onClick={() => setActiveAccount('BUSINESS')}
              className={`px-2.5 py-1 text-[9px] font-extrabold uppercase rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                activeAccount === 'BUSINESS'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950'
                  : 'text-purple-400/60 hover:text-purple-200'
              }`}
            >
              <Building2 size={10} /> Business
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {/* BOTÓN DE PERFIL */}
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-[#040408] border border-purple-900/40 px-3 py-1 rounded-xl text-[10px] text-purple-200 hover:border-fuchsia-500/50 transition-all cursor-pointer"
            >
              <span className="bg-purple-600/30 border border-fuchsia-500/40 text-fuchsia-300 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">
                {userProfile?.role || 'ADMIN'}
              </span>
              <span className="font-bold">{userProfile?.name || 'User'}</span>
              <UserCheck size={12} className="text-fuchsia-400" />
            </button>

            {/* BOTÓN RÁPIDO DE LOGOUT */}
            <button
              type="button"
              onClick={handleLogout}
              title="Cerrar Sesión"
              className="p-1.5 bg-[#040408] border border-purple-900/40 text-purple-400 hover:text-red-400 hover:border-red-500/40 rounded-xl transition-all cursor-pointer"
            >
              <LogOut size={12} />
            </button>
          </div>
        </div>
      </header>

      <ProfileModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};