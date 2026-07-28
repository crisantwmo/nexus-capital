// src/layout/MainLayout.tsx
import { type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

interface Props {
  children: ReactNode;
}

export const MainLayout = ({ children }: Props) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success('Sesión cerrada correctamente');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#07070c] text-white font-mono">
      {/* Header global conectado al estado de autenticación */}
      <header className="p-6 flex justify-between items-center max-w-7xl mx-auto border-b border-purple-900/20">
        
        {/* Título unificado con la identidad de Heimdall */}
        <h1 className="text-xl font-extrabold tracking-widest bg-gradient-to-r from-violet-400 via-fuchsia-500 to-indigo-400 bg-clip-text text-transparent uppercase">
          HEIMDALL
        </h1>
        
        {user && (
          <div className="flex items-center gap-4 bg-[#0d0d1a]/80 backdrop-blur-md border border-purple-500/20 px-4 py-2 rounded-xl shadow-lg shadow-purple-950/10">
            {/* Indicador visual de Rol */}
            <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-md ${
              user.role === 'admin' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
              user.role === 'user' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
              'bg-purple-500/20 text-purple-400 border border-purple-500/30'
            }`}>
              {user.role}
            </span>

            {/* Nombre del Usuario Dinámico */}
            <span className="text-sm font-medium text-purple-200">
              {user.fullName}
            </span>

            {/* Botón de Cerrar Sesión Activo */}
            <button 
              onClick={handleLogout}
              className="p-1.5 hover:bg-purple-950/40 rounded-lg text-purple-400 hover:text-fuchsia-400 transition-colors group relative cursor-pointer"
              title="Cerrar Sesión"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth={2} 
                stroke="currentColor" 
                className="w-5 h-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 006 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
              </svg>
            </button>
          </div>
        )}
      </header>
      
      <main className="p-6 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
};