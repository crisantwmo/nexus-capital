import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Login = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulamos login guardando el nombre
    localStorage.setItem('nexus_user', user || "Invitado");
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-slate-900/50 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl"
      >
        <h1 className="text-3xl font-black text-white text-center mb-2 italic uppercase">
          Nexus<span className="text-emerald-500 not-italic font-light">Capital</span>
        </h1>
        <p className="text-slate-500 text-[10px] text-center uppercase tracking-widest mb-8">System Access • Terminal v2.4</p>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-[10px] font-black text-slate-500 uppercase ml-2">Operator Name</label>
            <input 
              type="text" 
              value={user}
              onChange={(e) => setUser(e.target.value)}
              placeholder="Ej: K. Zuñiga"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none transition-all font-mono text-sm"
            />
          </div>
          <button type="submit" className="w-full bg-emerald-500 text-slate-950 font-black py-3 rounded-xl uppercase text-xs tracking-widest hover:bg-emerald-400 transition-all active:scale-95">
            Iniciar Sesión
          </button>
          <button 
            type="button"
            onClick={() => {
              localStorage.setItem('nexus_user', 'Guest_User');
              navigate('/dashboard');
            }}
            className="w-full bg-slate-800 text-slate-400 font-bold py-3 rounded-xl uppercase text-[10px] tracking-widest hover:bg-slate-700 transition-all"
          >
            Entrar como Invitado
          </button>
        </form>
      </motion.div>
    </div>
  );
};