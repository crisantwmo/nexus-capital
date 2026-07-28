import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { useGlobalAssets, type Transaction } from '../context/AssetsContext';
import { AssetsCard } from '../components/AssetsCard';
import { TransactionHistory } from '../components/TransactionHistory';
import { Terminal, Activity, Cpu, RefreshCw, TrendingUp, Loader2, PiggyBank, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { AnalyticsChart } from '../components/AnalyticsChart';

export const Dashboard = () => {
  const { 
    assets, 
    transactionHistory, 
    totalBalance, 
    savingsBalance, 
    totalPercentage, 
    isLoading, 
    executeTransaction, 
    deleteAsset, 
    currency, 
    isPrivate, 
    transferToSavings,
    withdrawFromSavings 
  } = useGlobalAssets();

  const [amount, setAmount] = useState("");
  const [txType, setTxType] = useState<Transaction['type']>('DEPOSIT');
  const [description, setDescription] = useState("");
  const userName = localStorage.getItem('nexus_user') || "Guest_User";

  const [latency, setLatency] = useState(24);
  const [gasPrice, setGasPrice] = useState(32);

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Math.floor(Math.random() * (35 - 18 + 1)) + 18);
      setGasPrice(Math.floor(Math.random() * (40 - 28 + 1)) + 28);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleTransaction = async () => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      toast.error("Ingresá un monto válido");
      return;
    }

    const success = await executeTransaction(txType, numAmount, description);
    if (success) {
      toast.success("Operación procesada correctamente");
      setAmount("");
      setDescription("");
    } else {
      toast.error("Error: Fondos insuficientes");
    }
  };

  // Traspaso a Bolsillo de Ahorros
  const handleDepositSavings = () => {
    let numAmount = Number(amount);

    if (!numAmount || numAmount <= 0) {
      const inputVal = prompt(`¿Cuánto querés enviar a Ahorros? (${currency})`);
      if (!inputVal) return;
      numAmount = Number(inputVal);
    }

    if (isNaN(numAmount) || numAmount <= 0) {
      toast.error("Monto inválido");
      return;
    }

    const ok = transferToSavings(numAmount);
    if (ok) {
      toast.success(`${currency === 'USD' ? '$' : '₡'}${numAmount.toLocaleString()} transferidos a Ahorros`);
      setAmount("");
    } else {
      toast.error("Saldo disponible insuficiente");
    }
  };

  // Retiro de Bolsillo de Ahorros
  const handleWithdrawSavings = () => {
    const inputVal = prompt(`¿Cuánto querés retirar de Ahorros al Balance Principal? (${currency})`);
    if (!inputVal) return;

    const numAmount = Number(inputVal);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast.error("Monto inválido");
      return;
    }

    const ok = withdrawFromSavings(numAmount);
    if (ok) {
      toast.success(`${currency === 'USD' ? '$' : '₡'}${numAmount.toLocaleString()} retirados de Ahorros`);
    } else {
      toast.error("Saldo en ahorros insuficiente");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="text-slate-200 font-mono pb-4"
    >
      <Toaster richColors theme="dark" />
      <div className="max-w-7xl mx-auto flex flex-col gap-3">
        
        {/* GRÁFICO DE RENDIMIENTO EN LA PARTE SUPERIOR */}
        <AnalyticsChart 
          history={transactionHistory} 
          currentBalance={Number(String(totalBalance).replace(/[^0-9.-]+/g, ""))} 
          currency={currency} 
        />

        {/* BARRA DE INDICADORES TÉCNICOS COMPACTA */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 bg-[#0d0d1a]/40 border border-purple-500/10 rounded-xl text-[10px] text-purple-300/70">
          <div className="flex items-center gap-2 border-r border-purple-900/30 last:border-none">
            <RefreshCw size={11} className="text-fuchsia-400 animate-spin-slow" />
            <span>T.C. FIJO: <strong className="text-white">₡515</strong></span>
          </div>
          <div className="flex items-center gap-2 border-r border-purple-900/30 last:border-none">
            <Activity size={11} className="text-violet-400" />
            <span>LATENCIA: <strong className="text-white">{latency}ms</strong></span>
          </div>
          <div className="flex items-center gap-2 border-r border-purple-900/30 last:border-none">
            <Cpu size={11} className="text-indigo-400" />
            <span>GAS PRICE: <strong className="text-white">{gasPrice} Gwei</strong></span>
          </div>
          <div className="flex items-center gap-2 last:border-none">
            <TrendingUp size={11} className="text-emerald-400" />
            <span>RENDIMIENTO: <strong className="text-emerald-400">+{totalPercentage.toFixed(2)}%</strong></span>
          </div>
        </div>

        {/* CONTENIDO PRINCIPAL EN GRID REDUCIDO */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
          
          {/* COLUMNA IZQUIERDA: BALANCES Y FORMULARIO */}
          <div className="md:col-span-4 flex flex-col gap-3">
            
            {/* Tarjeta Patrimonio Principal */}
            <div className="bg-[#0d0d1a]/80 backdrop-blur-md border border-purple-500/20 p-4 rounded-2xl shadow-2xl shadow-purple-950/5">
              <p className="text-[9px] font-black text-purple-400/70 tracking-widest uppercase mb-1">
                Patrimonio Total ({currency})
              </p>
              <h2 className="text-2xl font-extrabold text-white tracking-tighter">
                {currency === 'USD' ? '$' : '₡'}{isPrivate ? "••••••" : totalBalance}
              </h2>
            </div>

            {/* Tarjeta Bolsillo de Ahorros */}
            <div className="bg-[#0d0d1a]/80 backdrop-blur-md border border-purple-500/20 p-3.5 rounded-2xl shadow-2xl shadow-purple-950/5 flex justify-between items-center">
              <div>
                <p className="text-[8px] font-black text-purple-400/70 tracking-widest uppercase mb-0.5 flex items-center gap-1">
                  <PiggyBank size={11} className="text-fuchsia-400" /> Bolsillo Ahorros
                </p>
                <h3 className="text-lg font-extrabold text-purple-200 tracking-tighter">
                  {currency === 'USD' ? '$' : '₡'}{isPrivate ? "••••••" : savingsBalance}
                </h3>
              </div>
              
              <div className="flex gap-1.5">
                <button 
                  onClick={handleDepositSavings}
                  disabled={isLoading}
                  title="Ahorrar"
                  className="text-[8px] font-bold bg-purple-900/30 border border-purple-500/30 text-purple-300 hover:text-white px-2 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1"
                >
                  <ArrowUpRight size={10} className="text-fuchsia-400" /> Ahorrar
                </button>
                <button 
                  onClick={handleWithdrawSavings}
                  disabled={isLoading}
                  title="Retirar"
                  className="text-[8px] font-bold bg-indigo-900/30 border border-indigo-500/30 text-indigo-300 hover:text-white px-2 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1"
                >
                  <ArrowDownLeft size={10} className="text-indigo-400" /> Retirar
                </button>
              </div>
            </div>

            {/* Formulario Operativo */}
            <div className="bg-[#0d0d1a]/80 backdrop-blur-md border border-purple-500/20 p-4 rounded-2xl shadow-2xl shadow-purple-950/5">
              <h3 className="text-[9px] font-black text-purple-400/70 uppercase mb-3 text-center tracking-widest">
                Módulo Operativo
              </h3>

              <div className="grid grid-cols-2 gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setTxType('DEPOSIT')}
                  className={`py-1.5 text-[9px] font-bold uppercase rounded-lg border transition-all cursor-pointer ${
                    txType === 'DEPOSIT' 
                      ? 'bg-purple-600/30 border-fuchsia-500 text-fuchsia-300' 
                      : 'bg-[#040408] border border-purple-900/40 text-purple-400/50'
                  }`}
                >
                  Depósito
                </button>
                <button
                  type="button"
                  onClick={() => setTxType('TRANSFER')}
                  className={`py-1.5 text-[9px] font-bold uppercase rounded-lg border transition-all cursor-pointer ${
                    txType === 'TRANSFER' 
                      ? 'bg-purple-600/30 border-fuchsia-500 text-fuchsia-300' 
                      : 'bg-[#040408] border border-purple-900/40 text-purple-400/50'
                  }`}
                >
                  Transferir
                </button>
              </div>

              <input 
                type="number" 
                placeholder="CANTIDAD A OPERAR" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={isLoading}
                className="w-full bg-[#040408] border border-purple-900/40 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500/60 transition-all mb-2"
              />

              <input 
                type="text" 
                placeholder="CONCEPTO / DESTINATARIO (OPCIONAL)" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isLoading}
                className="w-full bg-[#040408] border border-purple-900/40 rounded-lg px-3 py-2 text-[11px] text-white focus:outline-none focus:border-fuchsia-500/60 transition-all mb-3"
              />

              <button 
                onClick={handleTransaction} 
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black py-2.5 rounded-lg text-[9px] uppercase transition-all tracking-wider shadow-lg shadow-purple-950/50 cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={12} className="animate-spin text-fuchsia-300" />
                    Procesando...
                  </>
                ) : (
                  'Confirmar Transacción'
                )}
              </button>
            </div>
          </div>

          {/* COLUMNA CENTRAL: HISTORIAL DE OPERACIONES */}
          <div className="md:col-span-5">
            <TransactionHistory history={transactionHistory} />
          </div>

          {/* COLUMNA DERECHA: ACTIVOS Y TERMINAL DE LOGS */}
          <div className="md:col-span-3 flex flex-col gap-3">
             <AssetsCard assets={assets} onDelete={deleteAsset} />

             <div className="bg-[#040408]/90 border border-purple-900/30 p-3.5 rounded-2xl shadow-inner">
                <h3 className="text-[8px] font-black text-fuchsia-400 mb-2 flex items-center gap-1.5 tracking-widest">
                  <Terminal size={9} /> TERMINAL_LOGS
                </h3>
                <div className="text-[9px] space-y-1 text-purple-300/50 max-h-[110px] overflow-y-auto custom-scrollbar">
                    <p>[SYS] AUTH_SUCCESS: {userName}</p>
                    <p>[SYS] LOCATION: San José, CR</p>
                    <p>[SYS] CURRENCY_SYNC: {currency}</p>
                    {transactionHistory.map((tx) => (
                      <p 
                        key={tx.id} 
                        className={tx.status === 'FAILED' ? 'text-red-400/80' : 'text-violet-400/70'}
                      >
                        [{tx.timestamp}] {tx.type}: {tx.status} ({tx.currency === 'USD' ? '$' : '₡'}{tx.amount})
                      </p>
                    ))}
                </div>
             </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};