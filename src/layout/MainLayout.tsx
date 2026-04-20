// src/layouts/MainLayout.tsx
import { ReactNode } from 'react';
import { LogOut, Eye } from 'lucide-react';

interface Props {
  children: ReactNode;
}

export const MainLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen bg-[#0a0b14] text-white">
      <header className="p-6 flex justify-between items-center">
        <h1 className="text-emerald-500 font-bold text-xl">NEXUS CAPITAL</h1>
        {/* Aquí iría tu componente de usuario que ya tienes en el Dashboard */}
      </header>
      
      <main className="p-6">
        {children}
      </main>
    </div>
  );
};