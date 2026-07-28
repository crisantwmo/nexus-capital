import React, { useState } from 'react';
import { useGlobalAssets } from '../context/AssetsContext';
import { LogIn, Lock, User, ShieldCheck } from 'lucide-react';

interface LoginProps {
  onSwitchToRegister: () => void;
}

export const Login: React.FC<LoginProps> = ({ onSwitchToRegister }) => {
  const { updateProfile } = useGlobalAssets();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.username.trim() || !formData.password) {
      setError('Ingresá tu usuario y contraseña.');
      return;
    }

    updateProfile({ name: formData.username.trim() });
  };

  const handleQuickLogin = (roleName: string) => {
    updateProfile({ name: roleName });
  };

  return (
    <div className="w-full max-w-sm bg-[#0d0d1a] border border-purple-500/30 p-6 rounded-2xl shadow-2xl space-y-5 font-mono">
      <div className="text-center space-y-1">
        <div className="inline-flex p-2 bg-purple-950/40 border border-purple-800/40 rounded-xl mb-1 text-fuchsia-400">
          <LogIn size={20} />
        </div>
        <h1 className="text-xl font-black text-fuchsia-400 tracking-widest">HEIMDALL</h1>
        <p className="text-xs text-purple-300/70">Acceso Seguro a Banca en Línea</p>
      </div>

      {error && (
        <div className="bg-red-950/50 border border-red-500/50 text-red-300 text-[10px] p-2 rounded-lg text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-[10px] text-purple-400 uppercase font-bold mb-1 flex items-center gap-1">
            <User size={12} /> Usuario
          </label>
          <input
            type="text"
            placeholder="Ej: Admin_Keny"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            className="w-full bg-[#040408] border border-purple-900/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500 transition-all"
            required
            autoFocus
          />
        </div>

        <div>
          <label className="text-[10px] text-purple-400 uppercase font-bold mb-1 flex items-center gap-1">
            <Lock size={12} /> Contraseña
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full bg-[#040408] border border-purple-900/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500 transition-all"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase rounded-xl transition-all shadow-lg shadow-purple-950/50 cursor-pointer mt-1"
        >
          Iniciar Sesión
        </button>
      </form>

      {/* Accesos rápidos de desarrollo */}
      <div className="pt-2 border-t border-purple-900/40 space-y-2">
        <p className="text-[9px] text-purple-400/60 uppercase font-bold text-center">Modo de prueba rápido:</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => handleQuickLogin('Admin_Keny')}
            className="flex-1 py-1.5 bg-[#040408] border border-purple-900/50 hover:border-fuchsia-500/50 text-[10px] text-purple-200 rounded-lg transition-all cursor-pointer font-bold flex items-center justify-center gap-1"
          >
            <ShieldCheck size={12} className="text-fuchsia-400" /> Admin_Keny
          </button>
          <button
            type="button"
            onClick={() => handleQuickLogin('Operator_User')}
            className="flex-1 py-1.5 bg-[#040408] border border-purple-900/50 hover:border-fuchsia-500/50 text-[10px] text-purple-200 rounded-lg transition-all cursor-pointer font-bold"
          >
            Operator
          </button>
        </div>
      </div>

      <div className="text-center pt-1">
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="text-[10px] text-fuchsia-400 hover:underline cursor-pointer font-semibold"
        >
          ¿No tenés cuenta? Registrarse
        </button>
      </div>
    </div>
  );
};