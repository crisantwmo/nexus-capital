import React, { useState } from 'react';
import { useGlobalAssets } from '../context/AssetsContext';
import { UserPlus, ShieldCheck, Lock, Mail, User } from 'lucide-react';

interface RegisterProps {
  onSwitchToLogin: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onSwitchToLogin }) => {
  const { updateProfile } = useGlobalAssets();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.username.trim() || !formData.email.trim() || !formData.password) {
      setError('Por favor completá todos los campos requeridos.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    // Registra e inicia sesión con el nuevo perfil
    updateProfile({ name: formData.username.trim() });
  };

  return (
    <div className="w-full max-w-sm bg-[#0d0d1a] border border-purple-500/30 p-6 rounded-2xl shadow-2xl space-y-4 font-mono">
      <div className="text-center space-y-1">
        <div className="inline-flex p-2 bg-purple-950/40 border border-purple-800/40 rounded-xl mb-1 text-fuchsia-400">
          <UserPlus size={20} />
        </div>
        <h1 className="text-xl font-black text-fuchsia-400 tracking-widest">HEIMDALL</h1>
        <p className="text-xs text-purple-300/70">Registro de Cuenta Bancaria</p>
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
            placeholder="Ej: Keny_Dev"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            className="w-full bg-[#040408] border border-purple-900/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500 transition-all"
            required
            autoFocus
          />
        </div>

        <div>
          <label className="text-[10px] text-purple-400 uppercase font-bold mb-1 flex items-center gap-1">
            <Mail size={12} /> Correo Electrónico
          </label>
          <input
            type="email"
            placeholder="usuario@heimdall.io"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-[#040408] border border-purple-900/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500 transition-all"
            required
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

        <div>
          <label className="text-[10px] text-purple-400 uppercase font-bold mb-1 flex items-center gap-1">
            <ShieldCheck size={12} /> Confirmar Contraseña
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            className="w-full bg-[#040408] border border-purple-900/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500 transition-all"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase rounded-xl transition-all shadow-lg shadow-purple-950/50 cursor-pointer mt-2"
        >
          Crear Cuenta Bancaria
        </button>
      </form>

      <div className="text-center pt-2 border-t border-purple-900/40">
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-[10px] text-fuchsia-400 hover:underline cursor-pointer font-semibold"
        >
          ¿Ya tenés cuenta? Iniciar Sesión
        </button>
      </div>
    </div>
  );
};