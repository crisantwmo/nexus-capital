import { useState } from 'react';
import { motion } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { useGlobalAssets } from '../context/AssetsContext';
import { AssetsCard } from '../components/AssetsCard';
import { Eye, EyeOff, LogOut, Terminal } from 'lucide-react';

export const Dashboard = () => {
  const navigate = useNavigate();
  const { assets, totalBalance, isLoading, addAsset, deleteAsset, currency, setCurrency, isPrivate, setIsPrivate } = useGlobalAssets();
  const [amount, setAmount] = useState("");
  const userName = localStorage.getItem('nexus_user') || "Guest_User";

  const handleLogout = () => {
    localStorage.removeItem('nexus_user');
    navigate('/');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#020617] text-slate-200 p-6 font-sans">
      <Toaster richColors theme="dark" />
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* HEADER CON BOTÓN DE CERRAR SESIÓN */}
        <header className="flex justify-between items-center bg-slate-900/20 p-4 rounded-2xl border border-slate-800/50">
          <h1 className="text-2xl font-black text-white italic uppercase tracking-tighter">
            Nexus<span className="text-emerald-500 not-italic font-light">Capital</span>
          </h1>

          <div className="flex items-center gap-3">
            <button onClick={() => setCurrency(currency === 'USD' ? 'CRC' : 'USD')} className="flex items-center gap-2 bg-slate-800/40 border border-slate-700 px-3 py-1.5 rounded-xl hover:bg-slate-700 transition-all">
              <span className="text-[10px] font-black text-emerald-500">{currency === 'USD' ? '$' : '₡'}</span>
              <span className="text-[10px] font-bold text-slate-300">{currency}</span>
            </button>

            <button onClick={() => setIsPrivate(!isPrivate)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
              {isPrivate ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>

            <div className="flex items-center gap-3 bg-slate-800/50 border border-slate-700 px-3 py-1.5 rounded-xl">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-emerald-500/20 rounded flex items-center justify-center text-emerald-500 text-[10px] font-bold">{userName[0].toUpperCase()}</div>
                <span className="text-[11px] font-medium text-slate-300">{userName}</span>
              </div>
              <button onClick={handleLogout} className="text-slate-500 hover:text-red-400 transition-colors ml-1 border-l border-slate-700 pl-2">
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl">
              <p className="text-[9px] font-black text-slate-500 tracking-widest uppercase mb-2">Patrimonio Total ({currency})</p>
              <h2 className="text-5xl font-black text-white tracking-tighter">
                {currency === 'USD' ? '$' : '₡'}{isPrivate ? "••••••" : totalBalance}
              </h2>
            </div>

            {/* FORMULARIO SIMPLIFICADO (SIN BARRA DE SÍMBOLO) */}
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl">
              <h3 className="text-[10px] font-black text-slate-500 uppercase mb-4 text-center tracking-widest">Nueva Operación</h3>
              <input 
                type="number" placeholder="CANTIDAD A OPERAR" value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-500/50 outline-none transition-all mb-4"
              />
              <button onClick={() => { addAsset(Number(amount)); toast.success("Operación procesada"); setAmount(""); }} className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3 rounded-xl text-[10px] uppercase transition-all">
                Confirmar Transacción
              </button>
            </div>
          </div>

          <div className="md:col-span-5">
            <AssetsCard assets={assets} onDelete={deleteAsset} />
          </div>

          <div className="md:col-span-3">
             <div className="bg-slate-950/80 border border-slate-800 p-6 rounded-3xl font-mono min-h-[350px]">
                <h3 className="text-[9px] font-black text-emerald-500 mb-4 flex items-center gap-2"><Terminal size={10} /> TERMINAL_LOGS</h3>
                <div className="text-[10px] space-y-2 text-slate-500">
                    <p>[SYS] AUTH_SUCCESS: {userName}</p>
                    <p>[SYS] LOCATION: San José, CR</p>
                    <p>[SYS] CURRENCY_SYNC: {currency}</p>
                    {assets.map((a, i) => <p key={i} className="text-emerald-500/60">[{new Date().toLocaleTimeString().slice(0,5)}] UPDATE: {a.symbol} +{a.amount}</p>)}
                </div>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};