import { useState } from 'react';
import { AssetsProvider, useGlobalAssets } from './context/AssetsContext';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

function MainContent() {
  const { userProfile } = useGlobalAssets();
  const [isRegistering, setIsRegistering] = useState(false);

  // Si el usuario no tiene nombre en sesión, mostramos Login o Register
  if (!userProfile.name) {
    return (
      <div className="min-h-screen bg-[#040408] text-slate-200 flex items-center justify-center p-4">
        {isRegistering ? (
          <Register onSwitchToLogin={() => setIsRegistering(false)} />
        ) : (
          <Login onSwitchToRegister={() => setIsRegistering(true)} />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#040408] text-slate-200">
      <Header />
      <Dashboard />
    </div>
  );
}

export default function App() {
  return (
    <AssetsProvider>
      <MainContent />
    </AssetsProvider>
  );
}